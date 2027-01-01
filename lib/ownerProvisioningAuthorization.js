import { supabaseAdmin } from "./supabaseAdmin";

// Provisioning is a management action, not a public password-reset API.
export async function requireOwnerProvisioning(req,res,associationId) {
  res.setHeader("Cache-Control","no-store");
  const token=String(req.headers.authorization || "").match(/^Bearer (.+)$/)?.[1]?.trim();
  if (!token) {res.status(401).json({success:false,error:"Management sign-in required."});return false;}
  const {data:{user}={},error}=await supabaseAdmin.auth.getUser(token);
  if(error || !user?.email || !user.email_confirmed_at){res.status(401).json({success:false,error:"Management sign-in required."});return false;}
  const {data,error:approvalError}=await supabaseAdmin.from("portal_access_approvals").select("id")
    .eq("email",user.email.toLowerCase()).eq("association_id",associationId).eq("status","approved").in("role",["admin","manager"]).limit(1);
  if(approvalError) throw approvalError;
  if(!data?.length){res.status(403).json({success:false,error:"Management access to this association is required."});return false;}
  return true;
}
