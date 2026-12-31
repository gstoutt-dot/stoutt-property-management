import { useState } from "react";
import SiteHeader from "./SiteHeader";
import StickyMobileCTA from "./StickyMobileCTA";

const AWS = "https://stoutt-property-management.s3.us-east-1.amazonaws.com/";
const videos = [
  {id:"v3",title:"Proactive Community Management",description:"Organized management responsibilities, priorities and accountability.",video:AWS+"V3+-+SPM+Proactive+Community+Management.mp4",thumbnail:AWS+"SPM_V3_Thumbnail.jpg"},
  {id:"v5",title:"The Homeowner Experience",description:"Intelligent homeowner assistance and responsive personal service.",video:AWS+"V5+-+SPM+The+Homeowner+Experience.mp4",thumbnail:AWS+"V5+-+The+Homeowner+Experience.png"},
  {id:"v6",title:"Financial Intelligence and Responsible Stewardship",description:"Greater financial visibility and informed board oversight.",video:AWS+"V6+-+SPM+Financial+Intelligence+and+Responsible+Stewardship.mp4",thumbnail:AWS+"V6+-+Financial+Intelligence+and+Responsible+Stewardship.png"},
];
const stats = [["82","Associations Managed"],["$500M+","Assets Overseen"],["20,000+","Lives Impacted"],["$25M+","Restoration Oversight"]];
const communityTypes = [
  ["building","Condominium Associations",["Engineering and structural awareness","Reserve planning support","Maintenance and restoration oversight","Financial transparency","Long-term asset protection"]],
  ["houses","Homeowners Associations",["Community and amenity maintenance","Documented architectural approvals","Community standards","Homeowner communication","Board governance support"]],
];
const environments = [
  ["users","Board Operating Environment","Accessible association information, governance support and informed decision-making."],
  ["message","Homeowner Operating Environment","Ava AI and intelligent homeowner assistance with access to personal management service."],
  ["clipboard","Management Operating Environment","Organized operations, responsibilities and documented follow-through."],
  ["chart","BOSai Accounting℠","Accessible financial information and responsible financial oversight."],
];
const problems = [
  ["Unanswered Communications","Ava AI, organized communications and access to professional management."],
  ["Repeated Maintenance Follow-Ups","Organized work orders, vendor coordination and documented progress through resolution."],
  ["Limited Financial Visibility","BOSai Accounting℠ and accessible financial intelligence supporting informed decisions."],
  ["Inconsistent Collections","Structured collections coordination and statutory deadline controls at no additional charge to the association, subject to the management agreement and applicable law."],
  ["Board Decisions Without Results","Documented responsibilities, management accountability and organized follow-through."],
  ["Loss of Association Knowledge","Preservation of association records, historical information and operational continuity."],
];
const perspectives = [
  ["users","You're a Board Member","You want to review your association's financial condition, find a document or check the progress of a board decision.","Your dedicated Board Operating Environment organizes association information for easier access and more informed governance."],
  ["houses","You're a Homeowner","You have a question about your association, need to report a maintenance issue or want to connect with management.","Ava AI and your Homeowner Operating Environment help you access information and obtain assistance, with personal management service available when needed."],
  ["clipboard","You're the Property Manager","You need to coordinate vendors, follow up on maintenance, review outstanding responsibilities and respond to the board.","The BOSai Intelligence Center helps organize priorities and management activities so you can spend more time personally serving the community."],
  ["chart","You're the Board Treasurer","You want a clearer understanding of your association's finances without having to navigate complicated accounting systems.","BOSai Accounting℠ organizes financial information and reporting within a dedicated environment that supports informed financial oversight."],
];
const icons = {
  houses: "M2 11l6-5 6 5v10H3V11 M6 21v-6h4v6 M12 8l4-4 6 5v12h-8 M17 21v-6h3v6 M2 21h20",
  check: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M7 12l3 3 7-7",
  minus: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M7 12h10",
  pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
  building: "M3 21h18 M6 21V3h12v18 M9 7h1 M14 7h1 M9 11h1 M14 11h1 M9 15h1 M14 15h1 M10 21v-3h4v3",
  storm: "M7 16H6a4 4 0 0 1-1-8 6 6 0 0 1 11-2 5 5 0 0 1 2 10h-2 M13 12l-4 6h4l-2 4",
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

function ConnectedGraphic() {
  const nodes=[{x:300,y:43,a:"Board Members"},{x:105,y:165,a:"Homeowners"},{x:495,y:165,a:"Management"},{x:300,y:287,a:"Financial Teams"}];
  return <svg viewBox="0 0 600 332" role="img" aria-label="BOSai Intelligence connects governance, homeowner service, management operations and financial oversight." className="mx-auto h-auto w-full max-w-3xl">
    {nodes.map(n=><path key={n.a} d={`M300 165 L${n.x} ${n.y}`} stroke="#bfa04c" strokeWidth="2" fill="none"/>)}
    <circle cx="300" cy="165" r="82" fill="#f5cc42"/>
    <text x="300" y="157" fontSize="34" fontWeight="700" fill="#080b17" textAnchor="middle">BOSai</text>
    <text x="300" y="185" fontSize="20" fontWeight="600" fill="#080b17" textAnchor="middle">Intelligence℠</text>
    {nodes.map(n=><g key={n.a}><rect x={n.x-96} y={n.y-36} width="192" height="72" rx="12" fill="#151824" stroke="#bfa04c"/><text x={n.x} y={n.y+6} fill="#fff" fontSize="19" fontWeight="600" textAnchor="middle">{n.a}</text></g>)}
  </svg>;
}

function VideoGallery() {
  const [playing,setPlaying] = useState(null);
  const [failed,setFailed] = useState(null);
  const start = id=>{setFailed(null);setPlaying(id);};
  return <div className="mt-10 grid gap-6 lg:grid-cols-3">
    {videos.map(item=><article key={item.id} id={"city-video-"+item.id} className={panel+" flex flex-col overflow-hidden"}>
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

export default function CityManagementPage({ city, county, countyHref, heading, accent, intro, communityIntro }) {
  return <div className="min-h-screen bg-[#080b17] pb-24 text-white lg:pb-0">
    <SiteHeader/>
    <main>
      {/* 1. City introduction */}
      <section className={section+" bg-[radial-gradient(ellipse_at_top,rgba(234,179,8,0.13),transparent_70%)]"}>
        <div className={wrap+" text-center"}>
          <p className={label}>{city.toUpperCase()}, FLORIDA · {county.toUpperCase()}</p>
          <h1 className="mx-auto mt-6 max-w-6xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{heading}<span className="mt-3 block text-[#f5cc42]">{accent}</span></h1>
          <p className="mt-6 text-lg font-semibold">{city} HOA &amp; Condominium Management</p>
          <p className="mx-auto mt-4 max-w-4xl text-lg leading-8 text-slate-300">{intro}</p>
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-3 sm:gap-6">{[["shield","Professional Oversight"],["network","BOSai Intelligence℠"],["users","Personal Service"]].map(([icon,title])=><div key={title} className="flex min-w-0 flex-col items-center"><span className="grid h-20 w-20 place-items-center rounded-full border border-[#bfa04c] bg-[#151824] text-[#f5cc42] sm:h-28 sm:w-28"><Icon name={icon} className="h-9 w-9 sm:h-12 sm:w-12"/></span><p className="mt-4 break-words text-sm font-semibold leading-6 sm:text-lg">{title}</p></div>)}</div>
          <Solution className={goldPanel+" mx-auto mt-10 max-w-4xl p-6 text-center sm:p-8"}><p className="text-xl font-semibold leading-relaxed sm:text-2xl">The Personal Service You Expect. The Intelligent Technology You Never Knew Was Possible.</p></Solution>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row"><a href="/request-demo" className={btn}>Schedule Your Personal Demonstration</a><a href="/proposal" className={secondary}>Request a Proposal</a></div>
        </div>
      </section>

      {/* 2. Experience */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>EXPERIENCE BEHIND THE INTELLIGENCE</p>
          <h2 className={h+" mt-4"}>Real Experience. Real Responsibility.</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">{stats.map(([value,title])=><article key={title} className={goldPanel+" p-5 text-center sm:p-7"}><p className="text-3xl font-bold text-[#f5cc42] sm:text-4xl">{value}</p><p className="mt-2 text-sm leading-6 text-slate-200 sm:text-base">{title}</p></article>)}</div>
          <p className={center+" mt-8 "+body}>BOSai Software℠ was developed around real-world association management experience, financial responsibilities, complex restoration projects and the daily challenges facing community association boards.</p>
        </div>
      </section>

      {/* 3. Different community responsibilities */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>UNDERSTANDING {city.toUpperCase()} COMMUNITIES</p>
          <h2 className={h+" mt-4"}>Your Community Is More Than a Collection of Homes.<span className="mt-3 block text-[#f5cc42]">It&apos;s a Place Where People Have Chosen to Build Their Lives.</span></h2>
          <p className={center+" mt-6 "+body}>{communityIntro}</p>
          <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">{communityTypes.map(([icon,title,items])=><article key={title} className={panel+" p-6 sm:p-8"}><Icon name={icon} className="h-12 w-12 text-[#f5cc42]"/><h3 className="mt-5 text-2xl font-semibold">{title}</h3><ul className="mt-6 space-y-4">{items.map(item=><li key={item} className="flex items-start gap-3 text-slate-200"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-[#f5cc42]"/><span>{item}</span></li>)}</ul></article>)}</div>
          <Solution className={goldPanel+" mx-auto mt-9 max-w-5xl p-6 text-center sm:p-8"}><p className="text-xl font-semibold leading-relaxed sm:text-2xl">Management Designed Around Your Community. Your Priorities. Your Expectations.</p></Solution>
        </div>
      </section>

      {/* 4. Problems and solutions */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>WHY {city.toUpperCase()} BOARDS CONSIDER A CHANGE</p>
          <h2 className={h+" mt-4"}>Are These the Challenges Your Board Experiences?</h2>
          <p className={center+" mt-6 "+body}>Many associations experience the same recurring management problems. What matters is whether your management company has developed the systems to address them.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{problems.map(([problem,answer])=><article key={problem} className={panel+" flex flex-col overflow-hidden"}><div className="flex items-center gap-3 p-5 sm:p-6"><Icon name="minus" className="h-6 w-6 shrink-0 text-slate-400"/><h3 className="text-lg font-semibold text-slate-200">{problem}</h3></div><div className="flex flex-1 items-start gap-3 border-t border-white/10 bg-[#11151f] p-5 sm:p-6"><Icon name="check" className="h-6 w-6 shrink-0 text-[#f5cc42]"/><div><p className="text-xs font-semibold tracking-wide text-[#f5cc42]">THE SPM SOLUTION</p><p className="mt-3 leading-7 text-slate-100">{answer}</p></div></div></article>)}</div>
          <p className="mx-auto mt-10 max-w-4xl text-center text-xl font-semibold leading-relaxed text-[#f5cc42] sm:text-2xl">Don&apos;t Change Management Companies Only to Experience the Same Problems.</p>
          <div className="mt-6 text-center"><a href="/why-switch" className={textLink}>Discover Why Boards Switch →</a></div>
        </div>
      </section>

      {/* 5. BOSai Advantage */}
      <section className={section+" bg-[#0e121e]"}>
        <div className={wrap}>
          <p className={label}>THE BOSai ADVANTAGE</p>
          <h2 className={h+" mt-4"}>Your Entire Community. One Intelligent Operating Environment.</h2>
          <div className="mt-8"><ConnectedGraphic/></div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{environments.map(([icon,title,text])=><article key={title} className={panel+" p-6"}><Icon name={icon} className="h-10 w-10 text-[#f5cc42]"/><h3 className="mt-4 text-xl font-semibold text-[#f5cc42]">{title}</h3><p className={"mt-3 "+body}>{text}</p></article>)}</div>
          <Solution className="mx-auto mt-9 max-w-5xl text-center"><p className="text-xl font-semibold leading-relaxed sm:text-2xl">Technology That Gives Management More Time to Personally Manage Your Community.</p></Solution>
        </div>
      </section>

      {/* 6. The intelligent community experience */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>THE INTELLIGENT COMMUNITY EXPERIENCE</p>
          <h2 className={h+" mt-4"}>Imagine a Day in Your Community With SPM.</h2>
          <p className={center+" mt-6 "+body}>Less searching. Less waiting. Less uncertainty. More time for the responsibilities that matter.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {perspectives.map(([icon,title,description,answer])=><article key={title} className={panel+" flex flex-col p-6 sm:p-8"}><div className="flex items-center gap-4"><Icon name={icon} className="h-10 w-10 shrink-0 text-[#f5cc42]"/><h3 className="text-xl font-semibold sm:text-2xl">{title}</h3></div><p className={"mt-4 "+body}>{description}</p><div className="mt-5 flex-1 border-t border-white/10 pt-5"><p className="text-xs font-semibold tracking-wide text-[#f5cc42]">YOUR SPM EXPERIENCE</p><p className="mt-3 leading-7 text-slate-100">{answer}</p></div></article>)}
          </div>
          <div className={goldPanel+" mx-auto mt-9 max-w-5xl p-6 text-center sm:p-8"}><h3 className="text-xl font-semibold text-[#f5cc42] sm:text-2xl">Four Perspectives. One Connected Community.</h3><p className={"mt-4 "+body}>Intelligent technology supporting professional management and personal relationships — not replacing them.</p></div>
        </div>
      </section>

      {/* 7. Video experience */}
      <section id="city-videos" className={section+" bg-[#0e121e]"}>
        <div className={wrap}>
          <p className={label}>THE SPM / BOSai VIDEO EXPERIENCE</p>
          <h2 className={h+" mt-4"}>Experience What Better Management Looks Like.</h2>
          <p className={center+" mt-6 "+body}>Discover the intelligent systems and management philosophy behind a more connected community experience.</p>
          <VideoGallery/>
          <div className="mt-8 text-center"><a href="/services" className={textLink}>Explore All Seven SPM Video Presentations →</a></div>
        </div>
      </section>

      {/* 8. Closing invitation */}
      <section className={section+" bg-[radial-gradient(ellipse_at_bottom,rgba(234,179,8,0.12),transparent_70%)]"}>
        <div className={wrap}>
          <div className={goldPanel+" p-6 text-center sm:p-10 lg:p-14"}>
            <p className={label}>YOUR {city.toUpperCase()} COMMUNITY. OUR COMMITMENT.</p>
            <h2 className={h+" mt-4"}>Imagine Your Community Operating at an Entirely Different Level.</h2>
            <p className={center+" mt-6 "+body}>Let us personally demonstrate how our management experience, professional service and BOSai Software℠ could work together to support your association.</p>
            <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-4 lg:grid-cols-4">{["Board Education","Personal Service","Proactive Oversight","Intelligent Technology"].map(item=><article key={item} className="p-3 text-center"><Icon name="check" className="mx-auto h-9 w-9 text-[#f5cc42]"/><p className="mt-3 font-semibold">{item}</p></article>)}</div>
            <p className="mt-8 text-xl font-semibold text-[#f5cc42] sm:text-2xl">The SPM Difference Is the SPM Solution.</p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row"><a href="/request-demo" className={btn}>Schedule Your Personal Demonstration</a><a href="/proposal" className={secondary}>Request a Proposal</a></div>
            <div className="mt-6"><a href={countyHref} className={textLink}>← Back to {county}</a></div>
            <div className="mx-auto mt-10 max-w-3xl border-t border-white/10 pt-8"><p className="text-xl font-semibold text-[#f5cc42]">Stoutt Property Management℠</p><p className="mt-2 font-medium">Powered by BOSai Software℠</p></div>
          </div>
        </div>
      </section>
    </main>
    <StickyMobileCTA/>
  </div>;
}
