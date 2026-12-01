import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import sharp from 'sharp';
const folder='reports/content';await mkdir(folder,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
const summary={};
try{
  for(const [name,width,height]of[['desktop',1440,1000],['mobile',390,844]]){
    const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto('http://127.0.0.1:4322/',{waitUntil:'networkidle'});
    const result=await page.evaluate(()=>({bands:document.querySelectorAll('.specialty-band').length,steps:document.querySelectorAll('.process-card').length,deliveries:document.querySelectorAll('[data-active-deliveries] li').length,overflow:document.documentElement.scrollWidth>innerWidth,spacing:getComputedStyle(document.querySelector('.specialty-band')).marginTop,poster:!!document.querySelector('.showreel-status'),frameCount:document.querySelectorAll('.video-managed.has-highlight').length,sticky:document.querySelector('.discipline-workspace').offsetHeight/innerHeight}));
    assert.equal(result.bands,2);assert.equal(result.steps,4);assert.equal(result.deliveries,3);assert(!result.overflow);assert.equal(result.frameCount,1);assert.equal(result.spacing,width===1440?'96px':'48px');if(width===1440)assert.equal(result.sticky,2);
    if(width===1440){await page.locator('[data-workspace-index="2"]').click();await page.waitForFunction(()=>document.querySelector('[data-active-name]').textContent==='Video');assert.equal(await page.locator('[data-active-deliveries] li').count(),3);}
    await page.evaluate(async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=innerHeight*.75){scrollTo(0,y);await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);}scrollTo(0,0);});
    await page.screenshot({path:`${folder}/${name}-full.png`,fullPage:true,animations:'disabled'});
    await page.locator('.specialty-band').first().evaluate(el=>scrollTo(0,el.getBoundingClientRect().top+scrollY-100));
    await page.screenshot({path:`${folder}/${name}.png`,animations:'disabled'});
    assert.deepEqual(errors,[]);summary[name]=result;await page.close();
  }
  const page=await browser.newPage({viewport:{width:1440,height:1000}});
  await page.goto('http://127.0.0.1:4321/isler',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>document.documentElement.dataset.motionReady!==undefined);
  await page.evaluate(async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=700){scrollTo(0,y);await new Promise(requestAnimationFrame);}scrollTo(0,0)});
  await page.waitForLoadState('networkidle');
  await page.locator('.crafted-cover picture img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
  const cards=await page.locator('.crafted-cover').evaluateAll(els=>els.map(el=>({type:el.className,ratio:el.getBoundingClientRect().width/el.getBoundingClientRect().height,image:!!el.querySelector('picture img'),typeCover:!!el.querySelector('.type-cover'),timeline:!!el.querySelector('.cover-timeline')})));
  assert.equal(cards.length,9);assert(cards.every(card=>Math.abs(card.ratio-1.6)<.02));assert(cards.every(card=>card.image||card.typeCover));assert.equal(cards.filter(card=>card.timeline).length,2);
  assert.equal(await page.locator('.draft-cover-label').count(),0);
  await page.screenshot({path:`${folder}/project-covers.png`,fullPage:true,animations:'disabled'});
  summary.covers=cards;const manifest=JSON.parse(await readFile('src/data/kapaklar.json','utf8'));
  for(const [slug,value]of Object.entries(manifest))if(value.status==='captured'){const metadata=await sharp(`src/assets/kapaklar/${slug}.webp`).metadata();assert.equal(metadata.width,1440);assert.equal(metadata.height,900);}
  summary.captures=manifest;await writeFile(`${folder}/verification.json`,JSON.stringify(summary,null,2));console.log(JSON.stringify(summary));
}finally{await browser.close();}
