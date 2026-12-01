import { readFile, writeFile } from 'node:fs/promises';
const before = JSON.parse(await readFile('reports/lighthouse/before/summary.json', 'utf8'));
const after = JSON.parse(await readFile('reports/lighthouse/final/summary.json', 'utf8'));
const first = JSON.parse(await readFile('reports/lighthouse/final/ana-sayfa.json', 'utf8'));
const rows = after.map(page => `| ${page.path} | ${page.scores.performance} | ${page.scores.accessibility} | ${page.scores['best-practices']} | ${page.scores.seo} | ${page.metrics['largest-contentful-paint']} | ${page.metrics['cumulative-layout-shift']} |`);
const date = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Istanbul' }).format(new Date(first.fetchTime));
const lines = ['# Aşama 7 — Mobil Lighthouse', '',
  `Ölçüm: ${date} (Europe/Istanbul). Lighthouse ${first.lighthouseVersion}. ${first.environment.hostUserAgent}.`, '',
  'Yerel statik production çıktısı, http://127.0.0.1:4322. Lighthouse’ın varsayılan mobil cihaz/CPU ve simulated Slow 4G ayarları kullanıldı. Bu bir laboratuvar ölçümüdür; gerçek kullanıcı verisi veya canlı hosting ölçümü değildir. Her URL için önce/sonra birer koşu saklandı; ara cila ölçümlerinde CLS ve LCP bulguları incelendi.', '',
  '## Son sonuçlar', '', '| Sayfa | Performans | Erişilebilirlik | En iyi uygulamalar | SEO | LCP | CLS |', '|---|---:|---:|---:|---:|---:|---:|', ...rows, '',
  'Tüm sayfalarda Total Blocking Time 0 ms. Ana sayfa, vaka ve Kod sayfasında LCP 0,8 s; İşler sayfasında 2,0 s. Skorlar tekrarlanan koşularda cihaz yüküne göre değişebilir.', '',
  '## Önce / sonra', '', '| Sayfa | Performans önce → sonra | CLS önce → sonra |', '|---|---:|---:|',
  ...after.map(page => { const old = before.find(item => item.path === page.path); return `| ${page.path} | ${old.scores.performance} → ${page.scores.performance} | ${old.metrics['cumulative-layout-shift']} → ${page.metrics['cumulative-layout-shift']} |`; }), '',
  '## Yapılan iyileştirmeler', '',
  '- Instrument Sans ve JetBrains Mono’nun Latin/Türkçe alt kümeleri erken yükleniyor; logo için gerçek SVG en-boy oranı ayrılıyor. İşler sayfasındaki CLS 0,058 → 0.',
  '- İşler ve statik filtrelerin ilk iki kapak görseli eager/high öncelikli; diğer kartlar lazy kalıyor. Ölçülen İşler LCP’si yine 2,0 s; olmayan bir LCP kazancı raporlanmadı.',
  '- Footer ana sayfa bağlantısının erişilebilir adı görünen sloganı içeriyor; label-content-name-mismatch bulgusu giderildi (yuvarlanmış erişilebilirlik puanı zaten 100’dü).',
  '- Panel hareketleri Observer ile bir kez oynar, tamamlandıktan sonra tekrar başlamaz. Başlangıçta veya çalışma sırasında reduced-motion etkinleşince tüm paneller son durumda kalır; tekrar kapatmak hareket başlatmaz.',
  '- Markdown bağlantıları ve vaka sonuç kaynakları da dört tutamaklı klavye seçim çerçevesi alır.',
  '- Mobil menü cancel/Esc olayı açıkça kapatılır; kapatma olayı aria-expanded, kaydırma kilidi ve açan düğmeye odak dönüşünü birlikte sıfırlar.', '',
  '## Taslak vakanın SEO sonucu', '',
  '`/isler/dec-crane` için SEO 69: Lighthouse’ın is-crawlable denetimi `noindex, follow` nedeniyle başarısız. İçerik hâlâ `taslak: true`; yalnız puanı yükseltmek için indeksleme açılmadı. Gerçek yıl, içerik, görseller ve yayın izni tamamlanıp taslak false olduğunda build noindex’i kaldırır ve vaka sitemap’e girer.', '',
  '## Ham raporlar', '',
  ...['ana-sayfa', 'isler', 'vaka-dec-crane', 'kod'].map(name => `- ${name}: [önce HTML](reports/lighthouse/before/${name}.html), [son HTML](reports/lighthouse/final/${name}.html), [son JSON](reports/lighthouse/final/${name}.json).`), '',
  '## Tekrar çalıştırma', '', '```powershell', 'npm run build', 'npm run preview -- --port 4322', '# Ayrı terminal:', "$env:CHROME_PATH='C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'", 'npm run lighthouse:mobile -- final', 'node scripts/lighthouse-report.mjs', '```', '',
  'Chrome yolu farklıysa CHROME_PATH değişkenini uygun Chrome/Chromium yürütülebilir dosyasına ayarla. Ölçüm bitince yalnız test için açılmış preview sunucusunu kapat.', ''];
await writeFile('LIGHTHOUSE_RAPORU.md', lines.join('\n'));
console.log('LIGHTHOUSE_RAPORU.md üretildi.');
