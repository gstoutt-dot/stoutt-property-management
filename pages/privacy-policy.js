import { useEffect, useState } from "react";

const privacyPreferenceKey = "spm_campaign_video_activity_disabled";
export default function PrivacyPolicy() {
  const [disabled,setDisabled]=useState(null);
  const [error,setError]=useState("");
  useEffect(()=>{
    try { setDisabled(window.localStorage.getItem(privacyPreferenceKey)==="true"); }
    catch { setError("Activity reporting is disabled when local privacy preferences cannot be accessed."); }
  },[]);
  function changePreference(value) {
    try {
      window.localStorage.setItem(privacyPreferenceKey,String(value));
      setDisabled(value);
      setError("");
    } catch { setError("Your browser could not save this preference."); }
  }
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-slate-200">
      <section className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-white/[0.04] p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-yellow-400">
          Stoutt Property Management
        </p>

        <h1 className="mt-4 text-4xl font-semibold text-white">
          Privacy Policy
        </h1>

        <p className="mt-4 text-sm text-slate-400">
          Last updated: December 7, 2026
        </p>

        <div className="mt-8 space-y-6 text-sm leading-7 text-slate-300">
          <p>
            Stoutt Property Management respects the privacy of homeowners,
            board members, association representatives, vendors, and users of
            the SPM platform. This Privacy Policy explains how we collect, use,
            and protect information used to provide property management,
            association operations, homeowner communication, and accounting
            visibility services.
          </p>

          <h2 className="text-xl font-semibold text-white">
            Information We Collect
          </h2>

          <p>
            We may collect basic account information, homeowner and association
            records, unit information, contact details, service requests,
            communication records, accounting summaries, invoice information,
            payment status, and other information needed to support association
            management operations.
          </p>

          <h2 className="text-xl font-semibold text-white">
            QuickBooks and Accounting Data
          </h2>

          <p>
            When an authorized association connects QuickBooks, SPM may access
            accounting information such as customer records, invoices, payments,
            balances, and related financial data for the purpose of displaying
            homeowner account information and supporting association financial
            operations. QuickBooks remains the source of financial truth.
          </p>

          <h2 className="text-xl font-semibold text-white">
            How We Use Information
          </h2>

          <p>
            Information is used to operate the SPM platform, provide homeowner
            account visibility, support association management workflows,
            process service and account review requests, synchronize authorized
            accounting information, and improve operational communication.
          </p>

          <h2 className="text-xl font-semibold text-white">Campaign video engagement</h2>
          <p>Some marketing email links open a video viewing page. Unless activity reporting is turned off using the preference below, playback start, portions played, completion, repeat playback sessions and demo-link clicks may be reported to Stoutt Property Management and authorized BOSai sales personnel and associated with the campaign recipient link. These measurements are used for internal sales follow-up; they do not verify the identity of the individual viewer. You can turn off reporting before or during playback without interrupting your viewing. This preference applies to future reporting in this browser; it does not erase activity already reported. Email delivery, open and link-click reporting may still occur through the email service.</p>
          <div className="rounded-xl border border-white/10 p-4">
            <p>Campaign video activity reporting: {disabled===null?"Preference unavailable":disabled?"Off":"On"}</p>
            {disabled!==null&&<button type="button" className="mt-3 rounded-lg bg-amber-400 px-4 py-2 font-semibold text-slate-950" onClick={()=>changePreference(!disabled)}>{disabled?"Turn on activity reporting":"Turn off activity reporting"}</button>}
            {error&&<p role="status">{error}</p>}
          </div>

          <h2 className="text-xl font-semibold text-white">
            Data Sharing
          </h2>

          <p>
            We do not sell personal information. Information may be shared only
            with authorized association representatives, property management
            personnel, service providers, vendors, or technology systems as
            needed to provide requested services and operate the platform.
          </p>

          <h2 className="text-xl font-semibold text-white">
            Data Security
          </h2>

          <p>
            We use reasonable administrative, technical, and operational
            safeguards to protect information. Access to accounting and
            homeowner information is limited based on role, association, and
            operational need.
          </p>

          <h2 className="text-xl font-semibold text-white">
            User Choices
          </h2>

          <p>
            Users may request assistance with account information, corrections,
            access questions, or privacy concerns by contacting Stoutt Property
            Management.
          </p>

          <h2 className="text-xl font-semibold text-white">
            Contact
          </h2>

          <p>
            Questions about this Privacy Policy may be sent to
            info@stouttmgmt.com.
          </p>
        </div>
      </section>
    </main>
  );
}
