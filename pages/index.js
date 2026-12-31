import React, { useState } from "react";

const AWS = "https://stoutt-property-management.s3.us-east-1.amazonaws.com/";

const videos = [
  { id: "v1", title: "Board Alignment Framework", video: AWS + "V1+-+SPM+Board+Alignment+Framework.mp4", thumbnail: AWS + "SPM_V1_Thumbnail.jpg" },
  { id: "v2", title: "Board Education", video: AWS + "V2+-+SPM+Board+Education.mp4", thumbnail: AWS + "SPM_V2_Thumbnail.jpg" },
  { id: "v3", title: "Proactive Community Management", video: AWS + "V3+-+SPM+Proactive+Community+Management.mp4", thumbnail: AWS + "SPM_V3_Thumbnail.jpg" },
  { id: "v4", title: "From Board Decisions to Documented Results", video: AWS + "V4+-+SPM+From+Board+Decisions+to+Documented+Results.mp4", thumbnail: AWS + "V4+-+From+Board+Decisions+to+Results.png" },
  { id: "v5", title: "The Homeowner Experience", video: AWS + "V5+-+SPM+The+Homeowner+Experience.mp4", thumbnail: AWS + "V5+-+The+Homeowner+Experience.png" },
  { id: "v6", title: "Financial Intelligence and Responsible Stewardship", video: AWS + "V6+-+SPM+Financial+Intelligence+and+Responsible+Stewardship.mp4", thumbnail: AWS + "V6+-+Financial+Intelligence+and+Responsible+Stewardship.png" },
  { id: "v7", title: "Engineering Awareness and Long Term Asset Protection", video: AWS + "V7+-+SPM+Engineering+Awareness+and+Long+Term+Asset+Protection.mp4", thumbnail: AWS + "V7+-+THUMBNAIL+-+Engineering+Awareness+and+Asset+Protection.png" },
];

const stats = [["82","Associations Managed"],["$500M+","Assets Overseen"],["20,000+","Lives Impacted"],["$25M+","Restoration Oversight"],["36+","Years of Experience"],["24/7","Systems-Driven Response"]];

const comparison = [
  {heading:"TRADITIONAL APPROACH",title:"Disconnected Management",highlight:false,items:["Reactive problem solving","Fragmented communications","Limited financial visibility","Manual follow-up","Knowledge lost through turnover","Disconnected project oversight"]},
  {heading:"THE SPM APPROACH",title:"Connected Stewardship",highlight:true,items:["Proactive oversight","Organized communications","Accessible financial intelligence","Documented responsibilities","Institutional continuity","Coordinated project oversight"]},
];

const environments = [
  ["users","Board Operating Environment","Governance, oversight and informed decisions."],
  ["message","Homeowner Operating Environment","Accessible information, assistance and communication."],
  ["clipboard","Management Operating Environment","Organized responsibilities and documented follow-through."],
  ["chart","BOSai Accounting℠","Financial information and responsible stewardship."],
];

const solutions = [
  ["message","Communication","Ava AI and organized communications supported by real management professionals.","/services#video-v5","Explore Services"],
  ["users","Board Education","The Stoutt Board Alignment Framework™ supports informed governance.","/alignment","Explore Alignment"],
  ["chart","Financial Intelligence","Accessible financial information to support responsible decisions.","/services#video-v6","Explore Services"],
  ["wallet","Enhanced Collections","Structured collections support at no additional management charge to the association.","/collections","Explore Collections"],
  ["wrench","Maintenance & Restoration","Experienced coordination, organized responsibilities and documented progress.","/services#video-v7","Explore Services"],
  ["shield","Proactive Management","Professional oversight designed to identify priorities before problems escalate.","/why-switch","Explore Why Switch"],
];

const properties = [
  ["/bocawest.jpeg","Luxury Residential Communities"],
  ["/environtowers2.jpeg","High-Rise Condominiums"],
  ["/hoapic2.jpg","HOA Communities"],
  ["/condo.jpeg","South Florida Condominiums"],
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


const textLink = "inline-flex items-center text-sm font-semibold text-[#f5cc42] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-300";

function HeroGraphic() {
  return <div className="mx-auto mt-10 max-w-3xl">
    <div className="grid grid-cols-3 gap-2 sm:gap-5">
      {[["shield","Experience"],["network","Intelligence"],["users","Personal Service"]].map(([icon,title])=><div key={title} className="flex min-w-0 flex-col items-center text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full border border-[#bfa04c] bg-[#151824] text-[#f5cc42] sm:h-28 sm:w-28"><Icon name={icon} className="h-9 w-9 sm:h-12 sm:w-12"/></span>
        <p className="mt-3 text-sm font-semibold leading-6 sm:text-lg">{title}</p>
      </div>)}
    </div>
    <svg aria-hidden="true" viewBox="0 0 600 80" preserveAspectRatio="none" className="h-14 w-full sm:h-20"><path d="M100 0V35H500V0M300 0V80" stroke="#bfa04c" strokeWidth="1.8" vectorEffect="non-scaling-stroke" fill="none"/></svg>
    <div className={goldPanel+" mx-auto max-w-lg p-5 sm:p-7"}><p className="text-xl font-bold text-[#f5cc42] sm:text-2xl">Stoutt Property Management℠</p><p className="mt-2 text-sm sm:text-base">Powered by BOSai Software℠</p></div>
  </div>;
}

function ConnectedGraphic() {
  const nodes=[{x:300,y:43,a:"Board",b:"Governance"},{x:105,y:165,a:"Homeowners",b:"Personal Service"},{x:495,y:165,a:"Management",b:"Operations"},{x:300,y:287,a:"Financial Teams",b:"Financial Oversight"}];
  return <svg viewBox="0 0 600 332" role="img" aria-label="BOSai Intelligence connects governance, homeowner service, management operations and financial oversight." className="mx-auto h-auto w-full max-w-3xl">
    {nodes.map(n=><path key={n.a} d={`M300 165 L${n.x} ${n.y}`} stroke="#bfa04c" strokeWidth="2" strokeDasharray="5 4" fill="none"/>)}
    <circle cx="300" cy="165" r="82" fill="#f5cc42"/>
    <text x="300" y="157" fontSize="34" fontWeight="700" fill="#080b17" textAnchor="middle">BOSai</text>
    <text x="300" y="185" fontSize="20" fontWeight="600" fill="#080b17" textAnchor="middle">Intelligence℠</text>
    {nodes.map(n=><g key={n.a}><rect x={n.x-96} y={n.y-36} width="192" height="72" rx="12" fill="#151824" stroke="#bfa04c"/><text x={n.x} y={n.y-3} fill="#fff" fontSize="19" fontWeight="600" textAnchor="middle">{n.a}</text><text x={n.x} y={n.y+20} fill="#f5cc42" fontSize="15" textAnchor="middle">{n.b}</text></g>)}
  </svg>;
}

function VideoGallery() {
  const [playing,setPlaying] = useState(null);
  const [failed,setFailed] = useState(null);
  const start = id=>{setFailed(null);setPlaying(id);};
  return <div className="mt-10 grid gap-6 lg:grid-cols-3">
    {videos.map(item=><article key={item.id} id={"home-video-"+item.id} className={panel+" flex flex-col overflow-hidden "+(item.id==="v7"?"lg:col-start-2":"")}>
      {playing===item.id?<div className="aspect-video bg-black"><video key={item.id} src={item.video} poster={item.thumbnail} controls autoPlay playsInline preload="metadata" aria-label={item.title} className="h-full w-full" onError={()=>setFailed(item.id)}/></div>:
      <button type="button" aria-label={"Watch "+item.title} onClick={()=>start(item.id)} className="group relative block aspect-video w-full overflow-hidden bg-[#1c2130] focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300">
        <img src={item.thumbnail} alt={item.title} loading="lazy" decoding="async" className="h-full w-full object-contain"/>
        <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-black/10 transition group-hover:bg-black/25"><span className="grid h-14 w-14 place-items-center rounded-full bg-[#f5cc42] text-slate-950 shadow-lg transition group-hover:scale-110"><svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-7 w-7"><path d="M6 3 21 12 6 21z"/></svg></span></span>
      </button>}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#eac34b]">{item.id}</p>
        <h3 className="mt-3 text-xl font-semibold leading-tight">{item.title}</h3>
        
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
          {playing===item.id?<button type="button" onClick={()=>{setPlaying(null);setFailed(null);}} className={secondary}>Close video</button>:<button type="button" onClick={()=>start(item.id)} className="text-sm font-semibold text-[#f5cc42] hover:underline">▶ Watch presentation</button>}
          {failed===item.id && <a className="text-sm text-[#f5cc42] underline" href={item.video} target="_blank" rel="noreferrer">Open video directly</a>}
        </div>
      </div>
    </article>)}
  </div>;
}

export default function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [boardMenuOpen, setBoardMenuOpen] = useState(false);

  const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Alignment", href: "/alignment" },
  { label: "Why Switch", href: "/why-switch" },
  { label: "BOSai Library", href: "/bosai-legacy-library" },
  { label: "About Us", href: "/about-us" },
  { label: "Founder", href: "https://glennstoutt.com", external: true },
  { label: "Collections", href: "/collections" },
  { label: "Coverage", href: "/coverage" },
];
  const boardEducationLinks = [
  { href: "/board-education", label: "Education & Compliance" },
  { href: "/board-workshops", label: "Board Workshops" },
  { href: "/compliance-alerts", label: "Compliance Alerts" },

  {
    href: "/florida-board-education-requirements",
    label: "Florida Education Requirements"
  },

  {
    href: "/florida-condo-law-updates-2024-2025",
    label: "Florida Condo Law Updates 2024–2025"
  },

  {
    href: "/board-fiduciary-duties",
    label: "Board Fiduciary Duties"
  },

  {
    href: "/reserve-studies-sirs-guide",
    label: "Reserve Studies & SIRS Guide"
  },

  {
    href: "/milestone-inspection-guide",
    label: "Milestone Inspection Guide"
  },

  {
    href: "/vendor-selection-procurement-guide",
    label: "Vendor Selection & Procurement Guide"
  },

  {
    href: "/official-records-guide",
    label: "Official Records Guide"
  },
];



  return (
    <div className="min-h-screen bg-[#080b17] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
  <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 sm:px-6 lg:px-8">
    <a href="/" className="flex shrink-0 items-center">
      <img
        src="/logo.png"
        alt="Stoutt Property Management"
        className="h-auto w-24 object-contain sm:h-28 sm:w-auto lg:h-36"
      />
    </a>

    <a href="/request-demo" className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-yellow-400/30 bg-gradient-to-r from-yellow-300 to-amber-400 px-3 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_0_20px_rgba(234,179,8,0.20)] transition hover:-translate-y-0.5 sm:px-5 sm:text-sm">Schedule a Demo</a>
    <nav className="order-last hidden w-full flex-wrap items-center justify-center gap-2 xl:flex">
      {navLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target={link.external ? "_blank" : "_self"}
          rel={link.external ? "noopener noreferrer" : undefined}
          className="whitespace-nowrap rounded-full border border-transparent px-4 py-2 text-sm font-medium text-white/80 transition-all duration-300 hover:border-white/10 hover:bg-white/5 hover:text-white"
        >
          {link.label}
        </a>
      ))}

      <div className="relative">
  <button
    type="button"
    onClick={() => setBoardMenuOpen((prev) => !prev)}
    className="whitespace-nowrap rounded-full border border-transparent px-4 py-2 text-sm font-medium text-white/80 transition-all duration-300 hover:border-white/10 hover:bg-white/5 hover:text-white"
    aria-expanded={boardMenuOpen}
  >
    Board Resources ▾
  </button>

  {boardMenuOpen && (
    <div className="absolute left-0 top-full z-50 mt-3 w-64 rounded-3xl border border-yellow-400/20 bg-slate-950/95 p-3 shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">
      {boardEducationLinks.map((item) => (
        <a
          key={item.label}
          href={item.href}
          onClick={() => setBoardMenuOpen(false)}
          className="block rounded-2xl px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          {item.label}
        </a>
      ))}
    </div>
  )}
</div>

            <a
        href="/admin-login"
        className="ml-2 whitespace-nowrap rounded-full border border-amber-400/40 bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:scale-[1.02]"
      >
        Homeowner Access
      </a>

      <a
  href="/admin-login"
  className="ml-2 whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white/85 transition hover:border-yellow-400/40 hover:bg-white/10 hover:text-yellow-200"
>
  Admin Access
</a>

      <a
        href="tel:+17546004755"
        className="ml-2 whitespace-nowrap rounded-full border border-yellow-400/30 bg-yellow-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_30px_rgba(234,179,8,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_35px_rgba(234,179,8,0.28)]"
      >
        Call Now
      </a>
    </nav>

    <button
      type="button"
      aria-label="Toggle menu"
      onClick={() => setMobileOpen(!mobileOpen)}
className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition-all duration-300 hover:border-yellow-400/30 hover:bg-white/10 xl:hidden"    >
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {mobileOpen ? (
          <path d="M6 6l12 12M18 6L6 18" />
        ) : (
          <>
            <path d="M3 6h18" />
            <path d="M3 12h18" />
            <path d="M3 18h18" />
          </>
        )}
      </svg>
    </button>
  </div>

  {mobileOpen && (
    <div className="max-h-[calc(100vh-96px)] overflow-y-auto border-t border-white/10 bg-slate-950/98 backdrop-blur-xl xl:hidden">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 sm:px-6">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.external ? "_blank" : "_self"}
            rel={link.external ? "noopener noreferrer" : undefined}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white/85 transition-all duration-300 hover:border-yellow-400/30 hover:bg-white/10"
            onClick={() => setMobileOpen(false)}
          >
            {link.label}
          </a>
        ))}

                {boardEducationLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white/85 transition-all duration-300 hover:border-yellow-400/30 hover:bg-white/10"
            onClick={() => setMobileOpen(false)}
          >
            {item.label}
          </a>
        ))}

        <a
  href="/admin-login"
  className="rounded-2xl border border-amber-400/40 bg-amber-400 px-4 py-3 text-center text-sm font-semibold text-slate-950"
  onClick={() => setMobileOpen(false)}
>
  Homeowner Access
</a>

<a
  href="/admin-login"
  className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-center text-sm font-semibold text-white/85 transition hover:border-yellow-400/40 hover:bg-white/10 hover:text-yellow-200"
  onClick={() => setMobileOpen(false)}
>
  Admin Access
</a>

<a
  href="/proposal"
  className="rounded-2xl border border-yellow-400/30 bg-gradient-to-r from-yellow-300 to-amber-400 px-4 py-3 text-center text-sm font-semibold text-slate-950 shadow-[0_0_20px_rgba(234,179,8,0.18)]"
  onClick={() => setMobileOpen(false)}
>
  Request a Proposal
</a>
      </div>
    </div>
  )}
</header>
      <main>
        {/* 1. The first impression */}
        <section id="intro" className={section+" bg-[radial-gradient(ellipse_at_top,rgba(234,179,8,0.13),transparent_70%)]"}>
          <div className={wrap+" text-center"}>
            <p className={label}>EXPERIENCED LEADERSHIP. INTELLIGENT TECHNOLOGY. PERSONAL SERVICE.</p>
            <h1 className="mx-auto mt-6 max-w-6xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">We Didn&apos;t Build Software to Start a Technology Company.<span className="mt-3 block text-[#f5cc42]">We Built It to Become a Better Management Company.</span></h1>
            <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-slate-300">Decades of real-world community association management experience. Proprietary intelligent technology. A management company built around the people, properties and communities entrusted to its care.</p>
            <HeroGraphic/>
            <Solution className="mx-auto mt-8 max-w-4xl border-t border-white/10 pt-8"><p className="text-xl font-semibold leading-relaxed sm:text-2xl">Exceptional Management Begins With a Better Operating Environment.</p></Solution>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row"><a href="/request-demo" className={btn}>Schedule Your Personal Demo</a><a href="/proposal" className={secondary}>Request a Proposal</a></div>
          </div>
        </section>

        {/* 2. Historical experience */}
        <section id="experience" className={section}>
          <div className={wrap}>
            <p className={label}>BUILT FROM REAL EXPERIENCE</p>
            <h2 className={h+" mt-4"}>Technology Can Be Developed. Experience Must Be Earned.</h2>
            <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3">{stats.map(([value,title])=><article key={title} className={goldPanel+" p-5 text-center sm:p-8"}><p className="text-3xl font-bold text-[#f5cc42] sm:text-4xl">{value}</p><p className="mt-2 text-sm leading-6 text-slate-200 sm:text-base">{title}</p></article>)}</div>
            <p className={center+" mt-8 "+body}>BOSai Software℠ was not created from theory. It was developed from the responsibilities, challenges and lessons of real community association management.</p>
          </div>
        </section>

        {/* 3. Competitive difference */}
        <section id="competitive-difference" className={section+" bg-[#0e121e]"}>
          <div className={wrap}>
            <p className={label}>THE INDUSTRY HAS CHANGED</p>
            <h2 className={h+" mt-4"}>Your Management Company Should Have Changed With It.</h2>
            <p className={center+" mt-6 "+body}>Today&apos;s association responsibilities require more than traditional administrative management.</p>
            <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">
              {comparison.map(({heading,title,items,highlight})=><article key={title} className={(highlight?goldPanel:panel)+" p-6 sm:p-8"}><p className={"text-xs font-semibold tracking-widest "+(highlight?"text-[#f5cc42]":"text-slate-400")}>{heading}</p><h3 className="mt-3 text-2xl font-semibold">{title}</h3><ul className="mt-6 space-y-4">{items.map(item=><li key={item} className="flex items-center gap-3 border-b border-white/10 pb-4 last:border-0 last:pb-0"><span aria-hidden="true" className={"grid h-7 w-7 shrink-0 place-items-center rounded-full border "+(highlight?"border-[#bfa04c] text-[#f5cc42]":"border-slate-600 text-slate-400")}>{highlight?"✓":"−"}</span><span className={highlight?"text-white":"text-slate-300"}>{item}</span></li>)}</ul></article>)}
            </div>
            <Solution className="mx-auto mt-9 max-w-4xl text-center"><p className="text-xl font-semibold leading-relaxed sm:text-2xl">Don&apos;t Simply Change Management Companies. Change Your Management Experience.</p></Solution>
            <div className="mt-6 text-center"><a href="/why-switch" className={textLink}>Explore Why Switch →</a></div>
          </div>
        </section>

        {/* 4. BOSai operating environment */}
        <section id="bosai-advantage" className={section}>
          <div className={wrap}>
            <p className={label}>ONE CONNECTED OPERATING ENVIRONMENT</p>
            <h2 className={h+" mt-4"}>Imagine Your Entire Community Working Together.</h2>
            <div className="mt-8"><ConnectedGraphic/></div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{environments.map(([icon,title,description])=><article key={title} className={panel+" p-6"}><Icon name={icon} className="h-10 w-10 text-[#f5cc42]"/><h3 className="mt-4 text-xl font-semibold">{title}</h3><p className={"mt-3 "+body}>{description}</p></article>)}</div>
            <Solution className="mx-auto mt-9 max-w-4xl text-center"><p className="text-xl font-semibold leading-relaxed sm:text-2xl">Different Responsibilities. Dedicated Environments. One Connected Community.</p></Solution>
            <div className="mt-6 text-center"><a href="/services" className={textLink}>Explore Our Management Services →</a></div>
          </div>
        </section>

        {/* 5. Solutions that matter */}
        <section id="solutions" className={section+" bg-[#0e121e]"}>
          <div className={wrap}>
            <h2 className={h}>Real Community Challenges. Real Management Solutions.</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{solutions.map(([icon,title,description,href,link])=><article key={title} className={panel+" flex flex-col p-6 sm:p-8 transition hover:border-[#bfa04c]"}><Icon name={icon} className="h-10 w-10 text-[#f5cc42]"/><h3 className="mt-4 text-2xl font-semibold">{title}</h3><p className={"mt-3 "+body}>{description}</p><div className="mt-auto pt-6"><a href={href} className={textLink}>{link} →</a></div></article>)}</div>
            <p className="mt-9 text-center text-xl font-semibold leading-relaxed sm:text-2xl">We Don&apos;t Just Describe Our Services.<span className="mt-2 block text-[#f5cc42]">We Demonstrate Our Solutions.</span></p>
          </div>
        </section>

        {/* 6. Video experience */}
        <section id="video-experience" className={section}>
          <div className={wrap}>
            <p className={label}>SEE THE DIFFERENCE FOR YOURSELF</p>
            <h2 className={h+" mt-4"}>Don&apos;t Take Our Word for It. Experience It.</h2>
            <p className={center+" mt-6 "+body}>Discover how experienced leadership and intelligent technology work together to support your community.</p>
            <VideoGallery/>
            <p className="mt-10 text-center text-xl font-semibold text-[#f5cc42] sm:text-2xl">Real Technology. Real Management. A Real Difference.</p>
          </div>
        </section>

        {/* 7. Founder and history */}
        <section id="founder-story" className={section+" bg-[#0e121e]"}>
          <div className={wrap}>
            <p className={label}>LEADERSHIP THAT SHOWS UP</p>
            <h2 className={h+" mt-4"}>Before There Was BOSai, There Were Decades of Responsibility.</h2>
            <div className="mt-10 grid items-center gap-8 lg:grid-cols-2">
              <div className={goldPanel+" overflow-hidden"}><img src="/cessna414.jpeg" alt="Founder flying to meetings" loading="lazy" decoding="async" className="max-h-[480px] w-full object-contain"/></div>
              <div className="space-y-5">
                <p className={body}>Following Hurricane Andrew, Glenn Stoutt assembled multidisciplinary professional teams to oversee more than $25 million in community restoration and remediation projects.</p>
                <p className={body}>Decades later, following the Surfside condominium collapse, the changing responsibilities of Florida community associations reinforced the need for a more intelligent, organized and proactive management environment.</p>
                <h3 className="text-2xl font-semibold leading-relaxed text-[#f5cc42] sm:text-3xl">Experience Taught Me That Protecting Communities Requires Better Tools.</h3>
                <p className={body}>That experience became the foundation of BOSai Software℠.</p>
                <div className="flex flex-wrap gap-4 pt-2"><a href="https://glennstoutt.com" target="_blank" rel="noopener noreferrer" className={btn}>Meet the Founder →</a><a href="https://www.glennstoutt.com/story.html" target="_blank" rel="noopener noreferrer" className={secondary}>Read Glenn&apos;s Story</a></div>
                <a href="https://bosaisoftware.com" target="_blank" rel="noopener noreferrer" className={textLink}>Discover BOSai Software℠ →</a>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Legacy Library */}
        <section id="legacy-library" className={section}>
          <div className={wrap}>
            <p className={label}>THE BOSai℠ LEGACY LIBRARY</p>
            <h2 className={h+" mt-4"}>Five Volumes. One Philosophy.<span className="mt-2 block text-[#f5cc42]">Leadership Before Technology.</span></h2>
            <div className="mx-auto mt-10 grid max-w-6xl items-center gap-8 lg:grid-cols-2">
              <div className={goldPanel+" overflow-hidden p-3 sm:p-5"}><img src="/5-vol-library.png" alt="The BOSai Legacy Library Five Volume Set" loading="lazy" decoding="async" className="w-full rounded-xl object-contain"/></div>
              <div className="space-y-5 text-center lg:text-left">
                <p className={body}>The leadership principles, operational frameworks, financial intelligence, enterprise management models and legacy philosophy behind the BOSai ecosystem.</p>
                <h3 className="text-2xl font-semibold leading-relaxed">Our Technology Has a Foundation. Our Management Has a Philosophy.</h3>
                <a href="/bosai-legacy-library" className={btn}>Explore the Legacy Library →</a>
              </div>
            </div>
          </div>
        </section>

        {/* 9. Selected properties */}
        <section id="community-experience" className={section+" bg-[#0e121e]"}>
          <div className={wrap}>
            <p className={label}>THE COMMUNITIES BEHIND THE EXPERIENCE</p>
            <h2 className={h+" mt-4"}>Real Properties. Real Responsibilities. Real Experience.</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">{properties.map(([image,title])=><article key={title} className={panel+" group overflow-hidden"}><div className="overflow-hidden"><img src={image} alt={title} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"/></div><h3 className="p-5 text-lg font-semibold">{title}</h3></article>)}</div>
            <p className={center+" mt-8 "+body}>The real-world community environments that shaped the experience, operating discipline and professional standards behind Stoutt Property Management℠.</p>
            <div className="mt-6 text-center"><a href="/coverage" className={textLink}>Explore Our Coverage →</a></div>
          </div>
        </section>

        {/* 10. Closing invitation */}
        <section id="next-step" className={section+" bg-[radial-gradient(ellipse_at_bottom,rgba(234,179,8,0.13),transparent_70%)]"}>
          <div className={wrap+" text-center"}>
            <p className={label}>YOUR COMMUNITY DESERVES MORE</p>
            <h2 className={h+" mx-auto mt-4 max-w-5xl"}>What If Your Management Company Was Everything You Always Wanted It to Be?</h2>
            <p className={center+" mt-6 "+body}>Experienced. Accessible. Proactive. Accountable. Supported by intelligent technology designed around the real responsibilities of protecting your community.</p>
            <Solution className={goldPanel+" mx-auto mt-10 max-w-4xl p-7 sm:p-10"}><div className="space-y-3 text-2xl font-semibold leading-relaxed sm:text-3xl"><p>Stop Managing Your Management Company.</p><p>Start Leading Your Community.</p><p className="text-[#f5cc42]">We&apos;ll Take Care of the Management.</p></div></Solution>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row"><a href="/request-demo" className={btn}>Schedule Your Personal Demonstration</a><a href="/proposal" className={secondary}>Request a Proposal</a></div>
            <div className="mx-auto mt-10 max-w-3xl border-t border-white/10 pt-8"><p className="text-xl font-semibold">Stoutt Property Management℠</p><p className="mt-2 font-medium text-[#f5cc42]">Powered by BOSai Software℠</p><p className="mt-4 text-sm text-slate-300">Experience. Intelligence. Integrity. Leadership.</p></div>
          </div>
        </section>
      </main>
    </div>
  );
}
