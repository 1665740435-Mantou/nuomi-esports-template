import {AbsoluteFill, useVideoConfig} from 'remotion';
import {Atmosphere, Brand, fang, pos, Stage, Status, Subject, Viewport, type Framing} from './Art';
import type {Story} from './story';

// Fit the stroked title inside the safe area.
function Title({text,x,y,w,size,angle}:{text:string;x:number;y:number;w:number;size:number;angle:number}){
  const sw=Math.max(19,size*.116);
  if(!/[?!.]$/.test(text)&&w>650)w*=w>1200?.95:.89;
  return <svg style={{...pos(x,y,w,size*1.28),overflow:'visible',rotate:angle+'deg'}} width={w} height={size*1.28}>
    <defs>
      <linearGradient id={'face'+x+y} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#fff554"/><stop offset=".51" stopColor="#ffe522"/><stop offset="1" stopColor="#ffbc06"/>
      </linearGradient>
    </defs>
    <g transform={`translate(${size*.117} 0) skewX(-9)`} fontFamily={fang} fontWeight="900" strokeLinejoin="round"
      fontSize={size} textAnchor="start" letterSpacing={-size*.033}>
      {[.065,.035,0].map((d,i)=><text key={i} x={0} y={size*(.92+d)} textLength={w} lengthAdjust="spacingAndGlyphs"
        stroke={i===2?'#000':'#030309'} strokeWidth={sw} paintOrder="stroke fill"
        fill={i===2?'url(#face'+x+y+')':'black'}>{text}</text>)}
    </g>
  </svg>;
}

function NewsCutting({s,wide}:{s:Story;wide:boolean}){
  const a=s.articles[0];
  const zoom=a.focus;
  const ratio=a.width/a.height;
  const w=wide?688:1260;
  const h=zoom?(wide?455:344):(wide?618:504);
  const iw=Math.min(w,h*ratio), ih=iw/ratio;
  const x=wide?1184:800;
  const y=zoom?(wide?378:304):(wide?465:387);
  return <div style={{...pos(x-iw/2,y-ih/2,iw,ih),boxShadow:'0 0 0 7px white,-15px 19px 0 #f01b4b,0 22px 50px #0b002988',background:'white'}}>
    <Viewport a={a} box={[0,0,iw,ih]}/>
    {zoom&&<div style={{...pos(iw/2-(wide?357:541),ih+28,wide?714:1082,wide?128:141),
      background:'white',boxShadow:'0 0 0 6px #0b0a22,0 14px 20px #16053260',borderLeft:'10px solid #ffdd17'}}>
      <Viewport a={a} box={[9,6,wide?686:1054,wide?116:129]} window={zoom}/>
    </div>}
  </div>;
}

function Deck({text,x,y,w}:{text:string;x:number;y:number;w:number}){
  return <div style={{...pos(x,y,w,76),rotate:'-3deg',transform:'skewX(-11deg)',boxShadow:'-8px 8px 0 #ed1645',
    display:'flex',justifyContent:'center',alignItems:'center',background:'#080816',borderRight:'9px solid #ffe335'}}>
    <span style={{font:'900 '+Math.min(51,Math.round((w-48)/Array.from(text).reduce((n,char)=>n+(/[\u4e00-\u9fff]/.test(char)?1.05:.605),0)))+'px Arial, Arial',whiteSpace:'pre',letterSpacing:0}}>{text}</span>
  </div>;
}

export function Cover({s}:{s:Story}){
  const wide=useVideoConfig().height===900;
  const pair=s.players.length>1;
  const usePost=s.newsCover||!s.players.some(p=>p.photo);
  // Position each aspect ratio separately and redraw faces above the title.
  const left:Framing=wide?(pair?[944,104,495]:[1130,109,565]):(pair?[513,99,555]:[800,103,586]);
  const right:Framing=wide?[1353,158,446]:[1090,128,510];
  function portraits(headOnly:boolean){
    return <>
      {pair&&<Subject p={s.players[1]} at={right} shade="red" headOnly={headOnly}/>}
      <Subject p={s.players[0]} at={left} headOnly={headOnly}/>
    </>;
  }
  return <Stage>
    <Atmosphere cover split={wide?.68:.52}/>
    {!usePost&&portraits(false)}
    <AbsoluteFill style={{background:'linear-gradient(0deg,#0c0d35e0 0%,transparent 29%)'}}/>
    {usePost&&<NewsCutting s={s} wide={wide}/>}
    {wide?<div>
      <Title text={s.cover[0]} x={75} y={142} w={610} size={232} angle={-4}/>
      <Title text={s.cover[1]} x={56} y={384} w={694} size={230} angle={-4}/>
      <Deck text={s.deck} x={68} y={691} w={714}/>
    </div>:<div>
      <Title text={s.cover.join(' ')} x={82} y={674} w={1370} size={253} angle={-3}/>
      <Deck text={s.deck} x={365} y={1011} w={858}/>
    </div>}
    {!usePost&&portraits(true)}
    <Status s={s} cover/>
    <Brand s={s} small/>
  </Stage>;
}

