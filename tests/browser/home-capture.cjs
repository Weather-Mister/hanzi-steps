// Visual capture of the home screen and Reading Path on phone and desktop, light and dark.
// Signed-in learner mid-way through Book 1 (Units 1-15 done, one Unit 16 lesson done, practiced today).
// Run after `npm run build:pages`. Screenshots land in test-results/home.
let browser,server;
(async()=>{
 const {chromium}=await import(process.env.HANZI_PLAYWRIGHT?process.env.HANZI_PLAYWRIGHT+'/index.mjs':'playwright');
 const {spawn}=await import('node:child_process');
 const assert=(await import('node:assert/strict')).default;
 const fs=(await import('node:fs')).default;
 const {lessons,books}=await import('../../course/runtime.ts');
 const out='test-results/home';
 fs.mkdirSync(out,{recursive:true});
 server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--config','vite.pages.config.ts','--host','127.0.0.1','--port','4178'],{stdio:'inherit'});
 let serving=false;
 for(let i=0;i<100;i++){try{if((await fetch('http://127.0.0.1:4178/hanzi-steps/')).ok){serving=true;break}}catch{}await new Promise(r=>setTimeout(r,200))}
 assert.ok(serving,'preview did not serve');
 browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 const bookOne=books.find(b=>b.number===1);
 const doneUnits=new Set(bookOne.unitIds.slice(0,15));
 const unit16=bookOne.unitIds[15];
 const now=Date.now();
 const midway=[
  ...lessons.filter(l=>doneUnits.has(l.unitId)),
  lessons.find(l=>l.unitId===unit16),
 ].map((l,i)=>({id:crypto.randomUUID(),lessonId:l.id,index:l.steps.length,independent:3,assisted:1,complete:true,updatedAt:now-(1000*60*60*24*30)+i*1000}));
 const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei'}).format(now);
 const key='account-v1-'+'c'.repeat(64);
 const errors=[];
 async function open({width,height=844,theme,sessions,studyDays}){
  const mobile=width<700;
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:mobile?2:1,isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
  await context.addInitScript(theme=>{localStorage.setItem('hanziSteps.activeUsername','layout_capture');localStorage.setItem('hanziSteps.appearance',theme)},theme);
  await context.route('**://*.supabase.co/**',async route=>{
   const name=route.request().url().split('?')[0].split('/').at(-1);
   let data=[];
   if(name==='hanzi_claim_username')data=key;
   else if(name==='hanzi_read_progress')data={sessions,studyDays};
   else if(name==='hanzi_save_progress')data={saved:true,studyDays};
   else if(name==='hanzi_read_mastered')data={mastered:[]};
   else if(name==='hanzi_read_practice_state')data={states:[],mastery:[]};
   await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(data)});
  });
  const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:4178/hanzi-steps/',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>document.querySelector('.unit-picker-trigger')&&document.querySelector('.path-node:not(:disabled)'));
  await page.waitForTimeout(600);
  return {context,page};
 }
 async function overflow(page){
  return page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1?Array.from(document.querySelectorAll('body *')).filter(e=>{const b=e.getBoundingClientRect();return b.width>0&&(b.left<-1||b.right>innerWidth+1)}).slice(0,8).map(e=>e.className+' '+Math.round(e.getBoundingClientRect().right)):[]);
 }
 const report=[];
 for(const theme of ['light','dark']){
  for(const width of [320,375,390,430,1365]){
   const {context,page}=await open({width,height:width>700?950:844,theme,sessions:midway,studyDays:[today]});
   const tag=`${width}-${theme}`;
   await page.screenshot({path:`${out}/home-${tag}.png`,fullPage:true});
   const wide=await overflow(page);
   if(wide.length)report.push(`overflow home ${tag}: ${wide.join(', ')}`);
   if(width===390||width===1365){
    await page.getByRole('tab',{name:/Characters/}).click();
    await page.waitForTimeout(200);
    await page.screenshot({path:`${out}/characters-${tag}.png`,fullPage:false});
    await page.getByRole('tab',{name:/Learn/}).click();
   }
   if(width!==320){
    await page.getByRole('button',{name:'Practice',exact:true}).click();
    await page.getByRole('button',{name:/Reading Path/}).click();
    const dialog=page.locator('.learning-path-dialog');
    await dialog.waitFor();
    await page.waitForTimeout(400);
    await page.screenshot({path:`${out}/reading-path-${tag}.png`});
    const height=await dialog.evaluate(d=>d.scrollHeight);
    await dialog.evaluate(d=>{d.scrollTop=0});
    await page.waitForTimeout(150);
    await page.screenshot({path:`${out}/reading-path-top-${tag}.png`});
    await dialog.evaluate(d=>{d.scrollTop=Math.round(d.scrollHeight*.32)});
    await page.waitForTimeout(150);
    await page.screenshot({path:`${out}/reading-path-mid-${tag}.png`});
    report.push(`reading path ${tag}: scroll height ${height}px`);
    await page.keyboard.press('Escape');
   }
   await context.close();
  }
  // A brand-new learner on a phone.
  const fresh=await open({width:390,theme,sessions:[],studyDays:[]});
  await fresh.page.screenshot({path:`${out}/home-new-390-${theme}.png`,fullPage:true});
  await fresh.context.close();
 }
 fs.writeFileSync(`${out}/report.txt`,report.join('\n')+'\n');
 console.log(report.join('\n'));
 assert.deepEqual(errors,[]);
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{await browser?.close();server?.kill();});
