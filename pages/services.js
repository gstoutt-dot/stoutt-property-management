import { useState } from "react";
import SiteHeader from "../components/SiteHeader";
import StickyMobileCTA from "../components/StickyMobileCTA";

const PHONE_NUMBER_HREF = "tel:+17546004755";
const DEMO_HREF = "/request-demo";
const AWS = "https://stoutt-property-management.s3.us-east-1.amazonaws.com/";

const services = [
  {
    icon: "dashboard",
    title: "Full-Service Association Management",
    subtitle: "Your entire community. One intelligent operating environment.",
    intro: [
      "Imagine your board, property manager, homeowners, communications, documents and daily operations working together through one connected system.",
      "Powered by BOSai Software℠, our management professionals spend less time navigating disconnected systems and more time serving your community.",
    ],
    solution: "With BOSai Intelligence℠ and professional management oversight, our Intelligence Center brings association information, operational responsibilities and management activities into one connected environment. Management can identify what requires attention, organize priorities and make informed decisions without having to search through multiple systems. The result is a more efficient management team with more time to personally serve your community.",
    cta: "See how your community operates differently →",
    href: "#connected-process",
  },
  {
    icon: "chart",
    title: "Financial Management & Board Reporting",
    subtitle: "Financial intelligence. Not just financial statements.",
    intro: [
      "Your board should not have to wait for a meeting to understand the financial condition of your association.",
      "BOSai Accounting℠ brings financial information, reporting and account visibility into an organized environment that supports informed decisions and responsible stewardship.",
    ],
    solution: "With BOSai Intelligence℠ and professional financial oversight, our Accounting Intelligence Environment helps management and board members understand the financial information behind their decisions. Financial records, account balances and reporting are organized within a dedicated operating environment, making financial oversight more accessible and understandable — even for board members without an accounting background.",
    cta: "Experience a new level of financial visibility →",
    href: "#video-v6",
  },
  {
    icon: "wrench",
    title: "Maintenance & Vendor Coordination",
    subtitle: "From the first report to documented resolution.",
    intro: [
      "Maintenance should never disappear into an inbox, a handwritten note or someone's memory.",
      "Our connected management environment helps organize service requests, vendor responsibilities, communication and follow-through.",
    ],
    solution: "With BOSai Intelligence℠ and hands-on management oversight, maintenance requests, work orders and related communications become part of an organized operational process. Our management professionals can review outstanding responsibilities, coordinate vendors and document progress through resolution. Rather than relying on someone remembering to follow up, management has a dedicated environment designed to support accountability and continuity.",
    cta: "See proactive management in action →",
    href: "#video-v3",
  },
  {
    icon: "users",
    title: "Board Meeting & Governance Support",
    subtitle: "From board decisions to documented results.",
    intro: [
      "Board members volunteer to lead their communities, not to become full-time administrators.",
      "Our dedicated Board Operating Environment brings governance, approvals, records, meeting preparation and communication together.",
    ],
    solution: "With BOSai Intelligence℠ and experienced management guidance, board members have their own dedicated operating environment designed around their fiduciary and governance responsibilities. Association records, financial information, approvals and meeting-related activities are organized for easier access and informed decision-making. Our technology supports the board's leadership while preserving the institutional knowledge that can otherwise be lost when board members change.",
    cta: "Discover a better board experience →",
    href: "#video-v4",
  },
  {
    icon: "wallet",
    title: "Collections Coordination",
    subtitle: "Greater visibility. Consistent follow-through.",
    intro: [
      "Protecting your association's financial health requires more than periodically reviewing delinquent accounts.",
      "Our structured collections approach combines financial visibility, documented follow-up and personal oversight — with enhanced collections support at no additional charge.",
    ],
    solution: "With BOSai Intelligence℠, integrated financial information and professional management oversight, our collections process is supported by organized account information and documented follow-up. Management and the board have greater visibility into outstanding obligations, supporting timely intervention and consistent application of the association's collection policies. Technology supports the process while experienced professionals remain responsible for its execution.",
    cta: "Explore a more accountable collections process →",
    href: "/collections",
  },
  {
    icon: "headset",
    title: "Responsive Communication Systems",
    subtitle: "Meet the next generation of homeowner service.",
    intro: [
      "Imagine homeowners having an intelligent resource to help them access association information, submit inquiries and connect with management.",
      "Ava AI, the Homeowner Operating Environment and our personal management team work together to create a more accessible and responsive service experience.",
    ],
    solution: "With BOSai Intelligence℠ and Ava, our intelligent association assistant, homeowners can access association-specific information and receive assistance with routine inquiries without always having to wait for a management representative. Homeowners can also connect with a real person when personal assistance is needed. This allows our management professionals to devote more time to matters requiring their experience, judgment and personal attention. Technology enhances the human relationship rather than replacing it.",
    cta: "Meet Ava and experience intelligent communication →",
    href: "#video-v5",
  },
];

const workflow = [
  { icon: "phone", title: "Homeowner", description: "Submits a service request." },
  { icon: "brain", title: "BOSai Operating System℠", description: "Organizes the information within the management environment." },
  { icon: "usercheck", title: "SPM Management Professional", description: "Reviews and coordinates the appropriate action." },
  { icon: "wrench", title: "Vendor Coordination", description: "Service and follow-through are managed." },
  { icon: "clipboard", title: "Board & Management Visibility", description: "Progress and resolution are documented." },
];

const comparisons = [
  ["Multiple disconnected systems", "One connected operating environment"],
  ["Reactive issue management", "Structured, proactive oversight"],
  ["Periodic financial reporting", "Accessible financial intelligence"],
  ["Communication scattered across inboxes", "Organized communication and documented follow-through"],
  ["Traditional homeowner portals", "Dedicated Homeowner Operating Environment"],
  ["Manual administrative workloads", "Intelligence-assisted management"],
  ["Dependence on individual memory", "Preservation of institutional knowledge"],
  ["Reliance on third-party management software", "Proprietary technology developed from real management experience"],
];

const roles = [
  { icon: "users", title: "Board Members", description: "Lead with confidence." },
  { icon: "house", title: "Homeowners", description: "Access what matters." },
  { icon: "briefcase", title: "Property Managers", description: "Manage with greater efficiency." },
  { icon: "pie", title: "Financial Teams", description: "Work with greater clarity." },
];

// Add the next weekly video here, using its actual AWS video and thumbnail URLs.
const videos = [
  { id: "v1", title: "Board Alignment Framework", video: AWS + "V1+-+SPM+Board+Alignment+Framework.mp4", thumbnail: AWS + "SPM_V1_Thumbnail.jpg" },
  { id: "v2", title: "Board Education", video: AWS + "V2+-+SPM+Board+Education.mp4", thumbnail: AWS + "SPM_V2_Thumbnail.jpg" },
  { id: "v3", title: "Proactive Community Management", video: AWS + "V3+-+SPM+Proactive+Community+Management.mp4", thumbnail: AWS + "SPM_V3_Thumbnail.jpg" },
  { id: "v4", title: "From Board Decisions to Documented Results", video: AWS + "V4+-+SPM+From+Board+Decisions+to+Documented+Results.mp4", thumbnail: AWS + "V4+-+From+Board+Decisions+to+Results.png" },
  { id: "v5", title: "The Homeowner Experience", video: AWS + "V5+-+SPM+The+Homeowner+Experience.mp4", thumbnail: AWS + "V5+-+The+Homeowner+Experience.png" },
  { id: "v6", title: "Financial Intelligence and Responsible Stewardship", video: AWS + "V6+-+SPM+Financial+Intelligence+and+Responsible+Stewardship.mp4", thumbnail: AWS + "V6+-+Financial+Intelligence+and+Responsible+Stewardship.png" },
  { id: "v7", title: "Engineering Awareness and Long Term Asset Protection", video: AWS + "V7+-+SPM+Engineering+Awareness+and+Long+Term+Asset+Protection.mp4", thumbnail: AWS + "V7+-+THUMBNAIL+-+Engineering+Awareness+and+Asset+Protection.png" },
];

const iconPaths = {
  dashboard: "M3 3h7v7H3z M14 3h7v12h-7z M3 14h7v7H3z M14 19h7v2h-7z",
  chart: "M3 3v18h18 M7 16v-4 M12 16V8 M17 16V5",
  wrench: "M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L14 13l-3-3z",
  users: "M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2 M16 4a4 4 0 0 1 0 8 M21 21v-2a4 4 0 0 0-3-3.9 M9.5 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8",
  wallet: "M20 8V5H5a2 2 0 0 0-2 2v12h18V8H5a2 2 0 0 1 0-4 M21 12h-5v4h5",
  headset: "M3 13v-2a9 9 0 0 1 18 0v2 M3 12h4v7H5a2 2 0 0 1-2-2z M21 12h-4v7h2a2 2 0 0 0 2-2z M19 19v2h-7",
  house: "M3 11 12 3l9 8 M5 10v11h14V10 M9 21v-8h6v8",
  brain: "M6 6h12v12H6z M9 2v4 M15 2v4 M9 18v4 M15 18v4 M2 9h4 M2 15h4 M18 9h4 M18 15h4 M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
  heart: "M20.8 5.8a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l8.8 8 8.8-8a5.5 5.5 0 0 0 0-7.8z",
  phone: "M7 2h10v20H7z M11 18h2",
  usercheck: "M15 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2 M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M16 11l2 2 4-4",
  clipboard: "M8 5H5v16h14V5h-3 M9 3h6v4H9z M8 14l3 3 5-6",
  briefcase: "M3 7h18v14H3z M8 7V3h8v4 M3 13h18 M10 13v2h4v-2",
  pie: "M11 3a9 9 0 1 0 10 10H11z M14 2v8h8a9 9 0 0 0-8-8z",
};

function Icon({ name, className = "h-8 w-8" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={iconPaths[name]} />
    </svg>
  );
}

function HeroGraphic() {
  const items = [
    { icon: "house", title: "Leadership", sub: "Experience" },
    { icon: "brain", title: "Technology", sub: "BOSai Intelligence℠" },
    { icon: "heart", title: "Service", sub: "Personal care" },
  ];
  return (
    <div className="mx-auto mt-10 max-w-3xl">
      <div className="relative grid grid-cols-3 gap-1 sm:gap-4">
        <div aria-hidden="true" className="absolute left-[16.66%] right-[16.66%] top-10 border-t border-dashed border-[#b99b41] sm:top-14" />
        {items.map((item) => (
          <div key={item.title} className="relative flex min-w-0 flex-col items-center text-center">
            <div className="grid h-20 w-20 place-items-center rounded-full border border-[#b99b41] bg-[#151925] text-[#f5cc42] sm:h-28 sm:w-28">
              <Icon name={item.icon} className="h-9 w-9 sm:h-12 sm:w-12" />
            </div>
            <p className="mt-4 text-sm font-semibold sm:text-lg">{item.title}</p>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">{item.sub}</p>
          </div>
        ))}
      </div>
      <p className="mt-7 text-xs font-semibold tracking-wider text-[#eac34b] sm:text-sm">ONE CONNECTED MANAGEMENT EXPERIENCE</p>
    </div>
  );
}

function ComparisonGraphic() {
  return (
    <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
      <div className="rounded-2xl border border-white/10 bg-[#151824] p-4">
        <svg viewBox="0 0 320 230" role="img" aria-label="Traditional model: separate email, accounting, documents and maintenance systems" className="h-auto w-full">
          <text x="160" y="24" fill="#c1c5ce" fontSize="14" fontWeight="bold" textAnchor="middle">TRADITIONAL MODEL</text>
          <g stroke="#757986" strokeDasharray="5 6" fill="none">
            <path d="M83 96 237 139 M237 96 83 139 M144 75H176 M144 160H176" />
          </g>
          {[{x:22,y:54,t:"Email"},{x:176,y:54,t:"Accounting"},{x:22,y:139,t:"Documents"},{x:176,y:139,t:"Maintenance"}].map((p) => (
            <g key={p.t}>
              <rect x={p.x} y={p.y} width="122" height="42" rx="8" fill="#292d3b" stroke="#555967" />
              <text x={p.x+61} y={p.y+25} fill="#d1d5db" fontSize="12" textAnchor="middle">{p.t}</text>
            </g>
          ))}
          <text x="160" y="215" fill="#b5bac5" fontSize="13" textAnchor="middle">Disconnected processes</text>
        </svg>
      </div>
      <div className="rounded-2xl border border-[#9b8139] bg-[#171b26] p-4">
        <svg viewBox="0 0 320 230" role="img" aria-label="The SPM model: BOSai Intelligence connects board, homeowners, finance and operations" className="h-auto w-full">
          <text x="160" y="24" fill="#f5cc42" fontSize="14" fontWeight="bold" textAnchor="middle">THE SPM MODEL</text>
          {[{x:58,y:66,t:"Board"},{x:262,y:66,t:"Owners"},{x:58,y:161,t:"Finance"},{x:262,y:161,t:"Operations"}].map(p => (
            <g key={p.t}>
              <path d={`M160 113 L${p.x} ${p.y}`} stroke="#b99b41" strokeWidth="2" />
              <circle cx={p.x} cy={p.y} r="32" fill="#282c38" stroke="#b99b41" />
              <text x={p.x} y={p.y+4} fontSize="10" fill="#fff" textAnchor="middle">{p.t}</text>
            </g>
          ))}
          <circle cx="160" cy="113" r="44" fill="#d7b33d" />
          <text x="160" y="109" fill="#101420" fontWeight="bold" fontSize="17" textAnchor="middle">BOSai</text>
          <text x="160" y="128" fill="#101420" fontSize="12" textAnchor="middle">Intelligence</text>
          <text x="160" y="215" fill="#f5cc42" fontSize="13" textAnchor="middle">One connected environment</text>
        </svg>
      </div>
    </div>
  );
}

const section = "border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24";
const container = "mx-auto max-w-7xl";
const heading = "text-center text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl";
const body = "text-base leading-7 text-slate-300 sm:leading-8";
const centered = "mx-auto max-w-3xl text-center";
const gold = "text-[#f5cc42]";
const solutionTitle = "font-semibold text-[#f5cc42]";
const primaryBtn = "inline-flex items-center justify-center rounded-full bg-[#f5cc42] px-6 py-3.5 text-center text-sm font-semibold text-slate-950 transition hover:bg-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-300";
const secondaryBtn = "inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-300";

function VideoGallery() {
  const [playing, setPlaying] = useState(null);
  const [failed, setFailed] = useState(null);

  function start(id) {
    setFailed(null);
    setPlaying(id);
  }

  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2">
      {videos.map((item) => (
        <article id={"video-" + item.id} key={item.id} className="scroll-mt-48 overflow-hidden rounded-2xl border border-white/10 bg-[#151824]">
          {playing === item.id ? (
            <div className="relative aspect-video bg-black">
              <video key={item.id} className="h-full w-full" src={item.video} poster={item.thumbnail} controls autoPlay playsInline preload="metadata" aria-label={item.title} onError={() => setFailed(item.id)} />
            </div>
          ) : (
            <button type="button" aria-label={"Watch " + item.title} onClick={() => start(item.id)} className="group relative block aspect-video w-full overflow-hidden bg-[#1c2130] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300">
              <img src={item.thumbnail} alt={item.title} loading="lazy" decoding="async" className="h-full w-full object-contain" />
              <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-black/10 transition group-hover:bg-black/25">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-[#f5cc42] text-slate-950 shadow-lg transition group-hover:scale-110">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-7 w-7"><path d="M6 3 21 12 6 21z" /></svg>
                </span>
              </span>
            </button>
          )}
          <div className="p-5">
            <h3 className="text-lg font-semibold text-white">{item.title}</h3>
            {playing === item.id ? (
              <div className="mt-2 flex flex-wrap items-center gap-4">
                <button type="button" className="text-sm font-semibold text-[#f5cc42] hover:underline" onClick={() => { setPlaying(null); setFailed(null); }}>Close video</button>
                {failed === item.id && <a className="text-sm text-[#f5cc42] underline" href={item.video} target="_blank" rel="noreferrer">Open video directly</a>}
              </div>
            ) : (
              <button type="button" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#f5cc42] hover:underline" onClick={() => start(item.id)}>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5"><circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z" fill="currentColor"/></svg>
                Watch presentation
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#080b17] pb-24 text-white lg:pb-0">
      <SiteHeader />
      <main>
        {/* 1. Introduction */}
        <section className={section + " relative overflow-hidden bg-[radial-gradient(ellipse_at_top,rgba(234,179,8,0.10),transparent_65%)]"}>
          <div className={container + " text-center"}>
            <p className="text-xs font-semibold tracking-widest text-[#eac34b] sm:text-sm">THE NEXT GENERATION OF COMMUNITY ASSOCIATION MANAGEMENT</p>
            <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Property Management.
              <span className="mt-2 block text-[#f5cc42]">Reimagined. Reinvented. Delivered.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">Decades of professional management experience. Proprietary intelligent technology. Exceptional personal service.</p>
            <HeroGraphic />
            <p className={"mt-10 " + solutionTitle}>The SPM Solution</p>
            <p className="mx-auto mt-3 max-w-3xl text-xl font-semibold leading-relaxed sm:text-2xl">We didn&apos;t simply adopt technology to manage your community. We built the technology to manage it better.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href="#our-services" className={primaryBtn}>Experience the Difference</a>
              <a href={DEMO_HREF} className={secondaryBtn}>Schedule a Live Demo</a>
            </div>
          </div>
        </section>

        {/* 2. Approved service blocks — text locked. */}
        <section id="our-services" className={section + " scroll-mt-48"}>
          <div className={container}>
            <h2 className={heading}>Exceptional Management. Intelligent Execution.</h2>
            <p className={centered + " mt-4 " + body}>Discover how professional management and proprietary technology work together to transform everyday association operations.</p>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {services.map((service) => (
                <article key={service.title} className="flex flex-col rounded-2xl border border-white/10 bg-[#151824] p-6 transition hover:border-yellow-400/40 sm:p-8">
                  <Icon name={service.icon} className="h-10 w-10 text-[#f5cc42]" />
                  <h3 className="mt-5 text-2xl font-semibold text-white">{service.title}</h3>
                  <p className="mt-3 text-lg font-medium leading-relaxed text-[#f5cc42]">{service.subtitle}</p>
                  {service.intro.map((paragraph) => <p key={paragraph} className={"mt-4 " + body}>{paragraph}</p>)}
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <h4 className={solutionTitle}>The SPM Solution</h4>
                    <p className="mt-3 text-base leading-7 text-white sm:leading-8">{service.solution}</p>
                  </div>
                  <div className="mt-auto pt-6">
                    <a href={service.href} className="block border-t border-white/10 pt-5 font-semibold leading-7 text-[#f5cc42] hover:underline">{service.cta}</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Connected workflow */}
        <section id="connected-process" className={section + " scroll-mt-48"}>
          <div className={container}>
            <h2 className={heading}>One Request. One Connected Process.</h2>
            <p className={centered + " mt-4 " + body}>See how technology and professional management work together in everyday operations.</p>
            <ol className="mt-10 grid gap-3 rounded-2xl border border-white/10 bg-[#101421] p-4 lg:grid-cols-5 lg:gap-3 lg:p-6">
              {workflow.map((step, index) => (
                <li key={step.title} className="relative flex flex-col">
                  <div className="flex h-full items-center gap-4 rounded-xl bg-[#151925] p-4 lg:flex-col lg:items-center lg:text-center">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-[#202331] text-[#f5cc42]"><Icon name={step.icon} /></span>
                    <div>
                      <h3 className="font-semibold text-white">{step.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{step.description}</p>
                    </div>
                  </div>
                  {index < workflow.length - 1 && <span aria-hidden="true" className="ml-10 mt-2 w-fit text-xl text-[#c5a64c] lg:absolute lg:-right-3 lg:top-8 lg:z-10 lg:ml-0 lg:mt-0"><span className="lg:hidden">↓</span><span className="hidden lg:inline">→</span></span>}
                </li>
              ))}
            </ol>
            <div className="mx-auto mt-9 max-w-4xl text-center">
              <p className={solutionTitle}>The SPM Solution</p>
              <p className="mt-3 text-xl font-semibold leading-relaxed">Intelligence connects the process. Management directs the action. Accountability supports the result.</p>
            </div>
          </div>
        </section>

        {/* 4. Competitive difference */}
        <section className={section}>
          <div className={container}>
            <h2 className={heading}>Beyond Traditional Management</h2>
            <p className={centered + " mt-4 mb-10 " + body}>A fundamentally different approach to managing your community.</p>
            <ComparisonGraphic />
            <div role="table" aria-label="Comparison of traditional and SPM management approaches" className="mx-auto mt-8 max-w-5xl">
              <div role="row" className="grid grid-cols-2 gap-2 sm:gap-3">
                <div role="columnheader" className="rounded-lg bg-[#252733] p-4 text-center font-semibold text-slate-300">Traditional Approach</div>
                <div role="columnheader" className="rounded-lg bg-[#30291a] p-4 text-center font-semibold text-[#f5cc42]">The SPM Solution</div>
              </div>
              {comparisons.map(([oldModel, newModel]) => (
                <div role="row" key={oldModel} className="mt-2 grid grid-cols-2 gap-2 sm:gap-3">
                  <div role="cell" className="flex items-start gap-2 rounded-lg bg-[#151824] p-3 text-sm leading-6 text-slate-300 sm:p-4 sm:text-base"><span aria-hidden="true" className="text-slate-400">−</span><span>{oldModel}</span></div>
                  <div role="cell" className="flex items-start gap-2 rounded-lg bg-[#1c1d25] p-3 text-sm leading-6 text-white sm:p-4 sm:text-base"><span aria-hidden="true" className="font-bold text-[#f5cc42]">✓</span><span>{newModel}</span></div>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-4 max-w-5xl text-center text-sm leading-6 text-slate-400">A comparison of operating approaches, rather than individual management companies.</p>
            <div className="mx-auto mt-12 max-w-5xl rounded-2xl border border-yellow-400/20 bg-[#151824] p-7 text-center sm:p-12">
              <h3 className="text-2xl font-semibold leading-tight sm:text-3xl">Other Companies Make Promises.<span className="mt-2 block text-[#f5cc42]">We Built the Technology to Deliver on Ours.</span></h3>
              <p className={centered + " mt-6 " + body}>BOSai Software℠ was not purchased from a third-party software provider and adapted to our management practices. It was created from decades of actual community association management experience.</p>
              <p className={centered + " mt-4 " + body}>Every operating environment was designed with a purpose: to make management more efficient, boards more informed, homeowners better served and communities better protected.</p>
              <p className="mt-6 text-xl font-semibold text-[#f5cc42]">That is the SPM difference.</p>
            </div>
          </div>
        </section>

        {/* 5. Ease of use */}
        <section className={section}>
          <div className={container}>
            <h2 className={heading}>Sophisticated Technology.<span className="mt-2 block text-[#f5cc42]">Remarkably Simple Experience.</span></h2>
            <p className={centered + " mt-5 " + body}>You don&apos;t need to understand artificial intelligence to benefit from it. You don&apos;t need to become a technology expert to serve on your board.</p>
            <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
              {roles.map((role) => (
                <article key={role.title} className="flex flex-col items-center rounded-2xl border border-white/10 bg-[#151925] p-5 text-center sm:p-7">
                  <Icon name={role.icon} className="h-12 w-12 text-[#f5cc42]" />
                  <h3 className="mt-4 font-semibold text-white sm:text-lg">{role.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{role.description}</p>
                </article>
              ))}
            </div>
            <div className="mx-auto mt-9 max-w-3xl text-center">
              <p className={solutionTitle}>The SPM Solution</p>
              <p className={"mt-3 " + body}>Dedicated operating environments designed around each user&apos;s responsibilities make advanced technology practical, accessible and easy to navigate.</p>
              <p className="mt-5 text-xl font-semibold">We manage the complexity so you don&apos;t have to.</p>
            </div>
          </div>
        </section>

        {/* 6. Video series (V1–V7) */}
        <section id="video-experience" className={section + " scroll-mt-48"}>
          <div className={container}>
            <p className="mb-4 text-center text-xs font-semibold tracking-widest text-[#f5cc42] sm:text-sm">THE SPM / BOSai VIDEO EXPERIENCE</p>
            <h2 className={heading}>See the SPM Difference in Action.</h2>
            <p className={centered + " mt-4 " + body}>Explore our video presentation series and discover what modern community association management looks like.</p>
            <VideoGallery />
            <div className="mx-auto mt-10 max-w-3xl text-center">
              <p className={solutionTitle}>The SPM Solution</p>
              <p className={"mt-3 " + body}>Real technology. Practical applications. Professional management. See for yourself how we bring all three together.</p>
            </div>
          </div>
        </section>

        {/* 7. Invitation */}
        <section className={section + " border-b-0 bg-[radial-gradient(ellipse_at_bottom,rgba(234,179,8,0.10),transparent_65%)]"}>
          <div className={container + " text-center"}>
            <h2 className={heading}>Don&apos;t Just Compare Management Companies.<span className="mt-3 block text-[#f5cc42]">Compare the Management Experience.</span></h2>
            <p className={centered + " mt-6 " + body}>Before your board makes its next management decision, experience what becomes possible when decades of professional expertise, proprietary technology and genuine personal service come together.</p>
            <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-white">Let us show you what the future of community association management looks like — today.</p>
            <div className="mx-auto mt-8 max-w-3xl border-t border-white/10 pt-8">
              <p className={solutionTitle}>The SPM Solution</p>
              <p className="mt-4 text-2xl font-semibold leading-relaxed sm:text-3xl">More Intelligence.<span className="block">Less Complexity.</span><span className="block text-[#f5cc42]">Better Personal Service.</span></p>
              <div className="mt-8 flex flex-col items-center gap-4">
                <a href={DEMO_HREF} className={primaryBtn}>Schedule Your Personal Demonstration</a>
                <div className="flex flex-wrap justify-center gap-3">
                  <a href="/proposal" className={secondaryBtn}>Request a Proposal</a>
                  <a href={PHONE_NUMBER_HREF} className={secondaryBtn}>Call Now</a>
                </div>
              </div>
              <p className="mt-8 text-slate-300">Stoutt Property Management℠</p>
              <p className="mt-1 font-medium text-[#eac34b]">Powered by BOSai Software℠</p>
            </div>
          </div>
        </section>
      </main>
      <StickyMobileCTA />
    </div>
  );
}
