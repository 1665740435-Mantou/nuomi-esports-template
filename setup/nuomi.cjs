// Build once, render separate covers and keep each export in its own folder.
const {bundle}=require('@remotion/bundler');
const {openBrowser, getCompositions, renderMedia, renderStill}=require('@remotion/renderer');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const config=process.argv[3]?path.resolve(process.argv[3]):null;
const inputProps=config?{s:JSON.parse(fs.readFileSync(config,'utf8').replace(/^\uFEFF/,''))}:{};
process.chdir(root);
const mode=process.argv[2]??'all';
if(!['all','proof','stills','movie'].includes(mode))throw Error('Choose all, proof, stills or movie');
const dir=path.join(root,'out','Nuomi',mode==='proof'?'checks':new Date().toISOString().replace(/[:.]/g,'-'));
fs.mkdirSync(dir,{recursive:true});
async function main(){
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'nuomi-bundle-'));
  let browser;
  try{
    const serveUrl=await bundle({entryPoint:path.resolve('src/Nuomi/render.ts'),outDir:temp});
    browser=await openBrowser('chrome');
    const env={serveUrl,puppeteerInstance:browser,inputProps};
    const comps=await getCompositions(serveUrl,{puppeteerInstance:browser,inputProps});
    const s=comps.find(c=>c.id==='Nuomi-News').props.s;
    if(![1,2].includes(s.articles.length)||s.players.length>2)throw Error('Use one or two sources and up to two players.');
    if(typeof s.verified!=='boolean')throw Error('Set verified to true or false.');
    if(!(s.newsAt>0 && s.newsAt+.54<s.recapAt && s.recapAt+.54<s.duration))throw Error('Check the transition times and story duration.');
    const sources=[...s.articles,...s.players.flatMap(p=>p.photo?[p.photo]:[])];
    for(const a of sources){
      if(!Array.isArray(a.masks))throw Error('Provide masks or an empty array.');
      for(const box of [a.head,a.focus,...a.masks].filter(Boolean)){
        const [x,y,w,h]=box;
        if(!(x>=0 && y>=0 && w>0 && h>0 && x+w<=a.width && y+h<=a.height))throw Error('Box outside image '+a.file);
      }
      if(!fs.existsSync(path.resolve('public',a.file)))throw Error('Missing asset '+a.file);
    }
    fs.writeFileSync(path.join(dir,'story.json'),JSON.stringify(s,null,2)+'\n','utf8');
    for(const composition of comps){
      const id=composition.id;
      const options={...env,composition};
      if(id==='Nuomi-News'){
        if(mode==='stills')continue;
        if(mode==='proof'){
          for(const f of [.15,.49,.85]){
            const frame=Math.floor(f*composition.durationInFrames);
            await renderStill({...options,frame,output:path.join(dir,'news-'+frame+'.png'),imageFormat:'png'});
          }
        }else{
          let last=-1;
          await renderMedia({...options,outputLocation:path.join(dir,'nuomi-news.mp4'),codec:'h264',audioCodec:'aac',
            pixelFormat:'yuv420p',crf:15,jpegQuality:96,concurrency:4,x264Preset:'fast',
            onProgress:({progress})=>{const n=Math.floor(progress*10);if(n!==last){last=n;console.log(n*10+'%');}}});
        }
      }else if(mode!=='movie'){
        await renderStill({...options,output:path.join(dir,id+'.png'),imageFormat:'png'});
      }
      console.log(id,composition.width,composition.height);
    }
    console.log(dir);
    if(mode==='all'||mode==='movie'){
      const {spawnSync}=require('node:child_process');
      const check=spawnSync('py',['setup/nuomi-check.py',path.join(dir,'nuomi-news.mp4')],{encoding:'utf8'});
      if(check.error)throw check.error;
      if(check.stdout)fs.writeFileSync(path.join(dir,'frame-check.json'),check.stdout,'utf8');
      if(check.status!==0)throw Error('Video exported. Review the frame report. '+(check.stderr||check.stdout));
      console.log('OK');
    }
  }finally{
    if(browser)await browser.close({silent:true});
    if(path.dirname(temp)===os.tmpdir()&&path.basename(temp).startsWith('nuomi-bundle-'))fs.rmSync(temp,{recursive:true,force:true,maxRetries:4});
  }
}
main().catch(e=>{console.error(e);process.exitCode=1;});
