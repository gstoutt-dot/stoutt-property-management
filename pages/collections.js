import { useState } from "react";
import SiteHeader from "../components/SiteHeader";
import StickyMobileCTA from "../components/StickyMobileCTA";

const VIDEO = "https://stoutt-property-management.s3.us-east-1.amazonaws.com/V6+-+SPM+Financial+Intelligence+and+Responsible+Stewardship.mp4";
const THUMBNAIL = "https://stoutt-property-management.s3.us-east-1.amazonaws.com/V6+-+Financial+Intelligence+and+Responsible+Stewardship.png";
const DEMO = "/request-demo";

const protection = [
  ["wallet", "Operating Cash Flow", "Supporting the association's ability to meet everyday financial obligations."],
  ["bank", "Reserve Funding", "Protecting resources dedicated to long-term asset preservation."],
  ["building", "Community Maintenance", "Supporting the financial resources needed to maintain your community."],
  ["users", "Homeowner Equity", "Promoting fair and consistent treatment of assessment obligations."],
];
const notices = [
  ["mail", "Notice of Late Assessment", "30", "Provides the homeowner an opportunity to resolve outstanding assessments before further collection action and applicable attorney fees."],
  ["file", "Notice of Intent to Record a Claim of Lien", "45", "Establishes the required notice period before proceeding with recording a claim of lien, subject to applicable law."],
  ["scale", "Notice of Intent to Foreclose", "45", "Provides the applicable foreclosure notice period, with chapter-specific legal requirements and exceptions."],
];
const workflow = [
  ["search", "Delinquency Identified", "Outstanding assessments identified through integrated financial information."],
  ["clipboard", "Account & Statutory Review", "Verify account balances, association classification and applicable collection requirements."],
  ["mail", "Statutory Notice Preparation", "Prepare the appropriate notice and document the required mailing process."],
  ["calendar", "Deadline Monitoring", "Monitor applicable waiting periods and identify responsibilities requiring management attention."],
  ["refresh", "Payment & Account Review", "Review payments, arrangements, disputes and circumstances affecting further action."],
  ["scale", "Authorized Escalation", "Coordinate appropriate board, management and legal review before further collection proceedings."],
  ["file", "Documented Resolution", "Preserve the collection history, supporting records and final account disposition."],
];
const comparisons = [
  ["Periodic delinquency reports", "Connected financial visibility"],
  ["Manual calendar reminders", "Structured deadline monitoring"],
  ["Reliance on individual memory", "Documented responsibilities"],
  ["Scattered collection correspondence", "Organized notice history"],
  ["Limited board visibility", "Accessible collection information"],
  ["Reactive collection activity", "Proactive management review"],
  ["Disconnected legal referrals", "Documented legal coordination"],
  ["Inconsistent follow-through", "Accountability throughout the process"],
];
const questions = [
  "How much is currently outstanding?",
  "Which accounts require management attention?",
  "Have the appropriate statutory notices been prepared and mailed?",
  "When does the next applicable notice period expire?",
  "Are payment arrangements being monitored?",
  "Which accounts require legal review?",
  "Where is the documentation supporting each collection action?",
];

const icons = {
  chart: "M3 3v18h18 M6 16l5-5 4 3 6-8 M16 6h5v5",
  file: "M6 3h9l4 4v14H6z M14 3v5h5 M9 12h7 M9 16h7",
  shield: "M12 2 21 6v6c0 5-4 8-9 10-5-2-9-5-9-10V6z M7 12l3 3 7-7",
  wallet: "M20 8V5H5a2 2 0 0 0-2 2v12h18V8H5 M21 12h-5v4h5",
  bank: "M2 9 12 3l10 6H2 M4 21h16 M6 10v8 M10 10v8 M14 10v8 M18 10v8",
  building: "M3 21V7h8v14 M11 21V3h10v18 M1 21h22 M6 10h2 M6 14h2 M14 6h4 M14 10h4 M14 14h4",
  users: "M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2 M16 4a4 4 0 0 1 0 8 M21 21v-2a4 4 0 0 0-3-4 M9.5 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8",
  house: "M3 11 12 3l9 8 M5 10v11h14V10 M9 21v-8h6v8",
  mail: "M3 5h18v14H3z M3 6l9 7 9-7",
  scale: "M12 3v18 M5 21h14 M3 7h18 M5 7l-3 7h6z M19 7l-3 7h6z",
  search: "M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14 M15 15l6 6",
  clipboard: "M8 5H5v16h14V5h-3 M9 3h6v4H9z M8 14l3 3 5-6",
  calendar: "M3 5h18v16H3z M7 2v6 M17 2v6 M3 10h18 M12 12v4l3 2",
  refresh: "M20 8a8 8 0 0 0-14-3L3 8 M3 3v5h5 M4 16a8 8 0 0 0 14 3l3-3 M21 21v-5h-5",
  help: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M9 8a3 3 0 1 1 4 3c-1 1-1 2-1 3 M12 17h.01",
};

function Icon({ name, className = "h-8 w-8" }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}><path d={icons[name]} /></svg>;
}

const section = "border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24";
const wrap = "mx-auto max-w-7xl";
const h = "text-center text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl";
const sub = "mt-3 text-center text-xl font-semibold leading-relaxed text-[#f5cc42] sm:text-2xl";
const body = "text-base leading-7 text-slate-300 sm:leading-8";
const center = "mx-auto max-w-3xl text-center";
const label = "text-center text-xs font-semibold tracking-widest text-[#eac34b] sm:text-sm";
const panel = "rounded-2xl border border-white/10 bg-[#151824]";
const goldPanel = "rounded-2xl border border-[#9b8139] bg-[#151824]";
const solution = "font-semibold text-[#f5cc42]";
const btn = "inline-flex items-center justify-center rounded-full bg-[#f5cc42] px-6 py-3.5 text-center text-sm font-semibold text-slate-950 transition hover:bg-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-300";
const secondary = "inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-300";

function Solution({ children, className = "" }) {
  return <div className={className}><p className={solution}>The SPM Solution</p><div className="mt-3 text-base leading-7 text-white sm:leading-8">{children}</div></div>;
}

function HeroGraphic() {
  return <div className="relative mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-2">
    <div aria-hidden="true" className="absolute left-[16.66%] right-[16.66%] top-10 border-t border-[#b99b41] sm:top-14" />
    {[["chart","Financial Visibility"],["file","Statutory Controls"],["shield","Professional Oversight"]].map(([icon,title]) => <div key={title} className="relative flex min-w-0 flex-col items-center text-center">
      <span className="grid h-20 w-20 place-items-center rounded-full border border-[#b99b41] bg-[#151824] text-[#f5cc42] sm:h-28 sm:w-28"><Icon name={icon} className="h-9 w-9 sm:h-12 sm:w-12" /></span>
      <p className="mt-4 text-sm font-semibold sm:text-lg">{title}</p>
    </div>)}
  </div>;
}

function ComparisonGraphic() {
  return <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2">
    <div className={panel+" p-4"}>
      <h3 className="text-center text-lg font-semibold text-slate-300">Traditional Approach</h3>
      <svg viewBox="0 0 320 210" role="img" aria-label="Disconnected reports, emails, letters and calendars" className="mx-auto h-auto w-full max-w-sm">
        <path d="M78 65 145 94 M242 65 175 94 M78 145 145 114 M242 145 175 114" stroke="#7b8190" strokeWidth="2" strokeDasharray="5 5" fill="none" />
        {[{x:78,y:48,t:"Reports"},{x:242,y:48,t:"Emails"},{x:78,y:162,t:"Letters"},{x:242,y:162,t:"Calendars"}].map(p=><g key={p.t}><rect x={p.x-58} y={p.y-20} width="116" height="40" rx="7" fill="#262a37" stroke="#656978"/><text x={p.x} y={p.y+4} fontSize="13" fill="#d1d5db" textAnchor="middle">{p.t}</text></g>)}
        <text x="160" y="119" fontSize="34" fill="#a0a5b2" textAnchor="middle">?</text>
      </svg>
      <p className="text-center text-sm text-slate-300">Disconnected responsibilities</p>
    </div>
    <div className={goldPanel+" p-4"}>
      <h3 className="text-center text-lg font-semibold text-[#f5cc42]">The SPM Solution</h3>
      <svg viewBox="0 0 320 210" role="img" aria-label="BOSai connects finance, notices, records and deadlines" className="mx-auto h-auto w-full max-w-sm">
        {[{x:72,y:48,t:"Finance"},{x:248,y:48,t:"Notices"},{x:72,y:162,t:"Records"},{x:248,y:162,t:"Deadlines"}].map(p=><g key={p.t}><path d={`M160 105 L${p.x} ${p.y}`} stroke="#f5cc42" strokeWidth="1.7"/><rect x={p.x-52} y={p.y-18} width="104" height="36" rx="7" fill="#262a37" stroke="#bfa04c"/><text x={p.x} y={p.y+4} fontSize="13" fill="#fff" textAnchor="middle">{p.t}</text></g>)}
        <circle cx="160" cy="105" r="43" fill="#f5cc42"/><text x="160" y="103" fontSize="19" fontWeight="bold" fill="#080b17" textAnchor="middle">BOSai</text><text x="160" y="119" fontSize="10" fill="#080b17" textAnchor="middle">Intelligence℠</text>
      </svg>
      <p className="text-center text-sm text-[#eac34b]">One connected process</p>
    </div>
  </div>;
}

function VideoPresentation() {
  const [playing,setPlaying] = useState(false);
  const [failed,setFailed] = useState(false);
  const start = () => { setFailed(false); setPlaying(true); };
  return <article className={panel+" mx-auto mt-10 max-w-4xl overflow-hidden"}>
    {playing ? <div className="aspect-video bg-black"><video src={VIDEO} poster={THUMBNAIL} controls autoPlay playsInline preload="metadata" className="h-full w-full" aria-label="Financial Intelligence and Responsible Stewardship" onError={()=>setFailed(true)} /></div> :
    <button type="button" onClick={start} aria-label="Watch Financial Intelligence and Responsible Stewardship" className="group relative block aspect-video w-full overflow-hidden bg-[#1c2130] focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300">
      <img src={THUMBNAIL} alt="Financial Intelligence and Responsible Stewardship — SPM V6" loading="lazy" decoding="async" className="h-full w-full object-contain"/>
      <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-black/10 group-hover:bg-black/25"><span className="grid h-16 w-16 place-items-center rounded-full bg-[#f5cc42] text-slate-950 shadow-lg transition group-hover:scale-110"><svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-8 w-8"><path d="M6 3 21 12 6 21z"/></svg></span></span>
    </button>}
    <div className="p-6 sm:p-8">
      <p className="text-xs font-semibold tracking-widest text-[#eac34b]">VIDEO PRESENTATION 06</p>
      <h3 className="mt-3 text-xl font-semibold sm:text-2xl">Financial Intelligence and Responsible Stewardship</h3>
      <p className={"mt-3 "+body}>Experience a more intelligent approach to association financial management, board visibility and the protection of community resources.</p>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        {playing ? <button type="button" className={secondary} onClick={()=>{setPlaying(false);setFailed(false);}}>Close video</button> : <button type="button" className={btn} onClick={start}>▶ Watch Presentation</button>}
        {failed && <a href={VIDEO} target="_blank" rel="noreferrer" className="text-sm text-[#f5cc42] underline">Open video directly</a>}
      </div>
    </div>
  </article>;
}

export default function CollectionsPage() {
  return <div className="min-h-screen bg-[#080b17] pb-24 text-white lg:pb-0">
    <SiteHeader />
    <main>
      {/* Introduction */}
      <section className={section+" bg-[radial-gradient(ellipse_at_top,rgba(234,179,8,0.10),transparent_65%)]"}>
        <div className={wrap+" text-center"}>
          <p className={label}>THE NEXT GENERATION OF ASSOCIATION COLLECTIONS</p>
          <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">Protecting Your Association&apos;s Financial Health.<span className="mt-3 block text-[#f5cc42]">Intelligent Collections. Professional Accountability.</span></h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">Greater financial visibility. Statutory awareness. Consistent follow-through. Responsible stewardship of your community&apos;s financial resources.</p>
          <HeroGraphic />
          <Solution className="mx-auto mt-10 max-w-3xl text-center"><p className="text-xl font-semibold sm:text-2xl">Collections should be a managed process — not an administrative afterthought.</p></Solution>
          <div className="mt-8 flex flex-wrap justify-center gap-4"><a href="#financial-stewardship" className={btn}>Experience the Difference</a><a href={DEMO} className={secondary}>Schedule a Live Demo</a></div>
        </div>
      </section>

      {/* Financial stewardship */}
      <section id="financial-stewardship" className={section+" scroll-mt-48"}>
        <div className={wrap}>
          <p className={label}>FINANCIAL STEWARDSHIP</p>
          <h2 className={h+" mt-4"}>Your Association Cannot Afford Unmanaged Collections.</h2>
          <p className={center+" mt-6 "+body}>Unpaid assessments affect more than an individual homeowner&apos;s account. They affect your association&apos;s ability to meet its financial obligations, maintain common areas, fund reserves and protect property values.</p>
          <p className={center+" mt-4 "+body}>When collection responsibilities are not consistently monitored, the financial burden can ultimately fall upon homeowners who pay their assessments on time.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{protection.map(([icon,title,text])=><article key={title} className={panel+" p-6"}><Icon name={icon} className="h-10 w-10 text-[#f5cc42]"/><h3 className="mt-4 text-lg font-semibold">{title}</h3><p className={"mt-3 "+body}>{text}</p></article>)}</div>
          <Solution className={panel+" mx-auto mt-8 max-w-5xl p-6 sm:p-8"}>With BOSai Intelligence℠, integrated financial information and professional management oversight, our collections approach is designed to protect the financial interests of the entire community while promoting fair, consistent and documented treatment of individual homeowners.</Solution>
        </div>
      </section>

      {/* Statutory notices */}
      <section id="statutory-notices" className={section+" scroll-mt-48"}>
        <div className={wrap}>
          <p className={label}>FLORIDA STATUTORY COLLECTIONS REQUIREMENTS</p>
          <h2 className={h+" mt-4"}>Statutory Deadlines Should Never Depend on Someone&apos;s Memory.</h2>
          <p className={sub}>Every Notice. Every Deadline. Every Action.</p>
          <p className={center+" mt-5 "+body}>Florida law establishes specific notice requirements for condominium and homeowners&apos; association assessment collections. Understanding those requirements is important. Having a structured management process to monitor them is equally important.</p>
          <div className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-3 sm:gap-5">
            {[["building","Chapter 718","Condominium Associations"],["house","Chapter 720","Homeowners' Associations"]].map(([icon,title,text])=><div key={title} className={panel+" p-4 text-center sm:p-6"}><Icon name={icon} className="mx-auto h-9 w-9 text-[#f5cc42]"/><h3 className="mt-3 text-lg font-semibold sm:text-xl">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{text}</p></div>)}
          </div>
          <div className="mx-auto mt-8 grid max-w-6xl gap-4 lg:grid-cols-3">
            {notices.map(([icon,title,days,text],i)=><article key={title} className={goldPanel+" relative p-6 sm:p-7"}>
              <div className="flex items-start justify-between gap-3"><Icon name={icon} className="h-9 w-9 text-[#f5cc42]"/><div className="text-center"><p className="text-4xl font-semibold tabular-nums text-[#f5cc42]">{days}</p><p className="text-xs font-semibold tracking-widest text-[#eac34b]">DAYS</p></div></div>
              <p className="mt-4 text-xs font-semibold tracking-wider text-[#eac34b]">STATUTORY NOTICE {String(i+1).padStart(2,"0")}</p>
              <h3 className="mt-2 text-xl font-semibold leading-tight">{title}</h3>
              <p className={"mt-4 "+body}>{text}</p>
            </article>)}
          </div>
          <div className="mx-auto mt-5 max-w-6xl text-sm leading-6 text-slate-400">
            <p>General statutory notice periods. Mailing, delivery, timing, legal exceptions and other requirements vary by chapter and circumstances. Foreclosure and lien proceedings remain subject to applicable law and legal review.</p>
            <p className="mt-2">For condominiums, the foreclosure notice affects judgment and recovery of attorney fees and costs; for HOAs, the statutory period generally restricts filing the foreclosure action. These are notice periods, not a fixed 120-day timeline.</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              <a className="text-[#eac34b] underline" href="https://www.flsenate.gov/Laws/Statutes/2026/718.121" target="_blank" rel="noreferrer">Florida Statute § 718.121</a>
              <a className="text-[#eac34b] underline" href="https://www.flsenate.gov/Laws/Statutes/2026/718.116" target="_blank" rel="noreferrer">§ 718.116</a>
              <a className="text-[#eac34b] underline" href="https://www.flsenate.gov/Laws/Statutes/2026/720.3085" target="_blank" rel="noreferrer">§ 720.3085</a>
            </div>
          </div>
          <Solution className={goldPanel+" mx-auto mt-8 max-w-5xl p-6 sm:p-8"}>
            <p>Our intelligent collections management initiative is designed around statutory notice requirements, documented deadlines and professional oversight — bringing structure and accountability to a critical association responsibility.</p>
            <p className="mt-4 text-xl font-semibold text-[#f5cc42]">Not just knowing the law. Managing the process.</p>
          </Solution>
        </div>
      </section>

      {/* Collections process */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>THE INTELLIGENT COLLECTIONS PROCESS</p>
          <h2 className={h+" mt-4"}>From Delinquency to Documented Resolution.</h2>
          <p className={center+" mt-5 "+body}>One connected management process designed to support timely action, statutory awareness and consistent follow-through.</p>
          <p className="mx-auto mt-3 max-w-3xl text-center text-sm leading-6 text-slate-400">Planned statutory notice and deadline controls within the existing BOSai management environment.</p>
          <ol className="mx-auto mt-9 max-w-4xl space-y-3 rounded-2xl border border-white/10 bg-[#101421] p-4 sm:p-6">
            {workflow.map(([icon,title,text],i)=><li key={title}>
              <div className={panel+" flex items-start gap-4 p-4 sm:p-5"}><span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-[#202331] text-[#f5cc42]"><Icon name={icon}/></span><div><p className="text-xs font-semibold tracking-wider text-[#eac34b]">STEP {i+1}</p><h3 className="mt-1 text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-300 sm:text-base">{text}</p></div></div>
              {i<workflow.length-1 && <p aria-hidden="true" className="ml-10 mt-2 text-xl text-[#eac34b]">↓</p>}
            </li>)}
          </ol>
          <Solution className="mx-auto mt-9 max-w-4xl text-center"><p className="text-xl font-semibold">Intelligence monitors the process. Management directs the action. Accountability supports the result.</p></Solution>
        </div>
      </section>

      {/* Differentiation */}
      <section className={section}>
        <div className={wrap}>
          <h2 className={h}>Beyond Traditional Collections Management.</h2>
          <p className={center+" mt-5 "+body}>A fundamentally different approach to protecting your association&apos;s financial resources.</p>
          <ComparisonGraphic />
          <div role="table" aria-label="Comparison of collections management approaches" className="mx-auto mt-8 max-w-5xl">
            <div role="row" className="grid grid-cols-2 gap-2 sm:gap-3"><div role="columnheader" className="rounded-lg bg-[#252733] p-4 text-center font-semibold text-slate-300">Traditional Approach</div><div role="columnheader" className="rounded-lg bg-[#30291a] p-4 text-center font-semibold text-[#f5cc42]">The SPM Solution</div></div>
            {comparisons.map(([left,right])=><div role="row" key={left} className="mt-2 grid grid-cols-2 gap-2 sm:gap-3"><div role="cell" className="flex items-start gap-2 rounded-lg bg-[#151824] p-3 text-sm leading-6 text-slate-300 sm:p-4 sm:text-base"><span aria-hidden="true" className="text-slate-400">−</span><span>{left}</span></div><div role="cell" className="flex items-start gap-2 rounded-lg bg-[#1c1d25] p-3 text-sm leading-6 text-white sm:p-4 sm:text-base"><span aria-hidden="true" className="text-[#f5cc42]">✓</span><span>{right}</span></div></div>)}
          </div>
          <p className="mx-auto mt-4 max-w-5xl text-center text-sm leading-6 text-slate-400">A comparison of operating approaches, rather than individual management companies.</p>
        </div>
      </section>

      {/* Board visibility */}
      <section className={section}>
        <div className={wrap}>
          <h2 className={h}>Your Board Deserves More Than a Delinquency Report.</h2>
          <p className={sub}>It Deserves Answers.</p>
          <p className={center+" mt-5 "+body}>Board members have fiduciary responsibilities to their communities. They should be able to obtain meaningful answers about the status of their association&apos;s collections without having to reconstruct the process themselves.</p>
          <div className={panel+" mx-auto mt-9 max-w-4xl p-6 sm:p-8"}>
            <p className="text-xs font-semibold tracking-widest text-[#eac34b]">QUESTIONS EVERY BOARD SHOULD BE ASKING</p>
            <ul className="mt-5 space-y-4">{questions.map(q=><li key={q} className="flex items-start gap-3 text-base leading-7"><Icon name="help" className="mt-1 h-6 w-6 shrink-0 text-[#f5cc42]"/><span>{q}</span></li>)}</ul>
          </div>
          <Solution className="mx-auto mt-8 max-w-4xl text-center"><p>By bringing financial information, collection responsibilities and supporting documentation into an organized management environment, our objective is to give boards greater visibility into how their association&apos;s financial interests are being protected.</p><p className="mt-5 text-xl font-semibold text-[#f5cc42]">Your board should not have to manage the management company.</p></Solution>
        </div>
      </section>

      {/* Enhanced collections support — approved association/owner charge distinction */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>EXCEPTIONAL SERVICE. EXCEPTIONAL VALUE.</p>
          <h2 className={h+" mt-4"}>Protecting Your Association Should Be Part of Managing It.</h2>
          <div className={goldPanel+" mx-auto mt-9 max-w-5xl p-7 text-center sm:p-12"}>
            <Icon name="shield" className="mx-auto h-16 w-16 text-[#f5cc42]"/>
            <h3 className="mt-5 text-2xl font-semibold sm:text-3xl">Enhanced Collections Support.<span className="mt-3 block text-3xl text-[#f5cc42] sm:text-4xl">At No Additional Charge to the Association.</span></h3>
            <p className={center+" mt-5 "+body}>Professional collections coordination is an important part of protecting the financial interests of the communities we manage.</p>
            <div className="mx-auto mt-6 max-w-3xl border-t border-white/10 pt-6 text-base leading-8 text-white">
              <p>Our enhanced management support combines financial visibility, organized follow-through and professional oversight without an additional SPM management charge to the association.</p>
              <p className="mt-4">Applicable SPM collection charges are assessed to the delinquent unit owner in accordance with the terms negotiated at the execution of the SPM management agreement, subject to applicable law and the association&apos;s governing documents.</p>
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-400">Third-party legal fees, recording fees and other applicable costs are separate.</p>
          </div>
          <Solution className="mx-auto mt-8 max-w-4xl text-center"><p className="text-xl font-semibold">More Value. Greater Accountability. Better Management.</p></Solution>
        </div>
      </section>

      {/* V6 */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>THE SPM / BOSai VIDEO EXPERIENCE</p>
          <h2 className={h+" mt-4"}>See Financial Intelligence in Action.</h2>
          <p className={center+" mt-5 "+body}>Discover how professional management and proprietary technology work together to support informed financial decisions and responsible stewardship.</p>
          <VideoPresentation />
          <Solution className="mx-auto mt-8 max-w-4xl text-center">Real technology. Practical applications. Professional management.</Solution>
        </div>
      </section>

      {/* Invitation */}
      <section className={section+" border-b-0 bg-[radial-gradient(ellipse_at_bottom,rgba(234,179,8,0.10),transparent_65%)]"}>
        <div className={wrap+" text-center"}>
          <h2 className={h}>Don&apos;t Just Ask Your Management Company About Delinquencies.<span className="mt-3 block text-[#f5cc42]">Ask How They Manage Them.</span></h2>
          <p className={center+" mt-6 "+body}>Before your board makes its next management decision, discover what becomes possible when decades of professional management experience, proprietary technology and genuine personal accountability come together.</p>
          <p className="mx-auto mt-4 max-w-3xl text-lg leading-8">Let us show you a more intelligent approach to protecting your association&apos;s financial resources.</p>
          <Solution className={goldPanel+" mx-auto mt-8 max-w-4xl p-7 text-center sm:p-10"}><p className="text-2xl font-semibold leading-relaxed sm:text-3xl">Greater Financial Visibility.<span className="block">Stronger Management Controls.</span><span className="block text-[#f5cc42]">Better Financial Protection.</span></p></Solution>
          <div className="mt-8 flex flex-col items-center gap-4"><a href={DEMO} className={btn}>Schedule Your Personal Demonstration</a><div className="flex flex-wrap justify-center gap-3"><a href="/proposal" className={secondary}>Request a Proposal</a><a href="/services" className={secondary}>View Services</a><a href="tel:+17546004755" className={secondary}>Call Now</a></div></div>
          <p className="mt-8 font-medium text-white">Stoutt Property Management℠</p><p className="mt-1 font-medium text-[#eac34b]">Powered by BOSai Software℠</p>
          <p className="mt-2 text-sm text-slate-300"><a href="tel:+17546004755" className="hover:underline">754-600-4755</a> · <a href="mailto:glenn@stouttmgmt.com" className="hover:underline">glenn@stouttmgmt.com</a></p>
        </div>
      </section>
    </main>
    <StickyMobileCTA />
  </div>;
}
