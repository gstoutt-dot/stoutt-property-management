import { createHash, randomInt } from "node:crypto";
import { supabaseAdmin } from "./supabaseAdmin";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const sha = (code) => createHash("sha256").update(code).digest("hex");
const scalar = (v) => typeof v === "string" ? v.trim() : "";
export function financialSelector(source = {}) {
  const association = scalar(source.associationId || source.association_id);
  const unit = scalar(source.unitNumber || source.unit_number);
  return UUID.test(association) && unit && unit.length <= 100 ? { association, unit } : null;
}

export async function authorizeFinancialSession(req, selector) {
  const header = req.headers?.authorization;
  if (typeof header !== "string" || !header.startsWith("Bearer ")) return null;
  const token = header.slice(7);
  const { data, error } = await supabaseAdmin.auth.getUser(token);
  if (error || !data?.user || !data.user.email_confirmed_at) return null;
  // Claims are inspected only AFTER the project's Auth server validates the exact token.
  let claims;
  try { claims = JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString("utf8")); }
  catch { return null; }
  if (claims.sub !== data.user.id || claims.aal !== "aal2" ||
      claims.role !== "authenticated" || !UUID.test(claims.session_id || "") ||
      claims.exp * 1000 <= Date.now()) return null;
  const { data: grant, error: grantError } = await supabaseAdmin
    .rpc("owner_financial_authorized_grant", {
      p_user: data.user.id, p_session: claims.session_id,
      p_association: selector.association, p_unit: selector.unit
    }).maybeSingle();
  return !grantError && grant ? { grant, sessionId: claims.session_id } : null;
}

export async function issueFinancialPhoneCode(authorization) {
  const code = String(randomInt(0, 100000000)).padStart(8, "0") +
    String(randomInt(0, 100000000)).padStart(8, "0");
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000).toISOString();
  const { error } = await supabaseAdmin.from("owner_financial_phone_codes").upsert({
    grant_id: authorization.grant.id, session_id: authorization.sessionId,
    code_hash: sha(code), expires_at: expiresAt
  }, { onConflict: "grant_id" });
  if (error) throw new Error("Unable to issue verification code.");
  return { code, expiresAt };
}

export async function consumeFinancialPhoneCode(source, selector) {
  // Only accept an actual one-time secret; public identifying information is not proof.
  const code = scalar(source.verificationCode).replace(/[ -]/g, "");
  if (!/^\d{16}$/.test(code)) return null;
  const { data, error } = await supabaseAdmin.rpc("owner_financial_consume_code", {
    p_hash: sha(code), p_association: selector.association, p_unit: selector.unit
  }).maybeSingle();
  return !error && data ? { grant: data } : null;
}

export async function getAuthorizedFinancialAccount(grant) {
  const [balanceResult, identityResult] = await Promise.all([
    supabaseAdmin.from("owner_account_balances").select("*")
      .eq("id", grant.balance_id).eq("association_id", grant.association_id)
      .eq("unit_number", grant.unit_number).eq("account_number", grant.account_number)
      .eq("owner_name", grant.owner_name).eq("owner_email", grant.owner_email).maybeSingle(),
    supabaseAdmin.from("accounting_identity_links").select("*")
      .eq("id", grant.identity_link_id).eq("association_id", grant.association_id)
      .eq("unit_number", grant.unit_number)
      .eq("quickbooks_customer_id", grant.quickbooks_customer_id).maybeSingle()
  ]);
  if (balanceResult.error || identityResult.error || !balanceResult.data || !identityResult.data) return null;
  return { balance: balanceResult.data, identity: identityResult.data };
}

export function scopedFinancialLedger(grant, columns = "*") {
  return supabaseAdmin.from("owner_account_ledger_entries").select(columns)
    .eq("association_id", grant.association_id).eq("unit_number", grant.unit_number)
    .eq("quickbooks_customer_id", grant.quickbooks_customer_id)
    .order("transaction_date", { ascending: false });
}
