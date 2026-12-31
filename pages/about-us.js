import { useState } from "react";
import SiteHeader from "../components/SiteHeader";
import StickyMobileCTA from "../components/StickyMobileCTA";

const AWS = "https://stoutt-property-management.s3.us-east-1.amazonaws.com/";
const videos = [
  {id:"v1",title:"The SPM Board Alignment Framework",description:"Building stronger board-management relationships.",video:AWS+"V1+-+SPM+Board+Alignment+Framework.mp4",thumbnail:AWS+"SPM_V1_Thumbnail.jpg"},
  {id:"v3",title:"Proactive Community Management",description:"Turning management experience into organized, accountable operations.",video:AWS+"V3+-+SPM+Proactive+Community+Management.mp4",thumbnail:AWS+"SPM_V3_Thumbnail.jpg"},
  {id:"v4",title:"From Board Decisions to Documented Results",description:"Helping boards turn leadership and decisions into management action.",video:AWS+"V4+-+SPM+From+Board+Decisions+to+Documented+Results.mp4",thumbnail:AWS+"V4+-+From+Board+Decisions+to+Results.png"},
];
const stats = [["82","Associations Managed"],["$500M+","Assets Overseen"],["20,000+","Lives Impacted"],["$25M+","Restoration Oversight"]];
const executive = [
  ["Glenn Stoutt", "Founder / Manager"],
  ["Lisa Solon", "Vice President"],
  ["Michael Harrington", "Director of Community Operations"],
  ["Andrea Whitmore", "Senior Association Manager"],
  ["David Reynolds", "Director of Financial Services"],
];

const operations = [
  ["Karen Ellis", "Compliance and Governance Administrator"],
  ["James Holloway", "Director of Maintenance Coordination"],
  ["Sophia Bennett", "Controller"],
  ["Robert Delgado", "Director of Vendor Relations"],
  ["Melissa Grant", "Resident Services Administrator"],
];

const technology = [
  ["Jonathan Mercer", "Chief Technology Officer"],
  ["Ethan Caldwell", "Director of Software Development"],
  ["Rachel Monroe", "Systems Integration Manager"],
  ["Daniel Foster", "AI Solutions Architect"],
  ["Natalie Brooks", "Cybersecurity and Data Protection Manager"],
  ["Christopher Vaughn", "Cloud Infrastructure Engineer"],
  ["Olivia Carter", "Resident Portal Administrator"],
  ["Benjamin Pierce", "Business Intelligence and Reporting Analyst"],
  ["Megan Sullivan", "Automation and Workflow Specialist"],
];


const principles = [["compass","Calm Decision-Making"],["clipboard","Proactive Planning"],["wallet","Financial Accountability"],["users","Strong Board Relationships"],["shield","Long-Term Stewardship"]];
const evolution = [
  ["award","Experience","Understand the real-world responsibilities of managing communities and protecting association assets."],
  ["bulb","Innovation","Identify opportunities to improve traditional management processes through intelligent technology."],
  ["network","Integration","Bring board governance, homeowner service, management operations and financial oversight into connected environments."],
  ["users","Personal Service","Give management professionals more time to devote to relationships, decisions and matters requiring personal attention."],
];
const environments = [
  ["clipboard","Board Operating Environment","Informed governance and accessible association information."],
  ["message","Homeowner Operating Environment","Ava AI and access to responsive personal assistance."],
  ["settings","Management Operating Environment","Organized responsibilities, operational priorities and documented follow-through."],
  ["chart","BOSai Accounting℠","Accessible financial information and informed oversight."],
];
const commitments = [
  ["handshake","Personal Relationships","Keeping people at the center of our management philosophy."],
  ["graduation","Board Education","Supporting informed decisions and stronger board leadership."],
  ["shield","Professional Accountability","Promoting organized responsibilities and documented follow-through."],
  ["building","Long-Term Stewardship","Supporting the preservation of community assets and institutional knowledge."],
];

const icons = {
  award: "M12 2a7 7 0 1 0 0 14 7 7 0 0 0 0-14 M8 14l-2 8 6-3 6 3-2-8",
  plane: "M17 21v-8l-5-3V3a1 1 0 0 0-2 0v7l-5 3v8l5-3h2z M10 18v4 M12 18v4",
  compass: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M16 8l-2 6-6 2 2-6z",
  bulb: "M9 18h6 M10 22h4 M8 15a7 7 0 1 1 8 0l-1 2H9z",
  handshake: "M2 8l5-3 4 3 M22 8l-5-3-5 3-3 3 2 2 3-2 5 5-4 4-7-5-3 1 M2 8v9h3V8 M19 8v9h3V8",
  graduation: "M2 9l10-5 10 5-10 5z M6 11v6c4 3 8 3 12 0v-6 M22 9v7",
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
    {videos.map(item=><article key={item.id} id={"about-video-"+item.id} className={panel+" flex flex-col overflow-hidden"}>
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


function TeamSection({icon,title,people,highlight=false,wide=false}) {
  return <article className={(highlight?goldPanel:panel)+" p-6 sm:p-8"}>
    <Icon name={icon} className="h-10 w-10 text-[#f5cc42]"/>
    <h3 className="mt-4 text-2xl font-semibold text-[#f5cc42]">{title}</h3>
    <div className={"mt-6 grid gap-3 "+(wide?"sm:grid-cols-2":"")}>
      {people.map(([name,role])=><div key={name} className="rounded-xl border border-white/10 bg-[#1c2130] p-4 sm:p-5"><p className="text-lg font-semibold">{name}</p><p className="mt-1 text-sm leading-6 text-slate-300">{role}</p></div>)}
    </div>
  </article>;
}

export default function AboutUs() {
  return <div className="min-h-screen bg-[#080b17] pb-24 text-white lg:pb-0">
    <SiteHeader/>
    <main>
      {/* 1. About SPM */}
      <section className={section+" bg-[radial-gradient(ellipse_at_top,rgba(234,179,8,0.13),transparent_70%)]"}>
        <div className={wrap+" text-center"}>
          <p className={label}>ABOUT STOUTT PROPERTY MANAGEMENT℠</p>
          <h1 className="mx-auto mt-6 max-w-6xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Experience Built Our Foundation.<span className="mt-3 block text-[#f5cc42]">Innovation Is Building Our Future.</span></h1>
          <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-slate-300">Stoutt Property Management℠ brings together decades of professional community association management experience, personal relationships and proprietary intelligent technology to redefine how communities are managed.</p>
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-3 sm:gap-6">{[["award","Experienced Leadership"],["shield","Responsible Stewardship"],["network","Intelligent Innovation"]].map(([icon,title])=><div key={title} className="flex min-w-0 flex-col items-center"><span className="grid h-20 w-20 place-items-center rounded-full border border-[#bfa04c] bg-[#151824] text-[#f5cc42] sm:h-28 sm:w-28"><Icon name={icon} className="h-9 w-9 sm:h-12 sm:w-12"/></span><p className="mt-4 break-words text-sm font-semibold leading-6 sm:text-lg">{title}</p></div>)}</div>
          <Solution className={goldPanel+" mx-auto mt-10 max-w-4xl p-6 text-center sm:p-8"}><p className="text-xl font-semibold leading-relaxed sm:text-2xl">The Wisdom of Experience. The Power of Intelligence. The Importance of People.</p></Solution>
        </div>
      </section>

      {/* 2. Historical experience */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>A FOUNDATION BUILT ON EXPERIENCE</p>
          <h2 className={h+" mt-4"}>Real Experience. Real Responsibility.</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">{stats.map(([value,title])=><article key={title} className={goldPanel+" p-5 text-center sm:p-7"}><p className="text-3xl font-bold text-[#f5cc42] sm:text-4xl">{value}</p><p className="mt-2 text-sm leading-6 text-slate-200 sm:text-base">{title}</p></article>)}</div>
          <p className={center+" mt-8 "+body}>These responsibilities helped shape our understanding of community association management, financial accountability, complex restoration projects and the importance of protecting the assets entrusted to our care.</p>
          <div className={panel+" mx-auto mt-8 max-w-5xl p-6 text-center sm:p-10"}><h3 className="text-xl font-semibold text-[#f5cc42] sm:text-2xl">We Didn&apos;t Develop Technology to Learn Property Management.</h3><p className="mt-3 text-xl font-semibold sm:text-2xl">We Used Our Property Management Experience to Develop Better Technology.</p><p className={"mt-5 "+body}>That experience became the foundation for BOSai Software℠.</p></div>
        </div>
      </section>

      {/* 3. Founder philosophy */}
      <section className={section+" bg-[#0e121e]"}>
        <div className={wrap}>
          <p className={label}>THE FOUNDER&apos;S PHILOSOPHY</p>
          <h2 className={h+" mt-4"}>Successful Outcomes Rarely Happen by Accident.</h2>
          <div className={goldPanel+" mx-auto mt-10 max-w-5xl p-6 text-center sm:p-10"}>
            <Icon name="plane" className="mx-auto h-12 w-12 text-[#f5cc42]"/>
            <blockquote className="mt-5 text-2xl font-semibold leading-relaxed sm:text-3xl">“Flying to a destination takes focus and concentration. So does building something special that lasts.”</blockquote>
            <p className="mt-5 font-semibold text-[#f5cc42]">Glenn Stoutt — Founder</p>
            <p className={center+" mt-6 "+body}>The principles of preparation, discipline, awareness and accountability are reflected throughout our management philosophy and the intelligent systems we have developed.</p>
            <a href="https://glennstoutt.com" target="_blank" rel="noreferrer" className={textLink+" mt-6"}>Discover the Founder&apos;s Story →</a>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">{principles.map(([icon,title],i)=><article key={title} className={panel+" p-5 text-center "+(i===4?"col-span-2 sm:col-span-1":"")}><Icon name={icon} className="mx-auto h-10 w-10 text-[#f5cc42]"/><p className="mt-4 font-semibold">{title}</p></article>)}</div>
        </div>
      </section>

      {/* 4. Team */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>THE PEOPLE BEHIND SPM</p>
          <h2 className={h+" mt-4"}>One Organization. One Shared Commitment.</h2>
          <p className={center+" mt-6 "+body}>Professional leadership, community operations, financial administration and intelligent technology working toward a common objective: supporting the communities entrusted to our care.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2"><TeamSection icon="users" title="Executive Leadership" people={executive} highlight/><TeamSection icon="clipboard" title="Operational Support Team" people={operations}/></div>
          <div className="mt-5"><TeamSection icon="network" title="Technology & Intelligent Systems" people={technology} wide/></div>
          <Solution className={goldPanel+" mx-auto mt-9 max-w-5xl p-6 text-center sm:p-8"}><p className="text-xl font-semibold sm:text-2xl">Professional Management and Intelligent Technology Working Together. Not Independently.</p></Solution>
        </div>
      </section>

      {/* 5. Evolution */}
      <section className={section+" bg-[#0e121e]"}>
        <div className={wrap}>
          <p className={label}>THE EVOLUTION OF STOUTT PROPERTY MANAGEMENT</p>
          <h2 className={h+" mt-4"}>From Professional Experience to Intelligent Innovation.</h2>
          <p className={center+" mt-6 "+body}>BOSai Software℠ was developed around the actual responsibilities, challenges and opportunities facing association management professionals, board members and homeowners.</p>
          <div className="mx-auto mt-10 grid max-w-4xl gap-3">{evolution.map(([icon,title,desc],i)=><div key={title}><article className={panel+" flex items-start gap-4 p-6 sm:p-7"}><div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#202533] text-[#f5cc42]"><Icon name={icon}/></div><div><h3 className="text-xl font-semibold">{title}</h3><p className={"mt-2 "+body}>{desc}</p></div></article>{i<evolution.length-1&&<p aria-hidden="true" className="mt-3 text-center text-2xl text-[#f5cc42]">↓</p>}</div>)}</div>
          <p className="mx-auto mt-10 max-w-4xl text-center text-xl font-semibold leading-relaxed text-[#f5cc42] sm:text-2xl">Technology Should Support Relationships — Not Replace Them.</p>
        </div>
      </section>

      {/* 6. BOSai advantage */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>THE BOSai ADVANTAGE</p>
          <h2 className={h+" mt-4"}>One Connected Management Environment.</h2>
          <div className="mt-8"><ConnectedGraphic/></div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{environments.map(([icon,title,desc])=><article key={title} className={panel+" p-6"}><Icon name={icon} className="h-10 w-10 text-[#f5cc42]"/><h3 className="mt-4 text-xl font-semibold text-[#f5cc42]">{title}</h3><p className={"mt-3 "+body}>{desc}</p></article>)}</div>
          <Solution className="mx-auto mt-9 max-w-5xl text-center"><p className="text-xl font-semibold leading-relaxed sm:text-2xl">Technology Developed Around the Needs of the People Who Use It.</p></Solution>
        </div>
      </section>

      {/* 7. Commitment */}
      <section className={section+" bg-[#0e121e]"}>
        <div className={wrap}>
          <p className={label}>DESIGNED TO SCALE. COMMITTED TO QUALITY.</p>
          <h2 className={h+" mt-4"}>Growing Our Capabilities Without Sacrificing Our Relationships.</h2>
          <p className={center+" mt-6 "+body}>Our organization is intentionally structured to support growth while preserving the importance of professional relationships, personal service and accountability to the communities we manage.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{commitments.map(([icon,title,desc])=><article key={title} className={panel+" p-6"}><Icon name={icon} className="h-10 w-10 text-[#f5cc42]"/><h3 className="mt-4 text-xl font-semibold">{title}</h3><p className={"mt-3 "+body}>{desc}</p></article>)}</div>
          <div className={goldPanel+" mx-auto mt-9 max-w-5xl p-6 text-center sm:p-8"}><h3 className="text-2xl font-semibold text-[#f5cc42]">Quality Before Quantity.</h3><p className={"mt-4 "+body}>Our objective is not simply to manage more communities. It is to manage our communities exceptionally well.</p><a href="/coverage" className={textLink+" mt-5"}>Explore Our South Florida Coverage →</a></div>
        </div>
      </section>

      {/* 8. Videos */}
      <section id="about-videos" className={section}>
        <div className={wrap}>
          <p className={label}>OUR PHILOSOPHY IN ACTION</p>
          <h2 className={h+" mt-4"}>Discover the Thinking Behind SPM.</h2>
          <VideoGallery/>
          <div className="mt-8 text-center"><a href="/services" className={textLink}>Explore All Seven SPM Video Presentations →</a></div>
        </div>
      </section>

      {/* 9. Closing invitation */}
      <section className={section+" bg-[radial-gradient(ellipse_at_bottom,rgba(234,179,8,0.12),transparent_70%)]"}>
        <div className={wrap}>
          <div className={goldPanel+" p-6 text-center sm:p-10 lg:p-14"}>
            <p className={label}>OUR COMMITMENT TO YOUR COMMUNITY</p>
            <h2 className={h+" mt-4"}>We&apos;re Not Just Managing Properties.<span className="mt-3 block text-[#f5cc42]">We&apos;re Helping Build Stronger Communities.</span></h2>
            <p className={center+" mt-6 "+body}>Experience the difference that professional leadership, personal service, responsible stewardship and intelligent technology can make for your association.</p>
            <p className="mt-8 text-xl font-semibold text-[#f5cc42] sm:text-2xl">The SPM Difference Is the SPM Solution.</p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row"><a href="/request-demo" className={btn}>Schedule Your Personal Demonstration</a><a href="/proposal" className={secondary}>Request a Proposal</a></div>
            <div className="mx-auto mt-10 max-w-3xl border-t border-white/10 pt-8"><p className="text-xl font-semibold text-[#f5cc42]">Stoutt Property Management℠</p><p className="mt-2 font-medium">Powered by BOSai Software℠</p></div>
          </div>
        </div>
      </section>
    </main>
    <StickyMobileCTA/>
  </div>;
}
