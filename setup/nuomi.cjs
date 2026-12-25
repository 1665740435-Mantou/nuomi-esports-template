// Build once, render separate covers and keep each export in its own folder.
const {validate}=require('./validate.cjs');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const mode=process.argv[2]??'all';
async function main(){
  if(!['check','all','proof','stills','movie'].includes(mode))throw Error('Choose check, all, proof, stills or movie');
  const s=process.argv[3]
    ? JSON.parse(fs.readFileSync(path.resolve(process.argv[3]),'utf8').replace(/^\uFEFF/,''))
    : require('../src/Nuomi/story.ts').story;
  const report=validate(s,path.join(root,'public'));
  if(mode==='check'){console.log(JSON.stringify(report));return;}
  const inputProps={s};
  const {bundle}=require('@remotion/bundler');
  const {openBrowser,getCompositions,renderMedia,renderStill}=require('@remotion/renderer');
  process.chdir(root);
  const dir=path.join(root,'out','Nuomi',mode==='proof'?'checks':new Date().toISOString().replace(/[:.]/g,'-'));
  fs.mkdirSync(dir,{recursive:true});
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'nuomi-bundle-'));
  let browser;
  try{
    const serveUrl=await bundle({entryPoint:path.resolve('src/Nuomi/render.ts'),outDir:temp});
    browser=await openBrowser('chrome');
    const env={serveUrl,puppeteerInstance:browser,inputProps};
    const comps=await getCompositions(serveUrl,{puppeteerInstance:browser,inputProps});
    if(comps.find(c=>c.id==='Nuomi-News')?.durationInFrames!==report.frames)throw Error('Story length mismatch');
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
      const check=spawnSync(process.env.NUOMI_PYTHON || (process.platform==='win32'?'py':'python3'),['setup/nuomi-check.py',path.join(dir,'nuomi-news.mp4')],{encoding:'utf8'});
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
