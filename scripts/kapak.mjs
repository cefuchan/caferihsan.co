import { chromium } from 'playwright';
import sharp from 'sharp';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { parse } from 'yaml';
const slugs = ['dec-crane','vosso-mobilya','dolfin','eniyiseofirmasi','biletopya'];
await mkdir('src/assets/kapaklar',{recursive:true});
const results = {};
let browser;
try {
  if (!process.argv.includes('--offline')) {
    const options = {headless:true,...(process.env.CHROME_PATH ? {executablePath:process.env.CHROME_PATH} : {channel:'chrome'})};
    try { browser = await chromium.launch(options); }
    catch (error) { if (process.env.CHROME_PATH) throw error; browser = await chromium.launch({headless:true}); }
  }
} catch { console.warn('[kapak] Chrome bulunamadı; tipografik kapaklar kullanılacak.'); }
try {
  for (const slug of slugs) {
    const source = await readFile(`src/content/isler/${slug}.md`,'utf8');
    const data = parse(source.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
    const url = data.canli;
    results[slug] = { url: url ?? null, status: url ? 'unavailable' : 'unconfigured' };
    if (!browser || !url) continue;
    let page;
    try {
      const target = new URL(url);
      if (!/^https?:$/.test(target.protocol) || target.username || target.password) throw new Error('Adres geçersiz.');
      page = await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1,reducedMotion:'reduce'});
      const response = await page.goto(url,{waitUntil:'load',timeout:15000});
      if (!response?.ok()) throw new Error('Site erişilemedi.');
      await Promise.race([page.evaluate(()=>document.fonts.ready),new Promise(resolve=>setTimeout(resolve,1500))]);
      const png = await page.screenshot({animations:'disabled',fullPage:false,timeout:8000});
      await sharp(png).webp({quality:84}).toFile(`src/assets/kapaklar/${slug}.webp`);
      results[slug] = {url,status:'captured'};
      console.log(`[kapak] ${slug}: 1440×900 WebP kaydedildi.`);
    } catch { console.warn(`[kapak] ${slug}: site erişilemedi; tipografik kapak.`); }
    finally { await page?.close(); }
  }
} finally { await browser?.close(); }
await writeFile('src/data/kapaklar.json',JSON.stringify(results,null,2)+'\n');
for (const slug of slugs.filter(slug=>!results[slug].url)) console.log(`[kapak] ${slug}: doğrulanmış canlı URL yok; tipografik kapak.`);
