// Screenshots of the home Today card and the statistics dashboard, light and dark, mobile and desktop.
let server,browser;
(async()=>{
 const {chromium}=await import(process.env.HANZI_PLAYWRIGHT?`${process.env.HANZI_PLAYWRIGHT}/index.mjs`:'playwright');
 const {spawn}=await import('node:child_process');const fs=(await import('node:fs')).default;
 server=spawn(process.execPath,['node_modules/vite/bin/vite.js','--config','vite.pages.config.ts','--host','127.0.0.1','--port','4179'],{stdio:['ignore','pipe','pipe']});
 for(let i=0;i<150;i++){try{if((await fetch('http://127.0.0.1:4179/hanzi-steps/',{signal:AbortSignal.timeout(1000)})).ok)break}catch{}await new Promise(r=>setTimeout(r,200));}
 browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-gpu','--disable-dev-shm-usage']});
 const {lessons}=await import('../../lib/curriculum.ts');
 const out='test-results/ui-capture';fs.mkdirSync(out,{recursive:true});const errors=[];
 const now=Date.now(),DAY=86400000;
 // 14 lessons finished over the last three days, one lesson half done.
 const rows=lessons.slice(0,14).map((l,i)=>({id:crypto.randomUUID(),lessonId:l.id,index:l.steps.length,independent:l.steps.length-1,assisted:1,complete:true,updatedAt:now-(i<5?2:i<10?1:0)*DAY-i*60000}));
 rows.push({id:crypto.randomUUID(),lessonId:lessons[14].id,index:3,independent:3,assisted:0,complete:false,updatedAt:now-30000});
 for(const theme of ['light','dark'])for(const width of [390,1365]){
  const context=await browser.newContext({viewport:{width,height:width<600?844:900},isMobile:width<600,hasTouch:width<600,reducedMotion:'reduce'});
  await context.addInitScript(([rows,theme])=>{if(!localStorage.getItem('seeded')){localStorage.setItem('hanzi-steps-unsynced-v1-signed-out',JSON.stringify(rows));localStorage.setItem('hanziSteps.appearance',theme);localStorage.setItem('seeded','1')}},[rows,theme]);
  const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:4179/hanzi-steps/',{waitUntil:'domcontentloaded'});
  const tag=`${theme}-${width}`;
  try{
   await page.locator('.today-card').waitFor({timeout:20000});await page.waitForTimeout(800);
   await page.screenshot({path:`${out}/home-${tag}.png`});
   await page.locator('.today-card').screenshot({path:`${out}/today-${tag}.png`});
   await page.getByRole('button',{name:'Statistics'}).click();await page.locator('.statistics-dialog').waitFor();await page.waitForTimeout(600);
   await page.screenshot({path:`${out}/stats-${tag}.png`});
   await page.locator('.statistics-dialog').evaluate(el=>{el.scrollTop=el.scrollHeight});await page.waitForTimeout(300);
   await page.screenshot({path:`${out}/stats-bottom-${tag}.png`});
   await page.keyboard.press('Escape');
  }catch(e){console.error(tag,e.message);await page.screenshot({path:`${out}/failure-${tag}.png`,fullPage:true})}
  await context.close();
 }
 console.log('errors',JSON.stringify(errors));
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{await browser?.close();server?.kill();});
