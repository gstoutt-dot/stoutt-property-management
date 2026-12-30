import { useState } from "react";
import SiteHeader from "../components/SiteHeader";
import StickyMobileCTA from "../components/StickyMobileCTA";

const AWS = "https://stoutt-property-management.s3.us-east-1.amazonaws.com/";
const DEMO = "/request-demo";
const PROPOSAL = "/proposal";
const PHONE = "tel:+17546004755";

const problems = [
  ["mail", "Unanswered Communications", "Information becomes scattered across emails, telephone calls and individual inboxes."],
  ["clipboard", "Repeated Follow-Ups", "Responsibilities lack a consistent, documented process for completion."],
  ["wallet", "Unmanaged Delinquencies", "Collection activity lacks visibility and structured deadline monitoring."],
  ["wrench", "Maintenance Frustrations", "Service requests and vendor responsibilities become disconnected."],
  ["users", "Management Turnover", "Valuable association knowledge can disappear when personnel change."],
  ["clock", "Reactive Management", "Management spends too much time responding to problems instead of identifying priorities."],
];

const solutions = [
  ["message", "Communication", "Repeated calls and emails.", "Ava AI, organized communications and access to real management professionals.", "/services#video-v5", "Explore homeowner communication"],
  ["users", "Board Responsibilities", "Constantly chasing management for answers.", "A dedicated Board Operating Environment designed around governance and fiduciary responsibilities.", "/services#video-v4", "Explore board governance"],
  ["chart", "Financial Oversight", "Waiting for reports to understand financial conditions.", "BOSai Accounting℠ and accessible financial intelligence.", "/services#video-v6", "Explore financial management"],
  ["shield", "Collections", "Outstanding balances without consistent follow-through.", "Structured collections coordination, statutory awareness and enhanced support at no additional charge to the association.", "/collections", "Explore collections accountability"],
  ["wrench", "Maintenance", "Repeated reminders about unresolved requests.", "Organized service requests, vendor coordination and documented progress.", "/services#connected-process", "Explore the connected management process"],
  ["database", "Management Continuity", "Starting over when a property manager leaves.", "Preservation of association records, responsibilities and institutional knowledge.", "/services#our-services", "Explore management services"],
];

const transitionSteps = [
  ["clipboard", "Understand Your Community", "Review your association's needs, priorities, existing challenges and board expectations."],
  ["folder", "Organize Association Information", "Coordinate the transfer of governing documents, financial records, contracts and operational information."],
  ["settings", "Establish Your Operating Environment", "Configure the BOSai management environment around your community's requirements."],
  ["users", "Introduce Your Community", "Orient board members and homeowners to their dedicated operating environments and communication resources."],
  ["chart", "Establish Management Priorities", "Identify outstanding responsibilities and establish an organized approach to ongoing management."],
];

const questions = [
  "How do you track management responsibilities through completion?",
  "How can our board access financial information between meetings?",
  "How do you monitor statutory collection deadlines?",
  "What happens to our association's knowledge when personnel change?",
  "How can homeowners obtain assistance outside normal office hours?",
  "How are board decisions documented and followed through?",
  "Do you own and control your management technology?",
  "Can you demonstrate your actual management operating environment before we sign?",
];

const videos = [
  { id: "v3", title: "Proactive Community Management", description: "Discover how intelligent management supports proactive oversight rather than reactive administration.", video: AWS + "V3+-+SPM+Proactive+Community+Management.mp4", thumbnail: AWS + "SPM_V3_Thumbnail.jpg" },
  { id: "v4", title: "From Board Decisions to Documented Results", description: "See how board decisions can become organized responsibilities with documented follow-through.", video: AWS + "V4+-+SPM+From+Board+Decisions+to+Documented+Results.mp4", thumbnail: AWS + "V4+-+From+Board+Decisions+to+Results.png" },
  { id: "v5", title: "The Homeowner Experience", description: "Experience how intelligent technology and personal service work together for your homeowners.", video: AWS + "V5+-+SPM+The+Homeowner+Experience.mp4", thumbnail: AWS + "V5+-+The+Homeowner+Experience.png" },
];

const icons = {
  users: "M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2 M16 4a4 4 0 0 1 0 8 M21 21v-2a4 4 0 0 0-3-4 M9.5 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8",
  network: "M9 2h6v6H9z M2 16h6v6H2z M16 16h6v6h-6z M12 8v4 M5 16v-4h14v4",
  shield: "M12 2 21 6v6c0 5-4 8-9 10-5-2-9-5-9-10V6z M7 12l3 3 7-7",
  mail: "M3 5h18v14H3z M3 6l9 7 9-7",
  clipboard: "M8 5H5v16h14V5h-3 M9 3h6v4H9z M8 12h8 M8 16h8",
  wallet: "M20 8V5H5a2 2 0 0 0-2 2v12h18V8H5 M21 12h-5v4h5",
  wrench: "M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L14 13l-3-3z",
  clock: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M12 6v6l4 2",
  message: "M21 11.5a8.5 8.5 0 0 1-8.5 8.5H3l1.5-4A8.5 8.5 0 1 1 21 11.5z M8 12h.01 M12 12h.01 M16 12h.01",
  chart: "M3 3v18h18 M6 16l5-5 4 3 6-8 M16 6h5v5",
  database: "M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0 M3 6v12a9 4 0 0 0 18 0V6 M3 12a9 4 0 0 0 18 0",
  folder: "M3 5h7l2 3h9v12H3z M3 11h18",
  settings: "M12 3v3 M12 18v3 M3 12h3 M18 12h3 M5.6 5.6l2.1 2.1 M16.3 16.3l2.1 2.1 M5.6 18.4l2.1-2.1 M16.3 7.7l2.1-2.1 M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10",
  help: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M9 8a3 3 0 1 1 4 3c-1 1-1 2-1 3 M12 17h.01",
};

function Icon({ name, className = "h-8 w-8" }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}><path d={icons[name]}/></svg>;
}

const section = "border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24";
const wrap = "mx-auto max-w-7xl";
const h = "text-center text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl";
const body = "text-base leading-7 text-slate-300 sm:leading-8";
const center = "mx-auto max-w-3xl text-center";
const label = "text-center text-xs font-semibold tracking-widest text-[#f5cc42] sm:text-sm";
const panel = "rounded-2xl border border-white/10 bg-[#151824]";
const goldPanel = "rounded-2xl border border-[#bfa04c] bg-[#151824]";
const solution = "font-semibold text-[#f5cc42]";
const btn = "inline-flex items-center justify-center rounded-full bg-[#f5cc42] px-6 py-3.5 text-center text-sm font-semibold text-slate-950 transition hover:bg-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-300";
const secondary = "inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-300";

function Solution({ children, className = "", title = "The SPM Solution" }) {
  return <div className={className}><p className={solution}>{title}</p><div className="mt-3 text-white">{children}</div></div>;
}

function HeroGraphic() {
  return <div className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-2 sm:gap-5">
    {[["users","Experienced Leadership"],["network","Intelligent Technology"],["shield","Professional Accountability"]].map(([icon,title])=><div key={title} className="flex min-w-0 flex-col items-center text-center">
      <span className="grid h-20 w-20 place-items-center rounded-full border border-[#bfa04c] bg-[#151824] text-[#f5cc42] sm:h-28 sm:w-28"><Icon name={icon} className="h-9 w-9 sm:h-12 sm:w-12"/></span>
      <p className="mt-4 break-words text-sm font-semibold leading-6 sm:text-lg">{title}</p>
    </div>)}
  </div>;
}

function TraditionalGraphic() {
  return <svg viewBox="0 0 600 360" role="img" aria-label="Changing from management company A to company B while retaining disconnected systems can lead to similar frustrations." className="mx-auto h-auto w-full max-w-3xl">
    {[{x:60,t:"A"},{x:340,t:"B"}].map(({x,t})=><g key={t}>
      <rect x={x} y="10" width="200" height="65" rx="10" fill="#202330" stroke="#777b85"/>
      <text x={x+100} y="38" fontSize="17" fill="#fff" textAnchor="middle">Management</text><text x={x+100} y="60" fontSize="17" fill="#fff" textAnchor="middle">Company {t}</text>
      <path d={`M${x+100} 75 V95 H300 V110`} stroke="#8c919b" strokeWidth="1.5" strokeDasharray="5 5" fill="none"/>
    </g>)}
    <path d="M270 42 H330 M320 34 330 42 320 50" stroke="#f5cc42" strokeWidth="2.5" fill="none"/>
    <rect x="95" y="110" width="410" height="48" rx="8" fill="#151824" stroke="#777b85"/>
    <text x="300" y="139" fill="#d1d5db" fontSize="17" textAnchor="middle">Similar disconnected operating systems</text>
    {["Communication","Accounting","Maintenance","Documents"].map((item,i)=><g key={item}>
      <path d={`M300 158 V178 H${75+i*150} V198`} stroke="#777b85" strokeDasharray="5 5" fill="none"/>
      <rect x={5+i*150} y="198" width="140" height="48" rx="7" fill="#202330" stroke="#555966"/>
      <text x={75+i*150} y="227" fontSize="15" fill="#fff" textAnchor="middle">{item}</text>
      <path d={`M${75+i*150} 246 V265 H300 V290`} stroke="#777b85" strokeDasharray="5 5" fill="none"/>
    </g>)}
    <rect x="130" y="290" width="340" height="50" rx="9" fill="#25202a" stroke="#bfa04c"/>
    <text x="300" y="320" fontSize="18" fill="#f5cc42" textAnchor="middle">Potentially similar frustrations</text>
  </svg>;
}

function ConnectedGraphic() {
  const nodes=[{x:110,y:42,t:"Board"},{x:490,y:42,t:"Homeowners"},{x:110,y:300,t:"Financial Teams"},{x:490,y:300,t:"Management"}];
  return <svg viewBox="0 0 600 345" role="img" aria-label="BOSai Intelligence connects the board, homeowners, financial teams and management." className="mx-auto h-auto w-full max-w-3xl">
    {nodes.map(p=><g key={p.t}><path d={`M300 170 L${p.x} ${p.y}`} stroke="#bfa04c" strokeWidth="2.5"/><rect x={p.x-100} y={p.y-25} width="200" height="50" rx="9" fill="#151824" stroke="#bfa04c"/><text x={p.x} y={p.y+5} fill="#fff" fontSize="18" textAnchor="middle">{p.t}</text></g>)}
    <circle cx="300" cy="170" r="88" fill="#f5cc42"/><text x="300" y="167" fill="#080b17" textAnchor="middle" fontWeight="bold" fontSize="38">BOSai</text><text x="300" y="193" fill="#080b17" textAnchor="middle" fontSize="19">Intelligence℠</text>
  </svg>;
}

function VideoGallery() {
  const [playing,setPlaying] = useState(null);
  const [failed,setFailed] = useState(null);
  const start = id=>{setFailed(null);setPlaying(id);};
  return <div className="mt-10 grid gap-6 lg:grid-cols-3">
    {videos.map(item=><article key={item.id} id={"why-video-"+item.id} className={panel+" flex flex-col overflow-hidden"}>
      {playing===item.id?<div className="aspect-video bg-black"><video key={item.id} src={item.video} poster={item.thumbnail} controls autoPlay playsInline preload="metadata" aria-label={item.title} className="h-full w-full" onError={()=>setFailed(item.id)}/></div>:
      <button type="button" aria-label={"Watch "+item.title} onClick={()=>start(item.id)} className="group relative block aspect-video w-full overflow-hidden bg-[#1c2130] focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300">
        <img src={item.thumbnail} alt={item.title} loading="lazy" decoding="async" className="h-full w-full object-contain"/>
        <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-black/10 transition group-hover:bg-black/25"><span className="grid h-14 w-14 place-items-center rounded-full bg-[#f5cc42] text-slate-950 shadow-lg transition group-hover:scale-110"><svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-7 w-7"><path d="M6 3 21 12 6 21z"/></svg></span></span>
      </button>}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#eac34b]">{item.id}</p>
        <h3 className="mt-3 text-xl font-semibold leading-tight">{item.title}</h3>
        <p className={"mt-3 "+body}>{item.description}</p>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
          {playing===item.id?<button type="button" onClick={()=>{setPlaying(null);setFailed(null);}} className={secondary}>Close video</button>:<button type="button" onClick={()=>start(item.id)} className="text-sm font-semibold text-[#f5cc42] hover:underline">▶ Watch presentation</button>}
          {failed===item.id && <a className="text-sm text-[#f5cc42] underline" href={item.video} target="_blank" rel="noreferrer">Open video directly</a>}
        </div>
      </div>
    </article>)}
  </div>;
}

export default function WhySwitchPage() {
  return <div className="min-h-screen bg-[#080b17] pb-24 text-white lg:pb-0">
    <SiteHeader/>
    <main>
      {/* 1. Opening */}
      <section className={section+" bg-[radial-gradient(ellipse_at_top,rgba(234,179,8,0.10),transparent_65%)]"}>
        <div className={wrap+" text-center"}>
          <p className={label}>YOUR COMMUNITY DESERVES MORE</p>
          <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">Don&apos;t Just Change Your Management Company.<span className="mt-3 block text-[#f5cc42]">Change the Way Your Community Is Managed.</span></h1>
          <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-slate-300">Changing management companies should mean more than replacing one property manager with another. It should mean changing the operating environment, the level of accountability and the quality of service your entire community experiences.</p>
          <HeroGraphic/>
          <Solution className="mx-auto mt-10 max-w-3xl border-t border-white/10 pt-8 text-center"><p className="text-xl font-semibold leading-relaxed sm:text-2xl">A better management experience begins with a better management system.</p></Solution>
          <div className="mt-8 flex flex-wrap justify-center gap-4"><a href="#understanding-the-problem" className={btn}>Experience the Difference</a></div>
        </div>
      </section>

      {/* 2. Identify the real problem */}
      <section id="understanding-the-problem" className={section+" scroll-mt-48"}>
        <div className={wrap}>
          <p className={label}>UNDERSTANDING THE PROBLEM</p>
          <h2 className={h+" mt-4"}>Is Your Board Managing the Community — or Managing the Management Company?</h2>
          <p className={center+" mt-5 "+body}>Board members volunteer their time to lead their communities. They should not have to spend that time repeatedly reminding management to perform its responsibilities.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{problems.map(([icon,title,text])=><article key={title} className={panel+" flex items-start gap-4 p-6"}><Icon name={icon} className="h-9 w-9 shrink-0 text-[#f5cc42]"/><div><h3 className="text-lg font-semibold">{title}</h3><p className={"mt-3 "+body}>{text}</p></div></article>)}</div>
          <Solution title="The SPM Perspective" className="mx-auto mt-9 max-w-4xl text-center"><p className="text-xl font-semibold leading-relaxed">These are not always personnel problems. Often, they are operating system problems.</p></Solution>
        </div>
      </section>

      {/* 3. Why changing companies is not always the answer */}
      <section className={section}>
        <div className={wrap}>
          <h2 className={h}>A Different Company.<span className="mt-2 block text-[#f5cc42]">The Same Problems?</span></h2>
          <div className={panel+" mx-auto mt-8 max-w-5xl p-4 sm:p-8"}><TraditionalGraphic/></div>
          <p className={center+" mt-6 "+body}>If your new management company relies on similar disconnected systems and administrative processes, changing companies may not address the underlying problems.</p>
          <div className="mx-auto mt-10 max-w-5xl border-t border-white/10 pt-10 text-center">
            <Solution><h3 className="text-2xl font-semibold leading-tight sm:text-3xl">We Didn&apos;t Just Change the Management Process.<span className="mt-3 block text-[#f5cc42]">We Built a Better Operating Environment.</span></h3></Solution>
            <div className={goldPanel+" mt-8 p-4 sm:p-8"}><ConnectedGraphic/></div>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8">One connected management environment. Dedicated operating environments. Professional oversight. Personal service.</p>
          </div>
        </div>
      </section>

      {/* 4. Everyday frustrations and solutions */}
      <section className={section}>
        <div className={wrap}>
          <h2 className={h}>From Everyday Frustrations to Intelligent Solutions.</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">{solutions.map(([icon,title,frustration,answer,href,link])=><article key={title} className={panel+" flex flex-col p-6 sm:p-8"}>
            <div className="flex items-center gap-3"><Icon name={icon} className="h-9 w-9 text-[#f5cc42]"/><h3 className="text-xl font-semibold">{title}</h3></div>
            <p className="mt-5 text-xs font-semibold tracking-wider text-slate-400">THE FRUSTRATION</p>
            <p className={"mt-2 "+body}>{frustration}</p>
            <Solution className="mt-5 border-t border-white/10 pt-5"><p className="text-base leading-7 sm:leading-8">{answer}</p></Solution>
            <div className="mt-auto pt-5"><a className="inline-block text-sm font-semibold leading-6 text-[#f5cc42] hover:underline" href={href}>{link} →</a></div>
          </article>)}</div>
        </div>
      </section>

      {/* 5. Structured transition */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>A STRUCTURED MANAGEMENT TRANSITION</p>
          <h2 className={h+" mt-4"}>Changing Management Shouldn&apos;t Create Another Management Problem.</h2>
          <p className={center+" mt-5 "+body}>A successful transition begins with understanding your community, preserving its institutional knowledge and establishing clear responsibilities.</p>
          <ol className="mx-auto mt-9 max-w-4xl space-y-3 rounded-2xl border border-white/10 bg-[#101421] p-4 sm:p-6">
            {transitionSteps.map(([icon,title,text],i)=><li key={title}>
              <div className={panel+" flex items-start gap-4 p-4 sm:p-5"}><span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-[#252331] text-[#f5cc42]"><Icon name={icon}/></span><div><p className="text-xs font-semibold tracking-wider text-[#f5cc42]">STEP {i+1}</p><h3 className="mt-1 text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-300 sm:text-base">{text}</p></div></div>
              {i<transitionSteps.length-1 && <p aria-hidden="true" className="ml-10 mt-2 text-xl text-[#f5cc42]">↓</p>}
            </li>)}
          </ol>
          <Solution className="mx-auto mt-9 max-w-4xl text-center"><p className="text-xl font-semibold">A New Beginning. Not a Disruption.</p></Solution>
        </div>
      </section>

      {/* 6. Questions boards should ask */}
      <section className={section}>
        <div className={wrap}>
          <h2 className={h}>Before You Select Your Next Management Company, Ask These Questions.</h2>
          <p className={center+" mt-5 "+body}>A management proposal tells you what a company promises. These questions help you understand how it intends to deliver.</p>
          <div className={panel+" mx-auto mt-9 max-w-4xl p-6 sm:p-8"}><ul className="space-y-5">{questions.map(q=><li key={q} className="flex items-start gap-3 text-base leading-7"><Icon name="help" className="mt-1 h-6 w-6 shrink-0 text-[#f5cc42]"/><span>{q}</span></li>)}</ul></div>
          <Solution title="The SPM Difference" className="mx-auto mt-9 max-w-4xl text-center"><h3 className="text-2xl font-semibold leading-relaxed sm:text-3xl">Don&apos;t Settle for Answers.<span className="block text-[#f5cc42]">Ask for a Demonstration.</span></h3></Solution>
        </div>
      </section>

      {/* 7. Three existing video presentations */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>THE SPM / BOSai VIDEO EXPERIENCE</p>
          <h2 className={h+" mt-4"}>See What Your Community Could Experience.</h2>
          <VideoGallery/>
          <Solution className="mx-auto mt-9 max-w-4xl text-center"><p className="text-xl font-semibold leading-relaxed">Real Technology. Real Management Experience. A Real Difference.</p></Solution>
        </div>
      </section>

      {/* 8. Closing invitation */}
      <section className={section+" border-b-0 bg-[radial-gradient(ellipse_at_bottom,rgba(234,179,8,0.10),transparent_65%)]"}>
        <div className={wrap+" text-center"}>
          <h2 className={h}>Your Community Has Too Much at Stake to Settle for the Same Management Experience.</h2>
          <p className={center+" mt-6 "+body}>Since 1992, our management philosophy has been shaped by real community association responsibilities, real challenges and real relationships.</p>
          <p className={center+" mt-4 "+body}>Today, that experience is combined with proprietary intelligent technology designed to make professional management more efficient, accessible and accountable.</p>
          <Solution className={goldPanel+" mx-auto mt-8 max-w-4xl p-7 text-center sm:p-10"}><p className="text-2xl font-semibold leading-relaxed sm:text-3xl">Stop Managing Your Management Company.<span className="block">Start Leading Your Community.</span><span className="mt-2 block text-[#f5cc42]">We&apos;ll Take Care of the Management.</span></p></Solution>
          <div className="mt-8 flex flex-col items-center gap-4"><a href={DEMO} className={btn}>Schedule Your Personal Demonstration</a><div className="flex flex-wrap justify-center gap-3"><a href={PROPOSAL} className={secondary}>Request a Proposal</a><a href="/services" className={secondary}>Explore Services</a><a href={PHONE} className={secondary}>Call Now</a></div></div>
          <p className="mt-8 font-medium text-white">Stoutt Property Management℠</p>
          <p className="mt-1 font-medium text-[#f5cc42]">Powered by BOSai Software℠</p>
        </div>
      </section>
    </main>
    <StickyMobileCTA/>
  </div>;
}
