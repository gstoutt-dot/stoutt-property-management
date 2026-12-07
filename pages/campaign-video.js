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
  const [mode,setMode] = useState("");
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
    if (mode!=="share" || !session.current) return Promise.resolve();
    const v=video.current;
    const duration=Number.isFinite(v?.duration)?Math.min(14400,v.duration):0;
    let covered=0;
    if(v?.played) for(let i=0;i<v.played.length;i++) covered+=Math.max(0,v.played.end(i)-v.played.start(i));
    const body=JSON.stringify({action:"report",token:token.current,session:session.current,event,covered:Math.min(duration,covered),duration});
    return fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body,keepalive:true,referrerPolicy:"no-referrer"}).catch(()=>{});
  }
  function startPlayback() {
    if(mode==="share") lastPlay.current=report("play");
  }
  function progress(event="progress") { if(mode==="share") lastPlay.current.then(()=>report(event)); }
  useEffect(()=>{
    if(mode!=="share")return;
    const tick=setInterval(()=>{if(video.current&&!video.current.paused&&!video.current.ended)progress();},10000);
    const hidden=()=>{if(document.visibilityState==="hidden")progress();};
    const leave=()=>progress();
    document.addEventListener("visibilitychange",hidden); window.addEventListener("pagehide",leave);
    return ()=>{clearInterval(tick);document.removeEventListener("visibilitychange",hidden);window.removeEventListener("pagehide",leave);};
  },[mode]);
  function choose(choice) {
    if(choice==="share") session.current=window.crypto.randomUUID();
    setMode(choice);
  }
  return <>
    <Head><title>Board Leadership Series | Stoutt Property Management</title><meta name="robots" content="noindex,nofollow"/><meta name="referrer" content="no-referrer"/></Head>
    <main style={{background:"#07132d",minHeight:"100vh",color:"#fff",padding:"36px 20px",fontFamily:"Arial,sans-serif"}}>
      <section style={{maxWidth:960,margin:"auto",textAlign:"center"}}>
        <p style={{color:"#d4af37",letterSpacing:2,fontWeight:700}}>STOUTT PROPERTY MANAGEMENT℠</p>
        <h1 style={{fontSize:"clamp(24px,4vw,40px)",margin:"18px 0"}}>{asset?.videoName||"Board Leadership Series"}</h1>
        {error?<p role="alert">{error}</p>:!asset?<p>Loading presentation…</p>:!mode?<div style={{padding:24,border:"1px solid #d4af37",borderRadius:14,margin:"28px auto",maxWidth:660}}>
          <h2>Watch the presentation</h2><p style={{lineHeight:1.7}}>You can watch privately or choose to share playback progress and demo-link activity with Stoutt Property Management and its authorized sales team, associated with the campaign link you received. This helps us tailor follow-up. Both options play the same video.</p>
          <div style={{display:"flex",justifyContent:"center",gap:12,flexWrap:"wrap"}}><button style={button} onClick={()=>choose("private")}>Watch privately</button><button style={button} onClick={()=>choose("share")}>Watch and share activity</button></div>
          <p><a href="/privacy-policy" style={{color:"#d4af37"}}>Privacy policy</a></p>
        </div>:<>
          <video ref={video} controls playsInline preload="metadata" src={asset.videoUrl} onPlay={startPlayback} onPause={()=>progress()} onEnded={()=>progress("end")} style={{width:"100%",background:"#000",borderRadius:12}}/>
          <p style={{color:"#cbd5e1"}}>{mode==="share"?"Playback activity sharing is on.":"Private viewing — playback activity is not reported."}</p>
          {mode==="share"&&<button onClick={()=>{video.current?.pause();session.current="";setMode("private");}} style={{background:"transparent",color:"#d4af37",border:0,textDecoration:"underline",cursor:"pointer"}}>Stop sharing activity</button>}
        </>}
        <div style={{marginTop:26,display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap"}}>
          <a style={button} href="/request-demo" onClick={()=>{if(mode==="share")report("demo");}}>Request Your Personalized Demonstration</a>
          <a style={{...button,background:"transparent",color:"#d4af37",border:"1px solid #d4af37"}} href="/">Visit Stoutt Property Management</a>
        </div>
        <p style={{color:"#cbd5e1",marginTop:24}}>Questions? Call <a href="tel:7546004755" style={{color:"#d4af37"}}>(754) 600-4755</a> — just ask Ava to speak to Glenn.</p>
      </section>
    </main>
  </>;
}
