import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { ownerFinancialFetch } from "../lib/ownerFinancialFetch";

export default function OwnerFinancialVerification({ profile, onVerified }) {
  const [factor, setFactor] = useState(null);
  const [qr, setQr] = useState("");
  const [otp, setOtp] = useState("");
  const [phoneCode, setPhoneCode] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function run(work) {
    setBusy(true); setMessage(""); setPhoneCode("");
    try { await work(); } catch (error) { setMessage(error.message || "Verification failed."); }
    finally { setBusy(false); }
  }
  async function start() {
    await run(async () => {
      const {data: sessionData} = await supabase.auth.getSession();
      if (!sessionData?.session) throw new Error("Sign in first.");
      const {data, error} = await supabase.auth.mfa.listFactors();
      if (error) throw error;
      const existing = data.totp?.find(f => f.status === "verified");
      if (existing) {setFactor(existing.id); setMessage("Enter the code from your authenticator."); return;}
      const enrolled = await supabase.auth.mfa.enroll({factorType:"totp"});
      if (enrolled.error) throw enrolled.error;
      setFactor(enrolled.data.id); setQr(enrolled.data.totp.qr_code);
      setMessage("Scan the QR code with your authenticator, then enter its code. Management must approve your financial account link before access is enabled.");
    });
  }
  async function verify() {
    await run(async () => {
      const {error} = await supabase.auth.mfa.challengeAndVerify({factorId:factor,code:otp});
      if (error) throw error;
      setQr(""); setOtp(""); setFactor(null);
      setMessage("Authenticator verified. Financial access also requires an approved account link.");
      await onVerified?.();
    });
  }
  async function issue() {
    await run(async () => {
      const response = await ownerFinancialFetch("/api/ava/get-owner-balance", {
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({action:"issue_phone_code",associationId:profile?.association_id,unitNumber:profile?.unitNumber})
      });
      const data=await response.json();
      if (!response.ok || !data.success) throw new Error("Verified financial access is required. Contact management if you have not been enrolled.");
      setPhoneCode(data.code); setMessage("Read this single-use code to Ava during your financial inquiry. It expires in five minutes.");
    });
  }
  return <div className="mb-4 rounded-xl border border-white/15 p-4">
    <h3 className="font-semibold">Financial identity verification</h3>
    <div className="mt-2 flex flex-wrap gap-2">
      <button type="button" disabled={busy} onClick={start} className="rounded border border-yellow-400 px-3 py-2">Verify authenticator</button>
      <button type="button" disabled={busy} onClick={issue} className="rounded border border-yellow-400 px-3 py-2">Get Ava phone verification code</button>
    </div>
    {qr && <img src={qr} alt="Authenticator enrollment QR code" className="mt-3 h-40 w-40 bg-white" />}
    {factor && <div className="mt-2 flex gap-2"><input value={otp} onChange={e=>setOtp(e.target.value)} inputMode="numeric" autoComplete="one-time-code" aria-label="Authenticator code" className="rounded bg-slate-800 p-2" /><button type="button" disabled={busy || !/^\d{6}$/.test(otp)} onClick={verify} className="rounded border px-3">Verify</button></div>}
    {phoneCode && <p className="mt-2 font-mono text-xl" aria-live="polite">{phoneCode.match(/.{1,4}/g).join(" ")}</p>}
    {message && <p className="mt-2 text-sm" role="status">{message}</p>}
  </div>;
}

