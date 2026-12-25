import type {Caption} from '@remotion/captions';

// Use source pixels. Include the ears when measuring the head box.
// Omit path for transparent images and omit photo when no verified image is available.
export type Box = [left:number, top:number, width:number, height:number];
export type Source = {
  file:string; width:number; height:number; credit:string; masks:Box[];
};
export type Player = {
  name:string; team:string; role:string;
  photo?: Source & {head:Box; path?:string};
};
export type Story = {
  section:string; date:string; verified:boolean; mark:boolean; newsCover?:boolean;
  cover:[string,string]; deck:string; players:Player[];
  articles:(Source & {focus?:Box; label:string})[];
  recap?:{number:string; unit:string; first:[string,string]; last:[string,string]};
  voice:string; trim:number; duration:number; newsAt:number; recapAt:number;
  captions:Caption[];
};

// Fictional example. No real players or clubs are depicted.
export const story: Story = {
  section:'Scrim report', date:'DEMO', verified:false, mark:true, newsCover:true,
  cover:['MID +','JUNGLE?'], deck:'One scrim. No deal confirmed.', players:[],
  articles:[{file:'demo.svg',width:1000,height:760,credit:'Nuomi / Fictional example',masks:[],label:'One scrim. No deal yet.'}],
  voice:'',trim:0,duration:9,newsAt:3,recapAt:6,
  captions:[
    {text:'Does one scrim mean the duo signed?',startMs:160,endMs:2780,timestampMs:null,confidence:null},
    {text:'The report only mentions a practice set.',startMs:3430,endMs:5720,timestampMs:null,confidence:null},
    {text:'The club has yet to name its starters.',startMs:6420,endMs:8740,timestampMs:null,confidence:null},
  ]
};

