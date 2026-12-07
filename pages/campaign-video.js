import { useEffect, useRef, useState } from "react";
import Head from "next/head";

const endpoint = "https://www.bosaisoftware.com/api/campaign-video-engagement";
const button = {display:"inline-block",padding:"13px 20px",borderRadius:9,background:"#d4af37",color:"#07132d",fontWeight:700,border:0,cursor:"pointer",textDecoration:"none"};
export default function CampaignVideo() {
  const token = useRef("");
  const session = useRef("");
  const video = useRef(null);
  const lastPlay = useRef(Promise.resolve());
  const [asset,setAsset] = useState(null);
  const [error,setError] = useState("");
  const [sharing,setSharing] = useState(true);
  const sharingRef=useRef(true);
  useEffect(() => {
    if (!token.current) token.current = new URLSearchParams(window.location.search).get("t") || "";
    if (!/^[a-f0-9]{64}$/.test(token.current)) { setError("This video link is invalid."); return; }
    window.history.replaceState(window.history.state,"",window.location.pathname);
    let active=true;
    fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"resolve",token:token.current}),cache:"no-store",referrerPolicy:"no-referrer"})
      .then(async r=>{const x=await r.json();if(!r.ok||!x.videoUrl)throw Error("The presentation could not be loaded.");if(active)setAsset(x);})
      .catch(()=>{if(active)setError("The presentation is temporarily unavailable. Please contact us for a copy.");});
    return ()=>{active=false;};
  },[]);
  function report(event) {
    if (!sharingRef.current) return Promise.resolve();
    if (!session.current) {
      if(event!=="play" && event!=="demo")return Promise.resolve();
      session.current=window.crypto.randomUUID();
    }
    const v=video.current;
    const duration=Number.isFinite(v?.duration)?Math.min(14400,v.duration):0;
    let covered=0;
    if(v?.played) for(let i=0;i<v.played.length;i++) covered+=Math.max(0,v.played.end(i)-v.played.start(i));
    const body=JSON.stringify({action:"report",token:token.current,session:session.current,event,covered:Math.min(duration,covered),duration});
    return fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body,keepalive:true,referrerPolicy:"no-referrer"}).catch(()=>{});
  }
  function startPlayback() {
    if(sharingRef.current) lastPlay.current=report("play");
  }
  function progress(event="progress") { if(sharingRef.current) lastPlay.current.then(()=>report(event)); }
  useEffect(()=>{
    if(!sharing)return;
    const tick=setInterval(()=>{if(video.current&&!video.current.paused&&!video.current.ended)progress();},10000);
    const hidden=()=>{if(document.visibilityState==="hidden")progress();};
    const leave=()=>progress();
    document.addEventListener("visibilitychange",hidden); window.addEventListener("pagehide",leave);
    return ()=>{clearInterval(tick);document.removeEventListener("visibilitychange",hidden);window.removeEventListener("pagehide",leave);};
  },[sharing]);
  function stopSharing() {
    sharingRef.current=false;
    session.current="";
    setSharing(false);
  }
  return <>
    <Head><title>Board Leadership Series | Stoutt Property Management</title><meta name="robots" content="noindex,nofollow"/><meta name="referrer" content="no-referrer"/></Head>
    <main style={{background:"#07132d",minHeight:"100vh",color:"#fff",padding:"36px 20px",fontFamily:"Arial,sans-serif"}}>
      <section style={{maxWidth:960,margin:"auto",textAlign:"center"}}>
        <p style={{color:"#d4af37",letterSpacing:2,fontWeight:700}}>STOUTT PROPERTY MANAGEMENT℠</p>
        <h1 style={{fontSize:"clamp(24px,4vw,40px)",margin:"18px 0"}}>{asset?.videoName||"Board Leadership Series"}</h1>
        {error?<p role="alert">{error}</p>:!asset?<p>Loading presentation…</p>:<> 
          <video ref={video} controls playsInline preload="metadata" src={asset.videoUrl} onPlay={startPlayback} onPause={()=>progress()} onEnded={()=>progress("end")} style={{width:"100%",background:"#000",borderRadius:12}}/>
        </>}
        <div style={{marginTop:26,display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap"}}>
          <a style={button} href="/request-demo" onClick={()=>{if(sharingRef.current)report("demo");}}>Request Your Personalized Demonstration</a>
          <a style={{...button,background:"transparent",color:"#d4af37",border:"1px solid #d4af37"}} href="/">Visit Stoutt Property Management</a>
        </div>
        <p style={{color:"#cbd5e1",marginTop:24}}>Questions? Call <a href="tel:7546004755" style={{color:"#d4af37"}}>(754) 600-4755</a> — just ask Ava to speak to Glenn.</p>
        <footer style={{marginTop:24,fontSize:12,color:"#cbd5e1"}}>
          <details>
            <summary style={{color:"#d4af37",cursor:"pointer"}}>Privacy &amp; viewing activity</summary>
            <p style={{lineHeight:1.5,margin:"8px auto",maxWidth:560}}>Playback and demo-link activity may be associated with your campaign link for internal sales follow-up.</p>
            {sharing?<button type="button" onClick={stopSharing} style={{background:"transparent",color:"#d4af37",border:0,padding:0,fontSize:"inherit",textDecoration:"underline",cursor:"pointer"}}>Turn off activity reporting</button>:<span>Activity reporting is off.</span>}
            {" · "}<a href="/privacy-policy" style={{color:"#d4af37"}}>Privacy policy</a>
          </details>
        </footer>
      </section>
    </main>
  </>;
}
