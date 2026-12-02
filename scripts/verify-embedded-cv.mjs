import assert from 'node:assert/strict';
import {readFile,readdir,mkdir,writeFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
const read=path=>readFile(path,'utf8');
const html=await read('dist/gomuluyazilim/index.html');
assert(html.includes('<meta name="robots" content="noindex, nofollow">'));
assert(html.includes('rel="canonical" href="https://caferihsan.co/gomuluyazilim"'));
assert(!html.includes('TODO')&&!html.includes('~10 kat'));
assert.equal((html.match(/class="panel embedded-project"/g)||[]).length,3);
assert.equal((html.match(/>Planlandı<\/span>/g)||[]).length,3);
assert(!html.includes('GitHub reposu'));
assert.equal(html.includes('CV’yi indir (PDF)'),existsSync('public/cv/cafer-ihsan-arpaci-gomulu-cv.pdf'));
assert(!html.includes('href="/cv/cafer-ihsan-arpaci-cv.pdf"'));
for(const path of ['dist/sitemap-0.xml','dist/llms.txt','public/llms.txt'])assert(!(await read(path)).includes('gomuluyazilim'),path);
async function checkLinks(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const path=`${dir}/${entry.name}`;if(entry.isDirectory())await checkLinks(path);else if(entry.name.endsWith('.html'))assert(!/<a\b[^>]*href="[^"#]*\/gomuluyazilim\/?(?:["?#])/.test(await read(path)),path);}}
await checkLinks('dist');
const folder='reports/embedded-cv';await mkdir(folder,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});const results={};
try{
  for(const [name,width,height,theme]of [['desktop',1440,1000,'light'],['mobile',390,844,'light'],['dark',1440,1000,'dark']]){
    const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.addInitScript(theme=>localStorage.setItem('caferihsan-theme',theme),theme);
    await page.goto('http://127.0.0.1:4322/gomuluyazilim',{waitUntil:'networkidle'});
    assert.equal(await page.locator('.embedded-project').count(),3);
    assert(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
    assert.equal(await page.locator('.embedded-actions a').count(),existsSync('public/cv/cafer-ihsan-arpaci-gomulu-cv.pdf')?3:2);
    await page.screenshot({path:`${folder}/${name}.png`,animations:'disabled'});
    await page.screenshot({path:`${folder}/${name}-full.png`,fullPage:true,animations:'disabled'});
    if(name==='desktop'){
      await page.pdf({path:`${folder}/a4-print.pdf`,format:'A4',preferCSSPageSize:true,printBackground:false});
      await page.emulateMedia({media:'print'});
      results.print=await page.evaluate(()=>({header:getComputedStyle(document.querySelector('body>header')).display,footer:getComputedStyle(document.querySelector('body>footer')).display,actions:getComputedStyle(document.querySelector('.embedded-actions')).display,background:getComputedStyle(document.body).backgroundColor}));
      assert.equal(results.print.header,'none');assert.equal(results.print.footer,'none');assert.equal(results.print.actions,'none');assert.equal(results.print.background,'rgb(255, 255, 255)');
    }
    assert.deepEqual(errors,[]);results[name]={width,theme,overflow:false,errors};await page.close();
  }
  const page=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
  await page.goto('http://127.0.0.1:4322/gomuluyazilim',{waitUntil:'networkidle'});
  assert(await page.locator('h1').isVisible());assert.equal(await page.locator('.embedded-project').count(),3);assert.equal(await page.locator('.reveal-pending').count(),0);await page.close();
  const dev=await fetch('http://127.0.0.1:4321/gomuluyazilim');assert.equal(dev.status,200);assert((await dev.text()).includes('TODO: Dec Crane'));
  results.discoverability='noindex/nofollow, self canonical; no navigation/sitemap/llms links';results.noJS=true;results.devTodo=true;
  await writeFile(`${folder}/verification.json`,JSON.stringify(results,null,2));console.log(JSON.stringify(results));
}finally{await browser.close();}
