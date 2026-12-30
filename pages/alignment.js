import { useState } from "react";
import SiteHeader from "../components/SiteHeader";
import StickyMobileCTA from "../components/StickyMobileCTA";

const AWS = "https://stoutt-property-management.s3.us-east-1.amazonaws.com/";
const DEMO = "/request-demo";
const PROPOSAL = "/proposal";

const videos = [
  { id: "v1", title: "Board Alignment Framework", description: "Discover why clearly defined responsibilities and aligned expectations form the foundation of an effective management relationship.", video: AWS + "V1+-+SPM+Board+Alignment+Framework.mp4", thumbnail: AWS + "SPM_V1_Thumbnail.jpg" },
  { id: "v2", title: "Board Education", description: "Understand how an educated board can become a more confident and effective governing body.", video: AWS + "V2+-+SPM+Board+Education.mp4", thumbnail: AWS + "SPM_V2_Thumbnail.jpg" },
  { id: "v4", title: "From Board Decisions to Documented Results", description: "See how professional management and intelligent technology support the progression from governance decisions to documented action.", video: AWS + "V4+-+SPM+From+Board+Decisions+to+Documented+Results.mp4", thumbnail: AWS + "V4+-+From+Board+Decisions+to+Results.png" },
];

const education = [
  ["users", "Understand Your Responsibilities", "Recognize the distinction between governing an association and managing its daily operations."],
  ["shield", "Understand Your Obligations", "Develop awareness of fiduciary responsibilities, governing documents and applicable statutory requirements."],
  ["chart", "Understand Your Financial Position", "Make informed decisions based on accessible and understandable financial information."],
  ["message", "Understand Your Management Relationship", "Establish clear expectations for professional support, communication and accountability."],
];

const principles = [
  ["clipboard", "Establish Responsibilities", "Clarity begins with understanding who is responsible for what.", "Clarify fiduciary duties, governance obligations, oversight expectations and the respective responsibilities of the board and management.", "With BOSai Intelligence℠ and professional management guidance, the Board Operating Environment provides a dedicated location for association information, governance activities, approvals and management responsibilities. This helps establish a clearer distinction between board leadership and management execution."],
  ["shield", "Define Protection Protocols", "Protecting the association begins with understanding its risks.", "Establish proactive management practices involving documentation, vendor oversight, financial visibility, compliance awareness and follow-through.", "BOSai Software℠ supports organized financial information, maintenance responsibilities, association records and collections coordination. Combined with experienced professional oversight, these resources help management and the board identify matters requiring attention and support responsible stewardship."],
  ["network", "Create Operational Alignment", "Everyone working toward the same objectives.", "Establish communication standards, meeting structure, reporting expectations, escalation procedures and board-management collaboration.", "BOSai Intelligence℠ connects dedicated operating environments for board members, homeowners, management and financial teams. Association information and management activities can be organized within a shared operating structure rather than scattered across disconnected systems."],
  ["message", "Reduce Friction Before It Forms", "Address the conditions that create problems.", "Reduce misunderstandings, delayed decisions, unclear responsibilities and unnecessary reactive management.", "Through organized communications, documented responsibilities and intelligence-assisted management, SPM can better identify outstanding matters and coordinate follow-through. Ava AI also provides homeowners with an additional resource for routine assistance while preserving access to personal management service."],
  ["users", "Build Better Communities Through Better Governance", "The ultimate objective is a stronger community.", "Support better decisions, improved oversight, homeowner confidence and responsible long-term stewardship.", "By combining board education, accessible financial intelligence, organized management processes and preservation of institutional knowledge, SPM helps establish a management environment designed to support continuity and better-informed community leadership."],
];

const roles = [
  ["users", "Board of Directors", "Governance & Leadership", ["Establish policies and priorities", "Make authorized association decisions", "Provide financial oversight", "Exercise fiduciary responsibilities", "Protect long-term community interests"]],
  ["clipboard", "SPM Management", "Professional Execution", ["Provide professional guidance", "Implement authorized decisions", "Coordinate daily operations", "Organize reporting and documentation", "Monitor responsibilities and follow-through"]],
];

const workflow = [
  ["users", "Informed Board Decision", "The board reviews relevant information and makes an authorized decision."],
  ["folder", "Document the Decision", "The decision and associated responsibilities are recorded."],
  ["settings", "Management Coordination", "SPM organizes the appropriate actions and coordinates implementation."],
  ["chart", "Monitor Progress", "Management reviews outstanding responsibilities and communicates relevant developments."],
  ["clipboard", "Document the Result", "Completion and relevant records support accountability and institutional continuity."],
];

const stewardship = [
  ["Responsibility should be understood.", "Clarity establishes accountability."],
  ["Leadership should be taught.", "Education empowers better governance."],
  ["Education should reduce risk.", "Informed decisions support responsible oversight."],
  ["Systems should support people.", "Technology should simplify responsibilities, not complicate them."],
  ["Trust should be built intentionally.", "Transparency and consistent follow-through strengthen relationships."],
  ["Stewardship should protect the future.", "Today's decisions should consider tomorrow's community."],
];

const history = [["82", "Associations Managed"], ["$500M+", "Assets Overseen"], ["1992", "CAM Leadership Since"], ["Florida", "HOA & Condominium Focus"]];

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

function VideoGallery() {
  const [playing,setPlaying] = useState(null);
  const [failed,setFailed] = useState(null);
  const start = id=>{setFailed(null);setPlaying(id);};
  return <div className="mt-10 grid gap-6 lg:grid-cols-3">
    {videos.map(item=><article key={item.id} id={"alignment-video-"+item.id} className={panel+" flex flex-col overflow-hidden"}>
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

function AlignmentGraphic() {
  return <svg viewBox="0 0 540 340" role="img" aria-label="Education, governance and management come together in board alignment." className="mx-auto h-auto w-full max-w-xl">
    <defs><linearGradient id="alignment-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f5cc42" stopOpacity=".12"/><stop offset="100%" stopColor="#f5cc42" stopOpacity=".02"/></linearGradient></defs>
    <path d="M270 40 105 282H435Z" fill="url(#alignment-fill)" stroke="#bfa04c" strokeWidth="2.5" />
    <path d="M270 73V169 M135 259 222 202 M405 259 318 202" fill="none" stroke="#bfa04c" strokeWidth="2" strokeDasharray="5 5"/>
    <circle cx="270" cy="188" r="73" fill="#f5cc42"/>
    <text x="270" y="181" textAnchor="middle" fontSize="23" fontWeight="700" fill="#080b17">BOARD</text>
    <text x="270" y="207" textAnchor="middle" fontSize="21" fontWeight="700" fill="#080b17">ALIGNMENT</text>
    {[[270,40,"Education"],[105,282,"Governance"],[435,282,"Management"]].map(([x,y,title])=><g key={title}><rect x={x-91} y={y-26} width="182" height="52" rx="12" fill="#151824" stroke="#bfa04c" strokeWidth="1.5"/><text x={x} y={y+7} textAnchor="middle" fontSize="21" fontWeight="600" fill="#fff">{title}</text></g>)}
  </svg>;
}

export default function AlignmentPage() {
  return <div className="min-h-screen bg-[#080b17] pb-24 text-white lg:pb-0">
    <SiteHeader/>
    <main>
      {/* 1. Board Alignment Framework */}
      <section className={section+" bg-[radial-gradient(ellipse_at_top,rgba(234,179,8,0.10),transparent_65%)]"}>
        <div className={wrap+" text-center"}>
          <p className={label}>THE STOUTT BOARD ALIGNMENT FRAMEWORK™</p>
          <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">Better Educated Boards.<span className="mt-2 block">Better Supported Decisions.</span><span className="mt-2 block text-[#f5cc42]">Better Governed Communities.</span></h1>
          <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-slate-300">Exceptional community management begins long before the first maintenance request, financial report or board meeting. It begins with an educated board, clearly defined responsibilities and a management relationship built on mutual understanding.</p>
          <div className="mt-8"><AlignmentGraphic/></div>
          <Solution className="mx-auto mt-6 max-w-3xl border-t border-white/10 pt-8 text-center"><p className="text-xl font-semibold leading-relaxed sm:text-2xl">We Don&apos;t Simply Manage Your Community. We Help Your Board Lead It.</p></Solution>
          <div className="mt-8"><a href="#framework" className={btn}>Discover the Framework</a></div>
        </div>
      </section>

      {/* 2. Board leadership */}
      <section className={section} id="board-leadership">
        <div className={wrap}>
          <p className={label}>UNDERSTANDING BOARD LEADERSHIP</p>
          <h2 className={h+" mt-4"}>Your Board Was Elected to Govern. Not to Become Property Management Experts.</h2>
          <div className={center+" mt-6 space-y-4 "+body}><p>Most board members volunteer their time because they care about their communities. They bring valuable professional and personal experience, but may have little prior experience in community association governance.</p><p>Understanding fiduciary responsibilities, financial oversight, statutory obligations and the relationship between governance and management should not be left to trial and error.</p></div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">{education.map(([icon,title,text])=><article key={title} className={panel+" flex items-start gap-4 p-6 sm:p-7"}><Icon name={icon} className="h-9 w-9 shrink-0 text-[#f5cc42]"/><div><h3 className="text-xl font-semibold">{title}</h3><p className={"mt-3 "+body}>{text}</p></div></article>)}</div>
          <Solution className={goldPanel+" mt-8 p-6 text-center sm:p-8"}><p className="mx-auto max-w-4xl text-lg leading-8">Professional guidance combined with a dedicated Board Operating Environment helps make the responsibilities of governance more understandable, accessible and manageable.</p><p className="mt-5 text-xl font-semibold text-[#f5cc42]">Education Creates Confidence. Confidence Supports Better Decisions.</p></Solution>
        </div>
      </section>

      {/* 3. Five principles */}
      <section id="framework" className={section+" scroll-mt-48"}>
        <div className={wrap}>
          <p className={label}>FROM PHILOSOPHY TO PRACTICAL APPLICATION</p>
          <h2 className={h+" mt-4"}>Five Principles. One Connected Management Environment.</h2>
          <div className="mx-auto mt-10 grid max-w-6xl gap-5">{principles.map(([icon,title,subtitle,intro,spm],i)=><article key={title} className={panel+" grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_1.15fr] lg:items-center"}>
            <div><div className="flex items-center gap-3 text-[#f5cc42]"><Icon name={icon}/><span className="text-xs font-semibold uppercase tracking-widest">Principle {i+1}</span></div><h3 className="mt-4 text-2xl font-semibold">{title}</h3><p className="mt-3 font-medium text-[#f5cc42]">{subtitle}</p><p className={"mt-3 "+body}>{intro}</p></div>
            <Solution className="rounded-xl border border-[#bfa04c]/60 bg-[#0e121f] p-5 sm:p-6"><p className="leading-7 text-slate-200">{spm}</p></Solution>
          </article>)}</div>
          <p className="mx-auto mt-9 max-w-4xl text-center text-xl font-semibold leading-relaxed text-[#f5cc42] sm:text-2xl">Five Principles Developed Through Experience. Supported by Technology Built From Experience.</p>
        </div>
      </section>

      {/* 4. Governance and execution */}
      <section className={section+" bg-[#0e121e]"}>
        <div className={wrap}>
          <p className={label}>CLEAR RESPONSIBILITIES. SHARED OBJECTIVES.</p>
          <h2 className={h+" mt-4"}>The Board Governs. Management Executes. Technology Supports Both.</h2>
          <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 sm:gap-8">{roles.map(([icon,title,subtitle,items])=><article key={title} className={goldPanel+" p-6 sm:p-8"}><Icon name={icon} className="h-10 w-10 text-[#f5cc42]"/><h3 className="mt-4 text-2xl font-semibold">{title}</h3><p className="mt-2 font-semibold text-[#f5cc42]">{subtitle}</p><ul className="mt-5 space-y-3">{items.map(item=><li key={item} className="flex items-start gap-3 text-slate-200"><span aria-hidden="true" className="text-[#f5cc42]">✓</span><span>{item}</span></li>)}</ul></article>)}</div>
          <div className="mx-auto max-w-5xl">
            <svg aria-hidden="true" viewBox="0 0 1000 75" preserveAspectRatio="none" className="hidden h-16 w-full sm:block"><path d="M240 0 V25 H500 V75 M760 0 V25 H500" fill="none" stroke="#bfa04c" strokeWidth="2" vectorEffect="non-scaling-stroke"/></svg>
            <div aria-hidden="true" className="mx-auto h-8 w-px bg-[#bfa04c] sm:hidden"/>
            <div className="mx-auto max-w-lg rounded-2xl border border-[#bfa04c] bg-[#f5cc42] p-6 text-center text-slate-950"><Icon name="network" className="mx-auto h-10 w-10"/><h3 className="mt-3 text-2xl font-bold">BOSai Intelligence℠</h3><p className="mt-2 font-medium">One Connected Operating Environment</p></div>
          </div>
          <p className={center+" mt-8 "+body}>Technology does not replace the authority of the board or the professional judgment of management. It supports both through organized information, communication and documented responsibilities.</p>
          <Solution className="mx-auto mt-8 max-w-4xl text-center"><p className="text-xl font-semibold leading-relaxed sm:text-2xl">Different Responsibilities. One Shared Commitment to Your Community.</p></Solution>
        </div>
      </section>

      {/* 5. Governance in action */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>GOVERNANCE IN ACTION</p>
          <h2 className={h+" mt-4"}>A Board Decision Should Be the Beginning of a Process. Not the End of a Conversation.</h2>
          <p className={center+" mt-6 "+body}>Making a decision at a board meeting is only one part of effective governance. Implementation, communication, follow-through and documentation are equally important.</p>
          <ol className="mt-10 grid gap-4 lg:grid-cols-5">{workflow.map(([icon,title,text],i)=><li key={title} className="relative flex min-w-0 flex-col"><article className={panel+" flex h-full flex-col items-center p-5 text-center"}><span className="grid h-16 w-16 place-items-center rounded-full border border-[#bfa04c] text-[#f5cc42]"><Icon name={icon}/></span><h3 className="mt-4 text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-300">{text}</p></article>{i<workflow.length-1&&<span aria-hidden="true" className="z-10 mx-auto -mb-3 text-xl font-bold text-[#f5cc42] lg:absolute lg:-right-4 lg:top-1/2 lg:mx-0"><span className="lg:hidden">↓</span><span className="hidden lg:inline">→</span></span>}</li>)}</ol>
          <Solution className={goldPanel+" mx-auto mt-10 max-w-5xl p-6 text-center sm:p-8"}><p className="text-xl font-semibold leading-relaxed sm:text-2xl">Education Supports the Decision. Intelligence Connects the Process. Management Delivers the Action.</p></Solution>
        </div>
      </section>

      {/* 6. Stewardship and experience */}
      <section className={section+" bg-[#0e121e]"}>
        <div className={wrap}>
          <p className={label}>A PHILOSOPHY OF STEWARDSHIP</p>
          <h2 className={h+" mt-4"}>This Is Not Simply How We Manage.<span className="mt-2 block text-[#f5cc42]">It Is How We Think.</span></h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{stewardship.map(([title,text])=><article key={title} className={panel+" p-6 text-center"}><h3 className="text-lg font-semibold text-[#f5cc42]">{title}</h3><p className={"mt-3 "+body}>{text}</p></article>)}</div>
          <div className="mt-14 border-t border-white/10 pt-12">
            <p className={label}>BUILT FROM REAL MANAGEMENT EXPERIENCE</p>
            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">{history.map(([value,title])=><div key={title} className={goldPanel+" p-5 text-center sm:p-6"}><p className="text-3xl font-bold text-[#f5cc42] sm:text-4xl">{value}</p><p className="mt-2 text-sm leading-6 text-slate-200">{title}</p></div>)}</div>
            <p className={center+" mt-8 "+body}>Decades of professional community association management experience provided the foundation for the development of BOSai Software℠.</p>
          </div>
        </div>
      </section>

      {/* 7. Video experience */}
      <section id="alignment-videos" className={section+" scroll-mt-48"}>
        <div className={wrap}>
          <p className={label}>THE SPM / BOSai VIDEO EXPERIENCE</p>
          <h2 className={h+" mt-4"}>See How Better Governance Becomes Better Management.</h2>
          <p className={center+" mt-6 "+body}>Explore the philosophy, educational foundation and practical execution behind the Stoutt management model.</p>
          <VideoGallery/>
          <Solution className="mx-auto mt-9 max-w-4xl text-center"><p className="text-2xl font-semibold text-[#f5cc42]">Education. Alignment. Execution.</p><p className="mt-3 text-lg">Three essential components of a better governed community.</p></Solution>
        </div>
      </section>

      {/* 8. Begin with alignment */}
      <section className={section+" bg-[radial-gradient(ellipse_at_bottom,rgba(234,179,8,0.10),transparent_70%)]"}>
        <div className={wrap+" text-center"}>
          <p className={label}>BEGIN WITH ALIGNMENT</p>
          <h2 className={h+" mt-4"}>Your Board Shouldn&apos;t Have to Learn Through Mistakes.<span className="mt-3 block text-[#f5cc42]">It Should Have a Management Partner That Helps It Succeed.</span></h2>
          <p className={center+" mt-6 "+body}>Imagine a management relationship where responsibilities are understood, information is accessible, decisions are supported and professional management is aligned with the objectives of your community.</p>
          <div className={goldPanel+" mx-auto mt-10 max-w-4xl p-7 sm:p-10"}><p className="font-semibold text-[#f5cc42]">Our Signature Belief</p><div className="mt-5 space-y-3 text-xl font-semibold leading-relaxed sm:text-2xl"><p>A Better Educated Board Becomes a Better Governing Body.</p><p>A Better Governing Body Makes Better Decisions.</p><p>Better Decisions Create Stronger Communities.</p></div></div>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row"><a href={DEMO} className={btn}>Schedule Your Personal Demonstration</a><a href={PROPOSAL} className={secondary}>Request a Proposal</a></div>
          <div className="mt-10"><p className="text-lg font-semibold">Stoutt Property Management℠</p><p className="mt-2 text-sm font-medium text-[#f5cc42]">Powered by BOSai Software℠</p></div>
        </div>
      </section>
    </main>
    <StickyMobileCTA/>
  </div>;
}
