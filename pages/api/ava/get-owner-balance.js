import { createHash, timingSafeEqual } from "node:crypto";
import { supabaseAdmin } from "../../../lib/supabaseAdmin";
import { financialSelector, authorizeFinancialSession, getAuthorizedFinancialAccount, scopedFinancialLedger, issueFinancialPhoneCode, consumeFinancialPhoneCode, processPortalVerification } from "../../../lib/ownerFinancialAuthorization";

function money(value) {
  return Number(value || 0);
}

function formatMoney(value) {
  return money(value).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

function classifyLedgerEntry(entry) {
  const text = `${entry.description || ""} ${entry.memo || ""}`.toLowerCase();

  if (text.includes("late_fee") || text.includes("late fee") || text.includes("late")) {
    return "late_fees";
  }

  if (
    text.includes("violation_fee") ||
    text.includes("violation fee") ||
    text.includes("violation") ||
    text.includes("fine") ||
    text.includes("compliance")
  ) {
    return "violation_fees";
  }

  if (
    text.includes("monthly_assessment") ||
    text.includes("monthly assessment") ||
    text.includes("assessment") ||
    text.includes("dues")
  ) {
    return "monthly_assessments";
  }

  if (
    text.includes("special_assessment") ||
    text.includes("special assessment")
  ) {
    return "special_assessments";
  }

  if (
    text.includes("interest_charge") ||
    text.includes("interest") ||
    text.includes("finance charge")
  ) {
    return "interest_charges";
  }

  if (
    text.includes("collections_or_legal_fee") ||
    text.includes("collection") ||
    text.includes("attorney") ||
    text.includes("legal")
  ) {
    return "collections_or_legal_fees";
  }

  if (
    text.includes("credit_or_adjustment") ||
    text.includes("credit") ||
    text.includes("adjustment")
  ) {
    return "credits_or_adjustments";
  }

  return "other_charges";
}

function buildLedgerSummary(entries = []) {
  const summary = {
    monthly_assessments: 0,
    late_fees: 0,
    violation_fees: 0,
    special_assessments: 0,
    interest_charges: 0,
    collections_or_legal_fees: 0,
    credits_or_adjustments: 0,
    other_charges: 0,
    payments: 0,
    total_charges: 0,
    total_payments: 0,
    total_credits: 0,
    net_balance_from_ledger: 0,
  };

  for (const entry of entries) {
    const charge = money(entry.charge_amount);
    const payment = money(entry.payment_amount);
    const credit = money(entry.credit_amount);
    const transactionType = String(entry.transaction_type || "").toLowerCase();

    summary.total_charges += charge;
    summary.total_payments += payment;
    summary.total_credits += credit;

    if (payment > 0 || transactionType === "payment") {
      summary.payments += payment;
    }

    if (charge > 0) {
      const category = classifyLedgerEntry(entry);
      summary[category] += charge;
    }

    if (credit > 0) {
      summary.credits_or_adjustments += credit;
    }
  }

  summary.net_balance_from_ledger =
    summary.total_charges - summary.total_payments - summary.total_credits;

  return summary;
}

function buildAvaAccountingMessage(balance, ledgerSummary, verification) {
  const currentBalance = formatMoney(balance.current_balance);
  const monthlyAssessment = formatMoney(balance.monthly_assessment);

  const parts = [];

  parts.push(
    `Thank you. I found the account for Unit ${balance.unit_number}. Your current balance is ${currentBalance}. Your monthly assessment is ${monthlyAssessment}.`
  );

  const detailLines = [];

  if (ledgerSummary.monthly_assessments > 0) {
    detailLines.push(
      `${formatMoney(ledgerSummary.monthly_assessments)} in assessment charges`
    );
  }

  if (ledgerSummary.late_fees > 0) {
    detailLines.push(`${formatMoney(ledgerSummary.late_fees)} in late fees`);
  }

  if (ledgerSummary.violation_fees > 0) {
    detailLines.push(
      `${formatMoney(ledgerSummary.violation_fees)} in violation fees`
    );
  }

  if (ledgerSummary.special_assessments > 0) {
    detailLines.push(
      `${formatMoney(ledgerSummary.special_assessments)} in special assessments`
    );
  }

  if (ledgerSummary.interest_charges > 0) {
    detailLines.push(
      `${formatMoney(ledgerSummary.interest_charges)} in interest charges`
    );
  }

  if (ledgerSummary.collections_or_legal_fees > 0) {
    detailLines.push(
      `${formatMoney(
        ledgerSummary.collections_or_legal_fees
      )} in collections or legal fees`
    );
  }

  if (ledgerSummary.credits_or_adjustments > 0) {
    detailLines.push(
      `${formatMoney(
        ledgerSummary.credits_or_adjustments
      )} in credits or adjustments`
    );
  }

  if (detailLines.length > 0) {
    parts.push(`The ledger detail currently shows ${detailLines.join(", ")}.`);
  }

  if (ledgerSummary.payments > 0) {
    parts.push(
      `Payments posted in the ledger total ${formatMoney(ledgerSummary.payments)}.`
    );
  }

  if (verification?.verifiedBy) {
    parts.push(`I verified this using your ${verification.verifiedBy}.`);
  }

  parts.push(
    "If something looks incorrect, management can review your account through the account review workflow."
  );

  return parts.join(" ");
}

function isAuthorizedAvaPhone(req) {
  const expected = process.env.BOSAI_AVA_INTAKE_TOKEN_SHA256;
  if (typeof expected !== "string" || !/^[a-f0-9]{64}$/i.test(expected)) return false;
  const authorization = req.headers?.authorization;
  const match = typeof authorization === "string" && /^Bearer ([a-f0-9]{64})$/i.exec(authorization);
  if (!match) return false;
  return timingSafeEqual(createHash("sha256").update(match[1], "utf8").digest(), Buffer.from(expected, "hex"));
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, private");
  if (!["GET", "POST"].includes(req.method)) {
    return res.status(405).json({
      success: false,
      error: "Method not allowed",
    });
  }

  try {
    const source = req.method === "GET" ? req.query || {} : req.body || {};
    const selector = financialSelector(source);
    if (source.action === "issue_email_code" || source.action === "verify_email_code") {
      if (req.method !== "POST" || !selector) return res.status(400).json({success:false,error:"Invalid request."});
      const result = await processPortalVerification(req,selector,source,res);
      return res.status(result.success ? 200 : 403).json(result);
    }
    const phoneAction = source.action === "issue_phone_code" || source.action === "verify_phone_code";
    if (phoneAction && !isAuthorizedAvaPhone(req)) {
      return res.status(401).json({success:false,verified:false,error:"Unauthorized Ava integration."});
    }
    if (phoneAction && (req.method !== "POST" || !selector)) {
      return res.status(400).json({success:false,verified:false,error:"Invalid request."});
    }
    if (source.action === "issue_phone_code") {
      let delivery_status = "unavailable";
      try {
        const sent = await issueFinancialPhoneCode(selector);
        if (sent === true) delivery_status = "submitted";
        else if (sent === false) delivery_status = "existing_or_rate_limited";
      } catch { /* No provider error or recipient disclosed. */ }
      const messages = {
        submitted: "The email service accepted the verification code request. Please allow time for delivery and read the eight-digit code when it arrives.",
        existing_or_rate_limited: "A new code was not sent. Check for the previously requested code or contact management for assistance.",
        unavailable: "I could not confirm that a code was sent. I can help you reach management or use your homeowner portal."
      };
      return res.status(200).json({success:false,verified:false,needs_verification:true,delivery_status,
        ava_accounting_response:messages[delivery_status]});
    }
    const auth = source.action === "verify_phone_code"
      ? await consumeFinancialPhoneCode(source,selector)
      : selector && await authorizeFinancialSession(req, selector);
    const account = auth && await getAuthorizedFinancialAccount(auth.grant);
    if (!account) return res.status(200).json({
      success:false,verified:false,needs_management_follow_up:true,
      ava_accounting_response:"For your privacy, please request a one-time verification code sent to your approved email, or contact management for assistance."
    });
    const {balance} = account;
    const associationId = auth.grant.association_id;
    const callerName = balance.owner_name;
    const verification = { verifiedBy: auth.sessionId ? "verified homeowner session" : "one-time financial verification code" };
    const {data, error:ledgerError} = await scopedFinancialLedger(auth.grant,
      "transaction_type,transaction_date,due_date,description,memo,charge_amount,payment_amount,credit_amount,open_balance,status,source,synced_at");
    const ledgerEntries = !ledgerError && Array.isArray(data) ? data : [];
    const ledgerSummary = buildLedgerSummary(ledgerEntries);

    const resolvedCurrentBalance = money(balance.current_balance);

    const responseBalance = {
      ...balance,
      current_balance: resolvedCurrentBalance,
    };

    // ============================================
// AVA FINANCIAL CALL LOGGING
// ============================================

try {
  await supabaseAdmin
    .from("admin_operational_records")
    .insert({
      association_id: associationId,
      created_by: callerName || "Ava Financial Inquiry",
      created_by_role: "Ava",
      request_type: "financial",
      title: `Account Balance Inquiry - Unit ${balance.unit_number}`,
      description: `
A homeowner contacted Ava regarding account balance information.

Owner: ${
        balance.owner_name ||
        verification.candidate?.owner_name ||
        callerName
      }

Unit: ${balance.unit_number}

Verified By: ${verification.verifiedBy}

Current Balance: ${formatMoney(resolvedCurrentBalance)}

Monthly Assessment: ${formatMoney(balance.monthly_assessment)}

Late Fees: ${formatMoney(ledgerSummary.late_fees)}

Violation Fees: ${formatMoney(
        ledgerSummary.violation_fees
      )}

Source: Ava AI Phone Accounting Inquiry

Routing Target: Manager Command Center

Manager Follow Up Recommended If:
- homeowner disputes balance
- duplicate charges reported
- payment missing
- collections concerns
- violation fee dispute
      `,
      priority: "Normal",
      status: "Submitted",
      assigned_to: null,
      board_review_required: false,
      owner_visible: false,
      vendor_visible: false,
      source_module: "Ava AI Phone Accounting Inquiry",
      routing_target: "Manager Command Center",
      recommended_action:
        "Review homeowner financial inquiry and coordinate accounting follow up if necessary.",
    });
} catch (loggingError) {
  console.error(
    "Unable to create Ava financial intake log:",
    loggingError
  );
}

    return res.status(200).json({
      success: true,
      verified: true,
      association_id: associationId,
      unit_number: balance.unit_number,
      owner_name:
        balance.owner_name ||
        verification.candidate?.owner_name ||
        callerName,
      balance: responseBalance,
      ledger_summary: ledgerSummary,
      ava_accounting_response: buildAvaAccountingMessage(
        responseBalance,
        ledgerSummary,
        {
          verifiedBy: verification.verifiedBy,
        }
      ),
      ledger_error: ledgerError ? "Unable to load ledger." : null,
    });
  } catch (error) {
    console.error("Ava owner balance API failed:", error);

    return res.status(500).json({
      success: false,
      verified: false,
      error: "Unable to access account information.",
      ava_accounting_response:
        "I’m sorry, but I could not access the account information right now. I’ll make sure management follows up directly.",
    });
  }
}
