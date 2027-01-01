import { supabaseAdmin } from "../../../lib/supabaseAdmin";
import { financialSelector, authorizeFinancialSession, getAuthorizedFinancialAccount, scopedFinancialLedger, issueFinancialPhoneCode, consumeFinancialPhoneCode } from "../../../lib/ownerFinancialAuthorization";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      error: "Method not allowed",
    });
  }

  try {
    const selector = financialSelector(req.query);
    const auth = selector && await authorizeFinancialSession(req, selector);
    const account = auth && await getAuthorizedFinancialAccount(auth.grant);
    if (!account) return res.status(403).json({success:false,error:"Verified financial access is required. Contact management to enroll or verify your account."});
    const { association_id: associationId, unit_number: unitNumber } = auth.grant;
    const ownerUserId = account.balance.owner_user_id;
    const query = scopedFinancialLedger(auth.grant).order("created_at", { ascending: false });
    const { data, error } = await query;

if (error) {
  throw error;
}

const filteredEntries = (data || []).filter(
  (entry) =>
    String(entry.transaction_type || "").toLowerCase() !== "invoice_line"
);

const totalCharges = filteredEntries.reduce(
  (sum, entry) => sum + Number(entry.charge_amount || 0),
  0
);

const totalPayments = filteredEntries.reduce(
  (sum, entry) => sum + Number(entry.payment_amount || 0),
  0
);

const totalCredits = filteredEntries.reduce(
  (sum, entry) => sum + Number(entry.credit_amount || 0),
  0
);

const ownerBalanceRecord = account.balance;

    return res.status(200).json({
      success: true,
      associationId,
      ownerUserId,
      unitNumber,
      entryCount: filteredEntries.length,
summary: {
  totalCharges,
  totalPayments,
  totalCredits,
  netActivity: totalCharges - totalPayments - totalCredits,
  currentBalanceDue: Number(ownerBalanceRecord?.current_balance || 0),
  monthlyAssessment: Number(ownerBalanceRecord?.monthly_assessment || 0),
  balanceSyncedAt: ownerBalanceRecord?.synced_at || null,
},
entries: filteredEntries,
    });
  } catch (error) {
    console.error("Owner account ledger lookup failed:", error);

    return res.status(500).json({
      success: false,
      error: "Unable to load owner account ledger.",
    });
  }
}
