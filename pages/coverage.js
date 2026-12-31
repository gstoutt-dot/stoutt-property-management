import { useState } from "react";
import SiteHeader from "../components/SiteHeader";
import StickyMobileCTA from "../components/StickyMobileCTA";

const AWS = "https://stoutt-property-management.s3.us-east-1.amazonaws.com/";
const videos = [
  { id: "v3", title: "Proactive Community Management", description: "Moving beyond reactive administration.", video: AWS + "V3+-+SPM+Proactive+Community+Management.mp4", thumbnail: AWS + "SPM_V3_Thumbnail.jpg" },
  { id: "v4", title: "From Board Decisions to Documented Results", description: "Connecting governance with operational accountability.", video: AWS + "V4+-+SPM+From+Board+Decisions+to+Documented+Results.mp4", thumbnail: AWS + "V4+-+From+Board+Decisions+to+Results.png" },
  { id: "v5", title: "The Homeowner Experience", description: "Intelligent technology combined with personal service.", video: AWS + "V5+-+SPM+The+Homeowner+Experience.mp4", thumbnail: AWS + "V5+-+The+Homeowner+Experience.png" },
];
const photos = {
  hero: {src:"https://upload.wikimedia.org/wikipedia/commons/d/d5/Fort_Lauderdale_Coastal_Aerial_%2815026184519%29.jpg", alt:"Aerial view of the Fort Lauderdale coastline, Broward County", author:"formulanone", source:"https://commons.wikimedia.org/wiki/File:Fort_Lauderdale_Coastal_Aerial_(15026184519).jpg", license:"CC BY-SA 2.0", licenseUrl:"https://creativecommons.org/licenses/by-sa/2.0/"},
  broward: {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Fort_Lauderdale_Intracoastal_Waterway_Aerial_%2830575885012%29.jpg/1280px-Fort_Lauderdale_Intracoastal_Waterway_Aerial_%2830575885012%29.jpg", alt:"Fort Lauderdale Intracoastal Waterway from above", author:"formulanone", source:"https://commons.wikimedia.org/wiki/File:Fort_Lauderdale_Intracoastal_Waterway_Aerial_(30575885012).jpg", license:"CC BY-SA 2.0", licenseUrl:"https://creativecommons.org/licenses/by-sa/2.0/"},
  miami: {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Brickell_skyline_2012.jpg/1280px-Brickell_skyline_2012.jpg", alt:"Miami Brickell skyline from the Rickenbacker Causeway", author:"Daniel Christensen", source:"https://commons.wikimedia.org/wiki/File:Brickell_skyline_2012.jpg", license:"Public domain", licenseUrl:null},
  palm: {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Palm_Beach%2C_Florida.jpg/1280px-Palm_Beach%2C_Florida.jpg", alt:"Aerial view of Palm Beach and its waterfront", author:"Quintin Soloviev", source:"https://commons.wikimedia.org/wiki/File:Palm_Beach,_Florida.jpg", license:"CC BY 4.0", licenseUrl:"https://creativecommons.org/licenses/by/4.0/"},
};
const stats = [["82","Associations Managed"],["$500M+","Assets Overseen"],["20,000+","Lives Impacted"],["$25M+","Restoration Oversight"]];
const counties = [
  {name:"Broward County", market:"PRIMARY SERVICE MARKET", description:"Our primary concentration for condominium and homeowners association management, combining local operational knowledge with the full SPM management philosophy.", href:"/broward-county-property-management", photo:photos.broward},
  {name:"Miami-Dade County", market:"STRATEGIC SERVICE MARKET", description:"Supporting communities seeking experienced leadership, disciplined operational management, financial visibility and a proactive approach to community stewardship.", href:"/miami-dade-county-property-management", photo:photos.miami},
  {name:"Palm Beach County", market:"STRATEGIC SERVICE MARKET", description:"Selective growth into communities that value personal relationships, professional accountability and intelligent management designed around long-term community interests.", href:"/palm-beach-county-property-management", photo:photos.palm},
];
const responsibilities = [
  ["building","Structural Integrity","Coordination with qualified professionals and awareness of applicable milestone inspection and SIRS requirements."],
  ["storm","Storm Preparedness","Organized preparation, community communication and recovery coordination."],
  ["wallet","Financial Stewardship","Budget oversight, reserve planning support and accessible financial information."],
  ["clipboard","Florida Governance","Board education, statutory awareness and documented responsibilities."],
  ["wrench","Restoration & Maintenance","Vendor coordination, professional oversight and organized project follow-through."],
  ["users","Community Communication","Responsive homeowner assistance and stronger board-management relationships."],
];
const environments = [
  ["users","Dedicated Board Operating Environment"],
  ["message","Dedicated Homeowner Operating Environment"],
  ["clipboard","Professional Management Environment"],
  ["chart","BOSai Accounting℠"],
];
const standards = [
  ["users","Board Education & Alignment","Helping boards understand their responsibilities and establish stronger management relationships.","/alignment","Explore Board Alignment"],
  ["clipboard","Proactive Community Management","Organized responsibilities, communication and professional follow-through.","/services","Explore Our Services"],
  ["chart","Enhanced Collections","Structured collections support at no additional charge to the association, subject to the management agreement and applicable law.","/collections","Explore Our Collections Model"],
  ["network","Structured Management Transitions","Preserving community knowledge and establishing an organized management environment.","/why-switch","Discover Why Boards Switch"],
];
const icons = {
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

function Photo({photo,eager=false}) {
  const [failed,setFailed]=useState(false);
  return <figure className="overflow-hidden bg-[#151824]">
    <img src={failed?"/condo.jpeg":photo.src} alt={failed?"Condominium community exterior":photo.alt} loading={eager?"eager":"lazy"} decoding="async" className="aspect-video w-full object-cover" onError={()=>setFailed(true)}/>
    {!failed&&<figcaption className="px-3 py-2 text-left text-xs leading-relaxed text-slate-400">Photo: <a className="underline" href={photo.source} target="_blank" rel="noopener noreferrer">{photo.author}</a> via Wikimedia Commons · {photo.licenseUrl?<a className="underline" href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a>:photo.license} · cropped for display</figcaption>}
  </figure>;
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
    {videos.map(item=><article key={item.id} id={"coverage-video-"+item.id} className={panel+" flex flex-col overflow-hidden"}>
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

export default function CoveragePage() {
  return <div className="min-h-screen bg-[#080b17] pb-24 text-white lg:pb-0">
    <SiteHeader/>
    <main>
      {/* 1. Regional introduction */}
      <section className={section+" bg-[radial-gradient(ellipse_at_top,rgba(234,179,8,0.12),transparent_70%)]"}>
        <div className={wrap+" text-center"}>
          <p className={label}>SOUTH FLORIDA COMMUNITY ASSOCIATION MANAGEMENT</p>
          <h1 className="mx-auto mt-6 max-w-5xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Local Experience.<span className="mt-2 block text-[#f5cc42]">Intelligent Management.</span><span className="mt-2 block">Stronger Communities.</span></h1>
          <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-slate-300">Stoutt Property Management℠ brings decades of South Florida community association experience together with proprietary intelligent technology designed to support better governance, stronger accountability and more responsive management.</p>
          <div className="mx-auto mt-8 max-w-5xl"><Photo photo={photos.hero} eager/></div>
          <div className="mx-auto mt-9 grid max-w-3xl grid-cols-3 gap-3 sm:gap-6">{[["pin","Local Knowledge"],["network","Intelligent Systems"],["shield","Professional Oversight"]].map(([icon,title])=><div key={title} className="flex min-w-0 flex-col items-center"><span className="grid h-20 w-20 place-items-center rounded-full border border-[#bfa04c] bg-[#151824] text-[#f5cc42] sm:h-24 sm:w-24"><Icon name={icon} className="h-9 w-9 sm:h-11 sm:w-11"/></span><p className="mt-4 text-sm font-semibold sm:text-lg">{title}</p></div>)}</div>
          <Solution className={goldPanel+" mx-auto mt-9 max-w-4xl p-6 sm:p-8"}><p className="text-xl font-semibold leading-relaxed sm:text-2xl">The advantages of intelligent technology. The commitment of local management.</p></Solution>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row"><a href="#counties" className={btn}>Explore Our Coverage</a><a href="/request-demo" className={secondary}>Schedule a Demo</a></div>
        </div>
      </section>

      {/* 2. Historical experience */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>EXPERIENCE BEHIND THE TECHNOLOGY</p>
          <h2 className={h+" mt-4"}>South Florida experience that goes far beyond property management.</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">{stats.map(([value,title])=><article key={title} className={goldPanel+" p-5 text-center sm:p-7"}><p className="text-3xl font-bold text-[#f5cc42] sm:text-4xl">{value}</p><p className="mt-2 text-sm leading-6 text-slate-200 sm:text-base">{title}</p></article>)}</div>
          <div className="mx-auto mt-8 grid max-w-4xl items-center gap-6 sm:grid-cols-[1fr_1.2fr]"><div className={panel+" overflow-hidden"}><img src="/condo.jpeg" alt="Condominium community exterior" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover"/></div><p className={body}>Our management philosophy has been shaped by real communities, complex restoration projects, financial responsibilities and decades of working with South Florida condominium and HOA boards.</p></div>
        </div>
      </section>

      {/* 3. County links */}
      <section id="counties" className={section+" scroll-mt-48 bg-[#0e121e]"}>
        <div className={wrap}>
          <p className={label}>OUR SOUTH FLORIDA MARKETS</p>
          <h2 className={h+" mt-4"}>Three Counties. One Standard of Excellence.</h2>
          <p className={center+" mt-6 "+body}>Our growth is intentional. We focus on communities where experienced leadership, intelligent systems and professional oversight can make a meaningful difference.</p>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">{counties.map((county,i)=><article key={county.name} className={(i===0?goldPanel:panel)+" flex flex-col overflow-hidden"}><Photo photo={county.photo}/><div className="flex flex-1 flex-col p-6 sm:p-7"><p className="text-xs font-semibold tracking-widest text-[#f5cc42]">{county.market}</p><h3 className="mt-3 text-2xl font-semibold">{county.name}</h3><p className={"mt-4 "+body}>{county.description}</p><div className="mt-auto pt-6"><a href={county.href} className={textLink}>Explore {county.name} →</a></div></div></article>)}</div>
        </div>
      </section>

      {/* 4. South Florida responsibilities */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>UNDERSTANDING SOUTH FLORIDA COMMUNITIES</p>
          <h2 className={h+" mt-4"}>Managing in South Florida Requires More Than Traditional Property Management.</h2>
          <p className={center+" mt-6 "+body}>Our communities face unique operational, environmental, financial and regulatory responsibilities. Effective management requires an understanding of those responsibilities and the systems to support them.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{responsibilities.map(([icon,title,text])=><article key={title} className={panel+" p-6 sm:p-7"}><Icon name={icon} className="h-10 w-10 text-[#f5cc42]"/><h3 className="mt-4 text-xl font-semibold">{title}</h3><p className={"mt-3 "+body}>{text}</p></article>)}</div>
        </div>
      </section>

      {/* 5. Technology and reach */}
      <section className={section+" bg-[#0e121e]"}>
        <div className={wrap}>
          <p className={label}>THE TECHNOLOGY BEHIND OUR REACH</p>
          <h2 className={h+" mt-4"}>Geography Should Not Limit Access to Great Management.</h2>
          <p className={center+" mt-6 "+body}>BOSai Software℠ connects the people, information and responsibilities behind your community while preserving the importance of personal service and on-site professional oversight.</p>
          <div className="mt-8"><ConnectedGraphic/></div>
          <h3 className="mt-4 text-center text-xl font-semibold text-[#f5cc42] sm:text-2xl">One Connected Management Environment.</h3>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{environments.map(([icon,title])=><article key={title} className={panel+" flex flex-col items-center gap-4 p-6 text-center"}><Icon name={icon} className="h-10 w-10 text-[#f5cc42]"/><p className="font-semibold">{title}</p></article>)}</div>
          <Solution className={goldPanel+" mx-auto mt-9 max-w-5xl p-6 text-center sm:p-8"}><p className="text-xl font-semibold leading-relaxed sm:text-2xl">Technology Extends Our Capabilities. It Does Not Replace Our Commitment.</p></Solution>
        </div>
      </section>

      {/* 6. Consistent standard */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>A CONSISTENT STANDARD OF SERVICE</p>
          <h2 className={h+" mt-4"}>Wherever We Serve, Our Philosophy Remains the Same.</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">{standards.map(([icon,title,text,href,cta])=><article key={title} className={panel+" flex gap-4 p-6 sm:p-7"}><Icon name={icon} className="h-9 w-9 shrink-0 text-[#f5cc42]"/><div className="flex flex-1 flex-col"><h3 className="text-xl font-semibold">{title}</h3><p className={"mt-3 "+body}>{text}</p><div className="mt-auto pt-5"><a href={href} className={textLink}>{cta} →</a></div></div></article>)}</div>
        </div>
      </section>

      {/* 7. Video experience */}
      <section id="coverage-videos" className={section+" bg-[#0e121e]"}>
        <div className={wrap}>
          <p className={label}>THE SPM / BOSai VIDEO EXPERIENCE</p>
          <h2 className={h+" mt-4"}>Experience What Better Management Looks Like.</h2>
          <p className={center+" mt-6 "+body}>Discover the management philosophy and intelligent systems behind the communities we serve.</p>
          <VideoGallery/>
        </div>
      </section>

      {/* 8. Quality before quantity */}
      <section className={section}>
        <div className={wrap}>
          <p className={label}>QUALITY BEFORE QUANTITY</p>
          <h2 className={h+" mt-4"}>We Are Not Trying to Manage Every Community in South Florida.<span className="mt-3 block text-[#f5cc42]">We Are Committed to Managing Our Communities Well.</span></h2>
          <p className={center+" mt-6 "+body}>Our growth philosophy is built around service quality, professional relationships, operational capacity and long-term stewardship — not simply the number of associations under management.</p>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">{["Intentional Growth","Personal Relationships","Professional Accountability","Long-Term Stewardship"].map(item=><article key={item} className={panel+" p-5 text-center sm:p-7"}><Icon name="shield" className="mx-auto h-9 w-9 text-[#f5cc42]"/><p className="mt-4 font-semibold">{item}</p></article>)}</div>
        </div>
      </section>

      {/* 9. Closing */}
      <section className={section+" bg-[radial-gradient(ellipse_at_bottom,rgba(234,179,8,0.12),transparent_70%)]"}>
        <div className={wrap}>
          <div className={goldPanel+" p-6 text-center sm:p-10 lg:p-14"}>
            <p className={label}>YOUR COMMUNITY. OUR COMMITMENT.</p>
            <h2 className={h+" mt-4"}>Your Community Deserves More Than a Management Company in Your Area.<span className="mt-3 block text-[#f5cc42]">It Deserves the Right Management Company.</span></h2>
            <p className={center+" mt-6 "+body}>Discover what experienced leadership, intelligent technology and a commitment to community stewardship could mean for your association.</p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row"><a href="/request-demo" className={btn}>Schedule Your Personal Demonstration</a><a href="/proposal" className={secondary}>Request a Proposal</a></div>
            <div className="mx-auto mt-10 max-w-3xl border-t border-white/10 pt-8"><p className="text-xl font-semibold text-[#f5cc42]">Stoutt Property Management℠</p><p className="mt-2 font-medium">Powered by BOSai Software℠</p></div>
          </div>
        </div>
      </section>
    </main>
    <StickyMobileCTA/>
  </div>;
}
