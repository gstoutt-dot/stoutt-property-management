import { createHmac, createHash, randomBytes, randomInt } from "node:crypto";
import { supabaseAdmin } from "./supabaseAdmin";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const scalar = (v) => typeof v === "string" ? v.trim() : "";
export function financialSelector(source = {}) {
  const association = scalar(source.associationId || source.association_id);
  const unit = scalar(source.unitNumber || source.unit_number);
  return UUID.test(association) && unit && unit.length <= 100 ? { association, unit } : null;
}
async function verifiedSession(req) {
  const header = req.headers?.authorization;
  if (typeof header !== "string" || !header.startsWith("Bearer ")) return null;
  const token = header.slice(7);
  const { data, error } = await supabaseAdmin.auth.getUser(token);
  if (error || !data?.user || !data.user.email_confirmed_at) return null;
  let claims;
  try { claims = JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString("utf8")); }
  catch { return null; }
  if (claims.sub !== data.user.id || claims.role !== "authenticated" ||
      !UUID.test(claims.session_id || "") || !Number.isFinite(claims.exp) ||
      claims.exp * 1000 <= Date.now()) return null;
  return { userId: data.user.id, sessionId: claims.session_id };
}
async function lookupGrant(selector, session) {
  const { data, error } = await supabaseAdmin.rpc(
    "owner_financial_email_grant",
    {p_association:selector.association,p_unit:selector.unit,
     p_user:session?.userId || null,p_session:session?.sessionId || null}
  ).maybeSingle();
  return error ? null : data;
}
const DEVICE_COOKIE = "__Host-bosai-owner-device";
const DEVICE_MAX_AGE = 30 * 24 * 60 * 60;
const deviceHash = token => createHash("sha256").update(token).digest("hex");
function deviceToken(req) {
  const value = req.cookies?.[DEVICE_COOKIE];
  return typeof value === "string" && /^[A-Za-z0-9_-]{43}$/.test(value) ? value : null;
}
export async function authorizeFinancialSession(req, selector) {
  const session = await verifiedSession(req);
  const token = deviceToken(req);
  if (!session || !token) return null;
  const {data:grant,error} = await supabaseAdmin.rpc("owner_financial_device_authorized",{
    p_association:selector.association,p_unit:selector.unit,p_user:session.userId,
    p_session:session.sessionId,p_token_hash:deviceHash(token)
  }).maybeSingle();
  return !error && grant ? {grant,...session} : null;
}
function codeHash(grant,purpose,code) {
  // The service credential remains server-side; domain separation binds the hash to this grant and purpose.
  const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("Financial verification is not configured.");
  return createHmac("sha256",key).update("owner-financial-email-v1:"+grant.id+":"+purpose+":"+code).digest("hex");
}
async function sendVerificationEmail(to,code,purpose) {
  const key=process.env.RESEND_API_KEY;
  if (!key) throw new Error("Email verification is unavailable.");
  const from=process.env.BOSAI_FROM_EMAIL || process.env.SPM_FROM_EMAIL || "BOSai Software <info@stouttmgmt.com>";
  const text=purpose==="phone"
   ? "Your requested Ava financial verification code is "+code+". It expires in 5 minutes and can be used once. Share it only with Ava on a call you initiated. If you did not request this code, ignore this email."
   : "Your BOSai financial verification code is "+code+". Enter it in your signed-in homeowner dashboard. It expires in 5 minutes and can be used once. Do not share this code. If you did not request it, ignore this email.";
  const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{
    Authorization:"Bearer "+key,"Content-Type":"application/json"
  },body:JSON.stringify({from,to:[to],subject:"Your financial verification code",text})});
  if (!response.ok) throw new Error("Email delivery failed.");
}
async function issueCode(grant,session,purpose) {
  const code=String(randomInt(0,100000000)).padStart(8,"0");
  const {data,error}=await supabaseAdmin.rpc("owner_financial_email_issue",{
    p_grant:grant.id,p_session:session?.sessionId || null,p_purpose:purpose,
    p_hash:codeHash(grant,purpose,code),p_recipient:grant.verification_email
  });
  if (error) throw new Error("Unable to issue verification code.");
  if (!data) return false; // Existing code or rate limit: do not issue another.
  await sendVerificationEmail(grant.verification_email,code,purpose);
  return true;
}
async function consumeCode(grant,session,purpose,source) {
  const code=scalar(source.verificationCode).replace(/[ -]/g,"");
  if (!/^\d{8}$/.test(code)) return false;
  const {data,error}=await supabaseAdmin.rpc("owner_financial_email_consume",{
    p_grant:grant.id,p_session:session?.sessionId || null,p_purpose:purpose,
    p_hash:codeHash(grant,purpose,code),p_recipient:grant.verification_email
  });
  return !error && data===true;
}
export async function processPortalVerification(req,selector,source,res) {
  const session=await verifiedSession(req);
  if (!session) return {success:false,error:"Sign in to your homeowner account first."};
  const grant=await lookupGrant(selector,session);
  if (!grant) return {success:false,error:"Contact management to confirm your financial account and verification email."};
  if (source.action==="issue_email_code") {
    const sent=await issueCode(grant,session,"portal");
    return {success:true,message:sent?"Verification code sent to your approved email.":"Use the existing code or wait five minutes before requesting another."};
  }
  const code=scalar(source.verificationCode).replace(/[ -]/g,"");
  if (!/^\d{8}$/.test(code)) return {success:false,error:"Enter the eight-digit code from your email."};
  const token=randomBytes(32).toString("base64url");
  const {data:verified,error}=await supabaseAdmin.rpc("owner_financial_device_enroll",{
    p_association:selector.association,p_unit:selector.unit,p_user:session.userId,
    p_session:session.sessionId,p_code_hash:codeHash(grant,"portal",code),p_token_hash:deviceHash(token)
  });
  if (error || verified!==true) return {success:false,error:"The code is invalid, expired or already used. Check your email or request a new code."};
  res.setHeader("Set-Cookie",DEVICE_COOKIE+"="+token+"; Path=/; Max-Age="+DEVICE_MAX_AGE+"; HttpOnly; Secure; SameSite=Strict");
  return {success:true,message:"Browser verified. Your account is ready."};
}
export async function issueFinancialPhoneCode(selector) {
  const {data,error}=await supabaseAdmin.rpc("owner_financial_email_grant",{
    p_association:selector.association,p_unit:selector.unit,p_user:null,p_session:null
  });
  if (error) {
    console.error("Ava phone verification: grant RPC error", /^[A-Z0-9]{5,10}$/.test(error.code || "") ? error.code : "unknown");
    return null;
  }
  if (!Array.isArray(data) || data.length !== 1 || !data[0]?.id || !data[0]?.verification_email) {
    console.warn("Ava phone verification: grant result rejected", Array.isArray(data) ? data.length : "unexpected shape", { associationMatchesDemo: selector.association === "79893883-6141-4dcc-ba1a-034d70a0dc96", unitMatchesDemo: selector.unit === "102", associationLength: selector.association.length, unitLength: selector.unit.length });
    return null;
  }
  try {
    const sent=await issueCode(data[0],null,"phone");
    console.info("Ava phone verification: issue result", sent === true ? "submitted" : "existing_or_rate_limited");
    return sent;
  } catch (error) {
    const known=["Financial verification is not configured.","Unable to issue verification code.","Email verification is unavailable.","Email delivery failed."];
    console.error("Ava phone verification: issue failure", known.includes(error?.message) ? error.message : "unexpected exception");
    return null;
  }
}
export async function consumeFinancialPhoneCode(source,selector) {
  if (!/^\d{8}$/.test(scalar(source.verificationCode).replace(/[ -]/g,""))) return null;
  const grant=await lookupGrant(selector,null);
  if (!grant || !await consumeCode(grant,null,"phone",source)) return null;
  return {grant};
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
