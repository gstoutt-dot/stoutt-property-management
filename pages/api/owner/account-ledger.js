import { supabaseAdmin } from "../../../lib/supabaseAdmin";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      error: "Method not allowed",
    });
  }

  // SEC-005B: fail closed until authenticated homeowner/account identity mapping is verified.
  // The previous lookup is retained for the reviewed SEC-006 restoration; no runtime bypass.
  const financialAccessPendingIdentityVerification = true;
  if (financialAccessPendingIdentityVerification) {
    return res.status(403).json({
      success: false,
      error: "Financial account information is temporarily unavailable pending identity verification.",
    });
  }

  try {
    const associationId = String(req.query.associationId || "").trim();
    const ownerUserId = String(req.query.ownerUserId || "").trim();
    const unitNumber = String(req.query.unitNumber || "").trim();

    if (!associationId || (!ownerUserId && !unitNumber)) {
      return res.status(400).json({
        success: false,
        error: "Association ID and owner identity are required.",
      });
    }

    let query = supabaseAdmin
      .from("owner_account_ledger_entries")
      .select("*")
      .eq("association_id", associationId)
      .order("transaction_date", { ascending: false })
      .order("created_at", { ascending: false });

    if (ownerUserId && unitNumber) {
  query = query.or(
    `owner_user_id.eq.${ownerUserId},unit_number.eq.${unitNumber}`
  );
} else if (ownerUserId) {
  query = query.eq("owner_user_id", ownerUserId);
} else {
  query = query.eq("unit_number", unitNumber);
}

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

let ownerBalanceRecord = null;

let balanceQuery = supabaseAdmin
  .from("owner_account_balances")
  .select("current_balance, monthly_assessment, synced_at")
  .eq("association_id", associationId);

if (unitNumber) {
  balanceQuery = balanceQuery.eq("unit_number", unitNumber);
} else if (ownerUserId) {
  balanceQuery = balanceQuery.eq("owner_user_id", ownerUserId);
}

const { data: balanceData } = await balanceQuery.maybeSingle();

ownerBalanceRecord = balanceData || null;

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
      error: error.message || "Unable to load owner account ledger.",
    });
  }
}
