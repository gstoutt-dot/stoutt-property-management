import { useState } from "react";
import SiteHeader from "../components/SiteHeader";
import StickyMobileCTA from "../components/StickyMobileCTA";

const AWS = "https://stoutt-property-management.s3.us-east-1.amazonaws.com/";
const videos = [
  {id:"v3",title:"Proactive Community Management",description:"Identifying priorities and organizing management responsibilities.",video:AWS+"V3+-+SPM+Proactive+Community+Management.mp4",thumbnail:AWS+"SPM_V3_Thumbnail.jpg"},
  {id:"v6",title:"Financial Intelligence and Responsible Stewardship",description:"Supporting informed financial oversight and responsible stewardship.",video:AWS+"V6+-+SPM+Financial+Intelligence+and+Responsible+Stewardship.mp4",thumbnail:AWS+"V6+-+Financial+Intelligence+and+Responsible+Stewardship.png"},
  {id:"v7",title:"Engineering Awareness and Long-Term Asset Protection",description:"Protecting communities through awareness and coordinated professional oversight.",video:AWS+"V7+-+SPM+Engineering+Awareness+and+Long+Term+Asset+Protection.mp4",thumbnail:AWS+"V7+-+THUMBNAIL+-+Engineering+Awareness+and+Asset+Protection.png"},
];
const stats = [["82","Associations Managed"],["$500M+","Assets Overseen"],["20,000+","Lives Impacted"],["$25M+","Restoration Oversight"]];
const cities = [
  ["Boca Raton","Intelligent management for distinguished residential communities that value professional service, financial visibility and long-term asset protection.","/boca-raton-hoa-condo-property-management"],
  ["Delray Beach","Proactive management supporting community preservation, organized maintenance, vendor coordination and responsive homeowner service.","/delray-beach-hoa-condo-property-management"],
  ["West Palm Beach","Connected condominium and HOA management combining financial intelligence, operational oversight and professional governance support.","/west-palm-beach-hoa-condo-property-management"],
];
const communityTypes = [
  ["building","Condominium Associations",["Engineering and structural awareness","Reserve planning support","Maintenance and restoration oversight","Financial transparency","Long-term asset protection"]],
  ["houses","Homeowners Associations",["Community and amenity maintenance","Documented architectural approvals","Homeowner communication","Board governance support","Community standards and preservation"]],
];
const environments = [
  ["users","Board Operating Environment","Accessible association information, governance support and informed decision-making."],
  ["message","Homeowner Operating Environment","Ava AI and intelligent homeowner assistance with access to personal service."],
  ["clipboard","Management Operating Environment","Organized responsibilities, operational priorities and documented follow-through."],
  ["chart","BOSai Accounting℠","Financial visibility, organized reporting and responsible financial oversight."],
];
const problems = [
  ["Unanswered Communications","Ava AI, organized communications and direct access to professional management."],
  ["Repeated Maintenance Follow-Ups","Organized work orders, vendor coordination and documented progress."],
  ["Limited Financial Visibility","BOSai Accounting℠ and accessible financial intelligence supporting informed board decisions."],
  ["Inconsistent Collections","Structured collections coordination and statutory deadline controls at no additional charge to the association, subject to the management agreement and applicable law."],
  ["Board Decisions Without Results","Organized responsibilities, professional accountability and documented management execution."],
  ["Loss of Association Knowledge","Preservation of community information, historical records and operational continuity."],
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
    {videos.map(item=><article key={item.id} id={"palm-beach-video-"+item.id} className={panel+" flex flex-col overflow-hidden"}>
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

export default function PalmBeachCountyPropertyManagement() {
  return <div className="min-h-screen bg-[#080b17] pb-24 text-white lg:pb-0">
    <SiteHeader/>
    <main>
      {/* 1. Palm Beach introduction */}
      <section className={section+" bg-[radial-gradient(ellipse_at_top,rgba(234,179,8,0.13),transparent_70%)]"}>
        <div className={wrap+" text-center"}>
          <p className={label}>PALM BEACH COUNTY HOA &amp; CONDOMINIUM MANAGEMENT</p>
          <h1 className="mx-auto mt-6 max-w-6xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Protecting the Community You Call Home.<span className="mt-3 block text-[#f5cc42]">Preserving the Value You&apos;ve Built.</span></h1>
          <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-slate-300">Stoutt Property Management℠ brings together decades of South Florida management experience, personal professional service and proprietary intelligent technology to support the long-term interests of Palm Beach County&apos;s condominium and homeowners associations.</p>
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-3 sm:gap-6">{[["shield","Asset Protection"],["network","BOSai Intelligence℠"],["users","Personal Management"]].map(([icon,title])=><div key={title} className="flex min-w-0 flex-col items-center"><span className="grid h-20 w-20 place-items-center rounded-full border border-[#bfa04c] bg-[#151824] text-[#f5cc42] sm:h-28 sm:w-28"><Icon name={icon} className="h-9 w-9 sm:h-12 sm:w-12"/></span><p className="mt-4 break-words text-sm font-semibold leading-6 sm:text-lg">{title}</p></div>)}</div>
          <Solution className={goldPanel+" mx-auto mt-10 max-w-4xl p-6 text-center sm:p-8"}><p className="text-xl font-semibold leading-relaxed sm:text-2xl">Intelligent Management Today. Responsible Stewardship for Tomorrow.</p></Solution>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row"><a href="#cities" className={btn}>Explore Our Palm Beach Communities</a><a href="/request-demo" className={secondary}>Schedule a Demo</a></div>
        </div>
      </section>

      {/* 2. Experience */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>EXPERIENCE THAT MAKES A DIFFERENCE</p>
          <h2 className={h+" mt-4"}>Real Experience. Real Responsibility.</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">{stats.map(([value,title])=><article key={title} className={goldPanel+" p-5 text-center sm:p-7"}><p className="text-3xl font-bold text-[#f5cc42] sm:text-4xl">{value}</p><p className="mt-2 text-sm leading-6 text-slate-200 sm:text-base">{title}</p></article>)}</div>
          <p className={center+" mt-8 "+body}>Our professional experience managing community assets, coordinating complex restoration projects and overseeing financial responsibilities helped shape the development of BOSai Software℠.</p>
        </div>
      </section>

      {/* 3. City links */}
      <section id="cities" className={section+" scroll-mt-48 bg-[#0e121e]"}>
        <div className={wrap}>
          <p className={label}>OUR PALM BEACH COUNTY MARKETS</p>
          <h2 className={h+" mt-4"}>Three Communities. One Exceptional Management Standard.</h2>
          <p className={center+" mt-6 "+body}>Our growth into Palm Beach County focuses on communities that appreciate personal service, professional accountability and an intelligent approach to community stewardship.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">{cities.map(([title,description,href])=><a key={title} href={href} className={panel+" group flex flex-col p-6 transition hover:-translate-y-1 hover:border-[#bfa04c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-300 sm:p-7"}><Icon name="pin" className="h-8 w-8 text-[#f5cc42]"/><h3 className="mt-4 text-2xl font-semibold group-hover:text-[#f5cc42]">{title}</h3> <p className={"mt-3 "+body}>{description}</p><p className="mt-auto pt-6 text-sm font-semibold text-[#f5cc42]">Explore {title} →</p></a>)}</div>
        </div>
      </section>

      {/* 4. Different community responsibilities */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>UNDERSTANDING PALM BEACH COMMUNITIES</p>
          <h2 className={h+" mt-4"}>Community Management Is More Than Maintaining Property.<span className="mt-3 block text-[#f5cc42]">It&apos;s About Preserving a Way of Life.</span></h2>
          <p className={center+" mt-6 "+body}>Whether managing an established homeowners association or a sophisticated condominium community, the responsibility extends beyond daily operations to the preservation of community assets, homeowner confidence and long-term financial stability.</p>
          <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">{communityTypes.map(([icon,title,items])=><article key={title} className={panel+" p-6 sm:p-8"}><Icon name={icon} className="h-12 w-12 text-[#f5cc42]"/><h3 className="mt-5 text-2xl font-semibold">{title}</h3><ul className="mt-6 space-y-4">{items.map(item=><li key={item} className="flex items-start gap-3 text-slate-200"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-[#f5cc42]"/><span>{item}</span></li>)}</ul></article>)}</div>
          <Solution className={goldPanel+" mx-auto mt-9 max-w-5xl p-6 text-center sm:p-8"}><p className="text-xl font-semibold leading-relaxed sm:text-2xl">Management Designed to Support Your Community Today While Protecting Its Interests for Generations to Come.</p></Solution>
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

      {/* 6. Problems and solutions */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>WHY PALM BEACH BOARDS CONSIDER A CHANGE</p>
          <h2 className={h+" mt-4"}>Management Problems Deserve Management Solutions.</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{problems.map(([problem,answer])=><article key={problem} className={panel+" flex flex-col overflow-hidden"}><div className="flex items-center gap-3 p-5 sm:p-6"><Icon name="minus" className="h-6 w-6 shrink-0 text-slate-400"/><h3 className="text-lg font-semibold text-slate-200">{problem}</h3></div><div className="flex flex-1 items-start gap-3 border-t border-white/10 bg-[#11151f] p-5 sm:p-6"><Icon name="check" className="h-6 w-6 shrink-0 text-[#f5cc42]"/><div><p className="text-xs font-semibold tracking-wide text-[#f5cc42]">THE SPM SOLUTION</p><p className="mt-3 leading-7 text-slate-100">{answer}</p></div></div></article>)}</div>
          <p className="mx-auto mt-10 max-w-4xl text-center text-xl font-semibold leading-relaxed text-[#f5cc42] sm:text-2xl">Don&apos;t Change Management Companies Only to Experience the Same Problems.</p>
          <div className="mt-6 text-center"><a href="/why-switch" className={textLink}>Discover Why Boards Switch →</a></div>
        </div>
      </section>

      {/* 7. Video experience */}
      <section id="palm-beach-videos" className={section+" bg-[#0e121e]"}>
        <div className={wrap}>
          <p className={label}>THE SPM / BOSai VIDEO EXPERIENCE</p>
          <h2 className={h+" mt-4"}>See What Makes Our Management Different.</h2>
          <p className={center+" mt-6 "+body}>Experience the management philosophy, financial intelligence and long-term asset protection principles behind the SPM management model.</p>
          <VideoGallery/>
        </div>
      </section>

      {/* 8. Commitment */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>OUR COMMITMENT TO PALM BEACH COUNTY</p>
          <h2 className={h+" mt-4"}>Protecting Community Assets. Strengthening Community Relationships.</h2>
          <p className={center+" mt-6 "+body}>Our commitment to Palm Beach County is built around intentional growth, meaningful professional relationships and the long-term interests of the communities entrusted to our care. We believe great management should enhance the homeowner experience while supporting the board&apos;s responsibility to preserve and protect the community.</p>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">{["Board Education","Personal Service","Proactive Oversight","Intelligent Technology"].map(item=><article key={item} className={panel+" p-5 text-center sm:p-7"}><Icon name="check" className="mx-auto h-9 w-9 text-[#f5cc42]"/><p className="mt-4 font-semibold">{item}</p></article>)}</div>
        </div>
      </section>

      {/* 9. Closing invitation */}
      <section className={section+" bg-[radial-gradient(ellipse_at_bottom,rgba(234,179,8,0.12),transparent_70%)]"}>
        <div className={wrap}>
          <div className={goldPanel+" p-6 text-center sm:p-10 lg:p-14"}>
            <p className={label}>YOUR PALM BEACH COUNTY COMMUNITY</p>
            <h2 className={h+" mt-4"}>Your Community Has a Future.<span className="mt-3 block text-[#f5cc42]">Choose a Management Partner That Helps Protect It.</span></h2>
            <p className={center+" mt-6 "+body}>Let us demonstrate how experienced leadership, personal service and BOSai Software℠ can work together to support your community today and its long-term interests tomorrow.</p>
            <p className="mt-8 text-xl font-semibold text-[#f5cc42] sm:text-2xl">The SPM Difference Is the SPM Solution.</p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row"><a href="/request-demo" className={btn}>Schedule Your Personal Demonstration</a><a href="/proposal" className={secondary}>Request a Proposal</a></div>
            <div className="mt-6"><a href="/coverage" className={textLink}>← Back to South Florida Coverage</a></div>
            <div className="mx-auto mt-10 max-w-3xl border-t border-white/10 pt-8"><p className="text-xl font-semibold text-[#f5cc42]">Stoutt Property Management℠</p><p className="mt-2 font-medium">Powered by BOSai Software℠</p></div>
          </div>
        </div>
      </section>
    </main>
    <StickyMobileCTA/>
  </div>;
}
