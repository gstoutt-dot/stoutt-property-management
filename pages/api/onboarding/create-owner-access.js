import { supabaseAdmin } from "../../../lib/supabaseAdmin";
import { requireOwnerProvisioning } from "../../../lib/ownerProvisioningAuthorization";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      error: "Method not allowed",
    });
  }

  try {
    const {
      associationId,
      association_id,
      associationName,
      unitNumber,
      ownerUserId,
      owner_user_id,
      ownerName,
      ownerEmail,
      ownerPhone,
      streetAddress,
      city,
      state,
      zip,
      portalRole,
      accessStatus,
      financialAccessStatus,
      inviteStatus,
    } = req.body || {};

    const resolvedAssociationId = String(
      associationId || association_id || ""
    ).trim();

    const resolvedOwnerUserId = String(
      ownerUserId || owner_user_id || ""
    ).trim();

    const normalizedUnitNumber = String(unitNumber || "").trim();

    const normalizedOwnerName = String(ownerName || "").trim();

    const normalizedOwnerEmail = String(ownerEmail || "")
      .toLowerCase()
      .trim();

    if (!resolvedAssociationId) {
      return res.status(400).json({
        success: false,
        error: "Association ID is required.",
      });
    }

    if (!await requireOwnerProvisioning(req,res,resolvedAssociationId)) return;

    if (!normalizedUnitNumber || !normalizedOwnerName || !normalizedOwnerEmail) {
      return res.status(400).json({
        success: false,
        error: "Unit number, owner name, and owner email are required.",
      });
    }

        const now = new Date().toISOString();

    let resolvedAuthUserId = null;
    let invitationSent = false;
    let emailConfirmed = false;
    const {data:authUsersData,error:authUsersError}=await supabaseAdmin.auth.admin.listUsers({page:1,perPage:1000});
    if(authUsersError) throw authUsersError;
    const existingAuthUser=authUsersData?.users?.find(user=>user.email?.toLowerCase()===normalizedOwnerEmail);
    if(existingAuthUser?.id){
      // Never overwrite an existing user's password or manually confirm email.
      resolvedAuthUserId=existingAuthUser.id;
      emailConfirmed=Boolean(existingAuthUser.email_confirmed_at);
    } else {
      const {data:invited,error:inviteError}=await supabaseAdmin.auth.admin.inviteUserByEmail(normalizedOwnerEmail,{
        redirectTo:"https://www.bosaisoftware.com/reset-password"
      });
      if(inviteError) throw inviteError;
      resolvedAuthUserId=invited.user.id;
      invitationSent=true;
    }

      const payload = {
      association_id: resolvedAssociationId,
      association_name: associationName || null,

      unit_number: normalizedUnitNumber,

      owner_user_id: resolvedOwnerUserId || null,
      auth_user_id: resolvedAuthUserId,
      owner_name: normalizedOwnerName,
      owner_email: normalizedOwnerEmail,
         
      portal_role: portalRole || "Owner",
access_status: emailConfirmed ? (accessStatus || "Active") : "Pending",
financial_access_status: emailConfirmed ? (financialAccessStatus || "Enabled") : "Pending",
invite_status: emailConfirmed ? (inviteStatus || "Accepted") : (invitationSent ? "Sent" : "Pending"),

      invitation_sent_at: invitationSent ? now : null,
      updated_at: now,
    };

    /*
      Production-safe idempotency:
      Before creating a new access record, check whether this association/unit/email
      already has one. This prevents duplicate portal access records when onboarding
      or QuickBooks sync is run more than once.
    */

    const { data: existingRecord, error: lookupError } = await supabaseAdmin
      .from("owner_access_provisioning_records")
      .select("*")
      .eq("association_id", resolvedAssociationId)
      .eq("unit_number", normalizedUnitNumber)
      .eq("owner_email", normalizedOwnerEmail)
      .maybeSingle();

    if (lookupError) {
      throw lookupError;
    }

    if (existingRecord?.id) {
      const { data: updatedRecord, error: updateError } = await supabaseAdmin
        .from("owner_access_provisioning_records")
        .update(payload)
        .eq("id", existingRecord.id)
        .select()
        .single();

      if (updateError) {
        throw updateError;
      }

      return res.status(200).json({
        success: true,
        mode: "updated",
        accessRecord: updatedRecord,
      });
    }

    const { data: createdRecord, error: insertError } = await supabaseAdmin
      .from("owner_access_provisioning_records")
      .insert(payload)
      .select()
      .single();

    if (insertError) {
      throw insertError;
    }

    return res.status(200).json({
      success: true,
      mode: "created",
      accessRecord: createdRecord,
    });
    } catch (error) {
    console.error("Create owner access record failed:", error);

    return res.status(500).json({
      success: false,
      error: error.message || "Unable to create owner access record.",
      details: JSON.stringify(error, null, 2),
    });
  }
}
