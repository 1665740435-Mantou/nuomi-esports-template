import {type CSSProperties, type ReactNode} from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Box,Player,Source,Story} from './story';

export const font = '"Arial", sans-serif';
export const fang = 'Impact, "Arial Black", sans-serif';
export const condensed = 'Impact, "Arial Black", sans-serif';
export const pos = (left:number,top:number,width?:number,height?:number):CSSProperties=>({position:'absolute',left,top,width,height});
const svgImage=(w:number,h:number,s:string)=>'url("data:image/svg+xml;charset=utf-8,'+encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+s+'</svg>')+'")';

// Use installed fonts and allow fallback.
export function Stage({children}:{children:ReactNode}){
  return <AbsoluteFill style={{background:'#0a1038',color:'white',overflow:'hidden',fontFamily:font}}>{children}</AbsoluteFill>;
}

// Position the repeating letters by absolute frame number.
const stamp=svgImage(352,264,`
<defs><filter id="fog" x="-15%" y="-50%" width="130%" height="200%"><feGaussianBlur stdDeviation="1.8"/></filter></defs>
<g fill="none" stroke="white" filter="url(#fog)" transform="translate(15 14) skewX(-10)">
  <rect x="22" y="3" width="220" height="98" rx="15" stroke-width="5"/>
  <rect x="31" y="12" width="202" height="80" rx="8" stroke-width="2.5"/>
  <path stroke-width="4" d="M46 30h19M46 74h19M199 30h19M199 74h19"/>
  <path fill="white" stroke="none" d="M49 52l7-8 7 8-7 8z M201 52l7-8 7 8-7 8z
  M78 22h17v46h19v14H78Z M158 22h17v46h19v14H158Z"/>
  <rect x="123" y="28" width="24" height="47" rx="11" stroke-width="15"/>
  <path stroke-width="7" d="M285 52h28m-14-14v28"/>
</g>`);
const scatter=svgImage(14,14,'<circle cx="4" cy="4" r="2.2" fill="#fff"/>');

function Stamps({cover}:{cover:boolean}){
  const f=useCurrentFrame();
  const {fps}=useVideoConfig();
  return <div style={{...pos(-530,-590,3100,2400),rotate:'-16deg',opacity:cover?.15:.165,mixBlendMode:'screen'}}>
    {[0,1].map(i=><div key={i} style={{...pos(i*160,i*184,3800,2600),backgroundImage:stamp,
      backgroundSize:'416px 368px',backgroundRepeat:'repeat',backgroundPosition:'0 0',
      backgroundOrigin:'border-box',transform:'translate3d('+((i?-1:1)*(f/fps*(i?37:64)%416)-420)+'px,0,0)'}}/>)}
  </div>;
}
export function Atmosphere({cover=false,split=.52}:{cover?:boolean;split?:number}){
  const {width,height}=useVideoConfig();
  const x=width*split;
  return <AbsoluteFill style={{overflow:'hidden',background:`
    radial-gradient(ellipse 60% 82% at 8% 36%,#074aff 0%,#123cda 32%,transparent 80%),
    radial-gradient(ellipse 40% 85% at 99% 44%,#ff1731 0%,#ee1035 38%,transparent 89%),
    radial-gradient(ellipse 56% 90% at 59% 20%,#963bff 0%,#5326ca 45%,transparent 88%), #0c124c`}}>
    <div style={{...pos(x-100,-80,width, height+170),transform:'skewX(-19deg)',background:'linear-gradient(96deg,#260c72aa,#832dee70 20%,#f4074455 53%,transparent)'}}/>
    <AbsoluteFill style={{background:'radial-gradient(ellipse 43% 56% at '+split*100+'% 46%, #b78aff70, transparent 84%)'}}/>
    <Stamps cover={cover}/>
    <AbsoluteFill style={{backgroundImage:scatter,opacity:.35,maskImage:'radial-gradient(ellipse 46% 76% at 0% 90%,black,transparent 84%),radial-gradient(ellipse 30% 55% at 100% 0%,black,transparent 80%)'}}/>
    <div style={{...pos(x,-460,900,height+950),transform:'skewX(-24deg)'}}>
      {[[-195,3,.32],[-176,15,.32],[-144,55,.28],[-75,1,.44],[-12,8,.82],[7,2,.7],[32,120,.22],[475,4,.38],[503,24,.18]].map(([left,w,opacity],i)=>
        <div key={i} style={{...pos(left,0,w,height+950),opacity,background:'linear-gradient(180deg,transparent 3%,white 41%,#a4e7ff 70%,transparent 97%)'}}/>)}
    </div>
    <div style={{...pos(-300,height*.62,width+800,210),rotate:'-17deg',background:'linear-gradient(180deg,transparent,#72acff44 46%,#f7f5ff99 52%,#650eee33 53%,transparent 66%)',mixBlendMode:'screen'}}/>
    <AbsoluteFill style={{background:'linear-gradient(to bottom,#0a0c3944, transparent 19%, transparent 54%,#070521cc 105%)'}}/>
  </AbsoluteFill>;
}

export function Brand({s,small=false}:{s:Story;small?:boolean}){
  if(!s.mark)return null;
  return <div style={{...pos(small?48:70,small?39:49),display:'flex',alignItems:'center',gap:15,
    filter:'drop-shadow(0 3px 8px #08062377)',scale:small?'.91':'1',transformOrigin:'left top'}}>
    <svg width="73" height="66" viewBox="0 0 76 68">
      <path fill="white" d="M3 39C3 17 18 4 38 4s35 14 35 35C73 55 60 63 38 63S3 55 3 39Z"/>
      <g fill="#0d1347"><ellipse cx="26" cy="31" rx="3.4" ry="5"/><ellipse cx="50" cy="31" rx="3.4" ry="5"/></g>
      <g fill="#ff8092"><ellipse cx="17" cy="41" rx="6" ry="3.3"/><ellipse cx="59" cy="41" rx="6" ry="3.3"/></g>
      <path fill="none" d="M32 41q6 8 12 0" stroke="#0d1347" strokeWidth="3.2" strokeLinecap="round"/>
    </svg>
    <div style={{fontFamily:fang,fontWeight:900,fontSize:39,letterSpacing:1,transform:'skewX(-8deg)'}}>NUOMI</div>
  </div>;
}
export function Status({s,cover=false}:{s:Story;cover?:boolean}){
  return <div style={{position:'absolute',top:cover?48:58,right:cover?58:81,display:'flex',alignItems:'center',gap:17,
    fontWeight:800,transform:'skewX(-9deg)',filter:'drop-shadow(0 3px 6px #10103e55)'}}>
    <div style={{fontFamily:condensed,letterSpacing:2,fontSize:cover?32:34}}>{s.date}</div>
    <div style={{fontSize:cover?32:33,lineHeight:1.35,padding:'4px 19px 6px',background:s.verified?'#130d32':'#e50027',
      borderLeft:'7px solid '+(s.verified?'#ff2858':'#ffe34c')}}>{s.verified?s.section:'UNCONFIRMED'}</div>
  </div>;
}

// Use the same opaque source-space masks on all crops and zooms.
export function Original({a}:{a:Source}){
  return <div style={{...pos(0,0,a.width,a.height),overflow:'hidden'}}>
    <Img src={staticFile(a.file)} style={{...pos(0,0,a.width,a.height)}}/>
    {a.masks.map(([x,y,w,h],i)=><div key={i} style={{...pos(x-2,y-2,w+4,h+4),overflow:'hidden',background:'#242744'}}>
      <Img src={staticFile(a.file)} style={{...pos(2-x,2-y,a.width,a.height),filter:'blur('+Math.max(20,h*.65)+'px)',opacity:.58}}/>
    </div>)}
  </div>;
}
export type Framing = [centerX:number,hairY:number,headHeight:number];
export function Subject({p,at,headOnly=false,shade='blue'}:{p:Player;at:Framing;headOnly?:boolean;shade?:'blue'|'red'}){
  const [cx,top,height]=at;
  const a=p.photo;
  if(!a)return headOnly?null:<div style={{...pos(cx-235,top+height*.4,470),textAlign:'center',background:'#130e39',padding:'12px 0',fontFamily:condensed,fontSize:84}}>{p.name}</div>;
  const [x,y,w,h]=a.head;
  const scale=height/h;
  return <div style={{...pos(cx-(x+w/2)*scale,top-y*scale,a.width,a.height),transformOrigin:'0 0',scale:String(scale),
    clipPath:headOnly?'inset('+Math.max(0,y-6)+'px '+Math.max(0,a.width-x-w-5)+'px '+(a.height-y-h-5)+'px '+(x-5)+'px)':undefined,
    filter:headOnly?undefined:'drop-shadow('+(shade==='red'?2.2:-2.2)+'px 1px 0px '+(shade==='red'?'#ff8da1':'#8ceaff')+') drop-shadow(0 6px 10px #09042877)'}}>
      <div style={{...pos(0,0,a.width,a.height),clipPath:a.path?'path("'+a.path.replace(/\s+/g,' ')+'")':undefined}}><Original a={a}/></div>
  </div>;
}

export function Viewport({a,box,window:crop}:{a:Source;box:Box;window?:Box}){
  const [x,y,w,h]=box;
  const [u,v,sw,sh]=crop??[0,0,a.width,a.height];
  const k=Math.min(w/sw,h/sh);
  return <div style={{...pos(x+(w-sw*k)/2,y+(h-sh*k)/2,sw*k,sh*k),overflow:'hidden'}}>
    <div style={{...pos(-u*k,-v*k,a.width,a.height),transformOrigin:'0 0',scale:String(k)}}><Original a={a}/></div>
  </div>;
}
