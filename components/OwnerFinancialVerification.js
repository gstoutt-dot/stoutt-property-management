import { useState } from "react";
import { ownerFinancialFetch } from "../lib/ownerFinancialFetch";

export default function OwnerFinancialVerification({ profile, onVerified }) {
  const [code,setCode]=useState("");
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);
  async function submit(action) {
    setBusy(true);setMessage("");
    try {
      const response=await ownerFinancialFetch("/api/ava/get-owner-balance",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({action,associationId:profile?.association_id,unitNumber:profile?.unitNumber,verificationCode:action==="verify_email_code"?code:undefined})
      });
      const data=await response.json();
      if(!response.ok || !data.success) throw new Error(data.error || "Unable to verify your account.");
      setMessage(data.message);
      if(action==="verify_email_code"){setCode("");await onVerified?.();}
    } catch(error){setMessage(error.message || "Verification failed.");}
    finally{setBusy(false);}
  }
  return <div className="mb-4 rounded-xl border border-white/15 p-4">
    <h3 className="font-semibold">Verify this browser</h3>
    <p className="mt-2 text-sm">For your security, verify this browser once. We will remember it for 30 days, so you can sign in normally afterward. Only verify a private browser you trust.</p>
    <button type="button" disabled={busy || !profile?.association_id || !profile?.unitNumber} onClick={()=>submit("issue_email_code")} className="mt-3 rounded border border-yellow-400 px-3 py-2">Send verification code</button>
    <div className="mt-3 flex flex-wrap gap-2">
      <input value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,"").slice(0,8))} inputMode="numeric" autoComplete="one-time-code" aria-label="Email verification code" placeholder="8-digit code" className="rounded bg-slate-800 p-2"/>
      <button type="button" disabled={busy || code.length!==8} onClick={()=>submit("verify_email_code")} className="rounded border px-3 py-2">Verify</button>
    </div>
    {message && <p className="mt-2 text-sm" role="status">{message}</p>}
  </div>;
}
