import {AbsoluteFill,Audio,Easing,interpolate,Sequence,useCurrentFrame,useVideoConfig,staticFile} from 'remotion';
import type {ReactNode} from 'react';
import {Atmosphere,Brand,condensed,fang,pos,Stage,Status,Subject,Viewport} from './Art';
import type {Box,Story} from './story';

const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
const glide=Easing.bezier(.22,.85,.24,1);
const smooth=Easing.bezier(.45,0,.24,1);
const progress=(t:number,at:number,duration:number,easing=glide)=>interpolate(t,[at,at+duration],[0,1],{...clamp,easing});
function useSeconds(){return useCurrentFrame()/useVideoConfig().fps;}
const yellow='#ffea37';

// Keep one continuous backdrop and share the wipe coordinates with the clipping edge.
function Reveal({children,from,until}:{children:ReactNode;from?:number;until?:number}){
  const t=useSeconds();
  const {fps}=useVideoConfig();
  const edge=(at:number)=>-380+2680*progress(t,Math.round(at*fps)/fps,.54,smooth);
  const a=from===undefined?2300:edge(from);
  const b=until===undefined?-380:edge(until);
  if(a<=-380||b>=2300)return null;
  return <AbsoluteFill style={{clipPath:`polygon(${b+185}px 0,${a+185}px 0,${a-185}px 1080px,${b-185}px 1080px)`}}>{children}</AbsoluteFill>;
}
function Slash(){
  const t=useSeconds();
  const x=-380+2680*progress(t,0,.54,smooth);
  return <div style={{...pos(x-64,-2,128,1084),transform:'skewX(-18.91deg)',
    background:'linear-gradient(90deg,#56f4ff00,#2752ff 18%,#8d42ff 51%,#ff3458 51%,#ff3458 77%,#fff 77%,#fff 84%,transparent 84%)'}}>
    <div style={{...pos(148,0,5,1084),background:'#ffdb23'}}/>
    <div style={{...pos(-28,0,4,1084),background:'#ffffffce'}}/>
  </div>;
}

function Opener({s}:{s:Story}){
  const t=useSeconds();
  const pair=s.players.length>1;
  if(s.players.every(p=>!p.photo))return <>
    <Viewport a={s.articles[0]} box={[112,150,832,714]}/>
    <div style={{...pos(1044,390,766),fontFamily:fang,fontWeight:900,fontSize:76,lineHeight:1.25}}>{s.articles[0].label}</div>
  </>;
  return <>
    {s.players.map((p,i)=>{
      const x=pair?(i?1397:540):960;
      const color=i?'#ff1941':'#1849ff';
      const n=progress(t,i*.105,.49), bar=progress(t,.17+i*.105,.48);
      const detail=progress(t,.36+i*.105,.42);
      const width=Math.max(410,p.name.length*66+155);
      return <div key={i}>
        <Subject p={p} at={[x,111,541]} shade={i?'red':'blue'}/>
        <div style={{...pos(x-width/2,681,width,162),transform:'skewX(-11deg)',translate:(i?1:-1)*52*(1-n)+'px 0',opacity:n}}>
          <div style={{...pos(-16,15,width+26,122),background:color,scale:n+' 1',transformOrigin:'left'}}/>
          <div style={{...pos(0,0,width,124),background:'#090b24',borderLeft:'9px solid '+(i?'#ffa991':'#76eaff'),
            overflow:'hidden',clipPath:'inset(0 '+(1-n)*100+'% 0 0)',display:'flex',alignItems:'center',justifyContent:'center',gap:30}}>
            <span style={{fontFamily:condensed,fontSize:99,lineHeight:1,letterSpacing:2,translate:'0 '+(1-bar)*78+'px'}}>{p.name}</span>
            <span style={{fontFamily:fang,fontWeight:900,fontSize:42,opacity:bar,translate:'0 '+(1-bar)*34+'px'}}>{p.role}</span>
          </div>
          <div style={{...pos(width-175,103,189,64),background:'#fff',color:'#0c1038',textAlign:'center',font:'48px '+condensed,
            letterSpacing:3,lineHeight:'64px',opacity:detail,translate:'0 '+(1-detail)*24+'px'}}>{p.team}</div>
        </div>
      </div>;
    })}
  </>;
}
function SourcePanel({s,index,box}:{s:Story;index:number;box:Box}){
  const t=useSeconds()-s.newsAt;
  const a=s.articles[index];
  const [x,y,w,h]=box;
  const fit=Math.min(w/a.width,h/a.height);
  const iw=a.width*fit, ih=a.height*fit;
  const show=progress(t,.02+index*.10,.45);
  const cue=progress(t,index?1.4:.37,.52);
  const color=index?'#ff2859':'#4fdaff';
  return <div style={{...pos(x+(w-iw)/2,y+(h-ih)/2,iw,ih),opacity:show,translate:'0 '+(1-show)*32+'px'}}>
    <div style={{...pos(-5,-5,iw+10,ih+10),background:'white',boxShadow:'0 18px 38px #070221aa'}}/>
    <Viewport a={a} box={[0,0,iw,ih]}/>
    <div style={{...pos(-5,ih+5,iw+10,77),background:'#090a26',display:'flex',alignItems:'center',gap:17,paddingLeft:22,
      boxSizing:'border-box',fontSize:Math.min(33,iw/(a.credit.length+1.7)),fontWeight:700}}>
      <i style={{width:8,height:31,background:color}}/>{a.credit}
    </div>
    <div style={{...pos(-5,ih+79,iw+10,7),background:color,scale:cue+' 1',transformOrigin:'left'}}/>
  </div>;
}
function Articles({s}:{s:Story}){
  const t=useSeconds()-s.newsAt;
  const a=s.articles[0];
  const zoom=progress(t,.36,.62,smooth);
  const ch=a.focus?Math.min(318,760*a.focus[3]/a.focus[2]):0;
  const offset=490-ch/2;
  return <>
    <AbsoluteFill style={{background:'linear-gradient(100deg,#050a3e70,#10002755 60%,#1c001550)'}}/>
    {s.articles.length===2?<Results s={s}/>:<>
      <SourcePanel s={s} index={0} box={[96,161,855,655]}/>
      <div style={{...pos(1010,a.focus?offset-143:400,810),fontFamily:fang,fontWeight:900,fontSize:Math.min(78,1680/a.label.length),lineHeight:1.15}}>{a.label}</div>
      {a.focus&&<div style={{...pos(1010,offset,790,ch+36),background:'white',boxShadow:'-10px 10px 0 #6844ff',opacity:zoom,
        translate:'0 '+24*(1-zoom)+'px'}}>
        <Viewport a={a} box={[15,18,760,ch]} window={a.focus}/>
        <div style={{...pos(0,ch+33,790,7),background:yellow,scale:progress(t,1,.5)+' 1',transformOrigin:'left'}}/>
      </div>}
    </>}
  </>;
}
function Results({s}:{s:Story}){
  const t=useSeconds()-s.newsAt;
  const reverse=s.articles[0].width/s.articles[0].height<s.articles[1].width/s.articles[1].height;
  const a=reverse?1:0;
  const b=1-a;
  return <>
    <SourcePanel s={s} index={a} box={[136,239,1024,576]}/>
    <SourcePanel s={s} index={b} box={[1270,140,495,675]}/>
    <div style={{...pos(134,134,1070,78),display:'flex',alignItems:'center',gap:29,transform:'skewX(-7deg)'}}>
      {[a,b].map(i=><div key={i} style={{fontFamily:fang,fontWeight:900,fontSize:51,whiteSpace:'nowrap',opacity:progress(t,.09,.29),
        borderLeft:'9px solid '+(i?'#ff305c':'#35e7ff'),paddingLeft:20,
        color:'white',translate:'0 '+(1-progress(t,.13+.08*i,.4))*14+'px'}}>{s.articles[i].label}</div>)}
    </div>
  </>;
}
function Recap({s}:{s:Story}){
  const t=useSeconds()-s.recapAt;
  const r=s.recap;
  if(!r?.number){
    const a=s.articles[0];
    const p=progress(t,.2,.48);
    return <>
      <Viewport a={a} box={[110,160,865,681]}/>
      <div style={{...pos(1050,323,733),opacity:p,translate:'0 '+24*(1-p)+'px'}}>
        <div style={{fontFamily:fang,fontWeight:900,fontSize:Math.min(78,1680/a.label.length),lineHeight:1.28}}>{a.label}</div>
        <div style={{fontSize:38,borderLeft:'6px solid '+yellow,paddingLeft:24,marginTop:36}}>{a.credit}</div>
      </div>
    </>;
  }
  const n=progress(t,.12,.57),line=progress(t,.58,.74,smooth);
  return <>
    {s.players[0]?.photo?<Subject p={s.players[0]} at={[491,103,614]}/>:<Viewport a={s.articles[0]} box={[109,147,794,733]}/>}
    <div style={{...pos(928,143,880,680),transform:'skewX(-6deg)'}}>
      <div style={{...pos(0,0,815,403),display:'flex',alignItems:'baseline',justifyContent:'center',lineHeight:1,
        color:yellow,opacity:n,translate:'0 '+(1-n)*52+'px',filter:'drop-shadow(9px 11px 0 #0e0734)'}}>
        <span style={{fontFamily:condensed,fontSize:411}}>{r.number}</span>
        <span style={{fontFamily:fang,fontWeight:900,fontSize:200,marginLeft:26}}>{r.unit}</span>
      </div>
      <div style={{...pos(153,514,525,5),background:'#ffffff55'}}/>
      <div style={{...pos(153,514,525,5),background:yellow,scale:line+' 1',transformOrigin:'left'}}/>
      {[r.first,r.last].map(([date,description],i)=>{
        const p=progress(t,i?1.12:.31,.43);
        return <div key={date} style={{...pos(i?485:-40,423,390,280),textAlign:'center',opacity:p,translate:'0 '+(1-p)*20+'px'}}>
          <div style={{fontFamily:condensed,fontSize:64,letterSpacing:3}}>{date}</div>
          <div style={{...pos(182,81,24,24),background:yellow,rotate:'45deg',boxShadow:'0 0 0 6px #261975'}}/>
          <div style={{...pos(0,129,390),fontFamily:fang,fontWeight:900,fontSize:62}}>{description}</div>
        </div>;
      })}
    </div>
  </>;
}

function Captions({s}:{s:Story}){
  const ms=useSeconds()*1000;
  const c=s.captions.find(c=>c.startMs<=ms&&c.endMs>ms);
  if(!c)return null;
  const p=progress(ms,c.startMs,105);
  const out=progress(ms,c.endMs-82,82);
  return <div style={{...pos(0,936,1920,86),display:'flex',justifyContent:'center',alignItems:'center',opacity:Math.min(.4+.6*p,1-.7*out),
    translate:'0 '+(7*(1-p)-4*out)+'px'}}>
    <div style={{position:'relative',whiteSpace:'pre',background:'#0a0d28f0',borderLeft:'7px solid #ffdc2d',borderRadius:8,
      fontWeight:800,fontSize:Math.min(48,Math.floor(2280/c.text.length)),lineHeight:1.26,padding:'10px 27px 13px',boxShadow:'0 5px 18px #03031c55'}}>{c.text}</div>
  </div>;
}
export function News({s}:{s:Story}){
  const {fps}=useVideoConfig();
  const frames=(t:number)=>Math.round(t*fps);
  return <Stage>
    <Atmosphere/>
    <Reveal until={s.newsAt}><Opener s={s}/></Reveal>
    <Reveal from={s.newsAt} until={s.recapAt}><Articles s={s}/></Reveal>
    <Reveal from={s.recapAt}><Recap s={s}/></Reveal>
    <Sequence name="Source reveal" from={frames(s.newsAt)} durationInFrames={frames(.54)}><Slash/></Sequence>
    <Sequence name="Recap" from={frames(s.recapAt)} durationInFrames={frames(.54)}><Slash/></Sequence>
    <Brand s={s}/><Status s={s}/>
    <Captions s={s}/>
    {s.voice&&<Audio src={staticFile(s.voice)} trimBefore={frames(s.trim)}/>}
  </Stage>;
}

