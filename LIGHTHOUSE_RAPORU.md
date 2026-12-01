# Aşama 7 — Mobil Lighthouse

Ölçüm: 1 Aralık 2026 13:19 (Europe/Istanbul). Lighthouse 13.6.0. Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/158.0.0.0 Safari/537.36.

Yerel statik production çıktısı, http://127.0.0.1:4322. Lighthouse’ın varsayılan mobil cihaz/CPU ve simulated Slow 4G ayarları kullanıldı. Bu bir laboratuvar ölçümüdür; gerçek kullanıcı verisi veya canlı hosting ölçümü değildir. Her URL için önce/sonra birer koşu saklandı; ara cila ölçümlerinde CLS ve LCP bulguları incelendi.

## Son sonuçlar

| Sayfa | Performans | Erişilebilirlik | En iyi uygulamalar | SEO | LCP | CLS |
|---|---:|---:|---:|---:|---:|---:|
| / | 100 | 100 | 100 | 100 | 0.8 s | 0 |
| /isler | 99 | 100 | 100 | 100 | 2.0 s | 0 |
| /isler/dec-crane | 100 | 100 | 100 | 69 | 0.8 s | 0 |
| /kod | 100 | 100 | 100 | 100 | 0.8 s | 0 |

Tüm sayfalarda Total Blocking Time 0 ms. Ana sayfa, vaka ve Kod sayfasında LCP 0,8 s; İşler sayfasında 2,0 s. Skorlar tekrarlanan koşularda cihaz yüküne göre değişebilir.

## Önce / sonra

| Sayfa | Performans önce → sonra | CLS önce → sonra |
|---|---:|---:|
| / | 100 → 100 | 0 → 0 |
| /isler | 99 → 99 | 0.058 → 0 |
| /isler/dec-crane | 100 → 100 | 0 → 0 |
| /kod | 100 → 100 | 0 → 0 |

## Yapılan iyileştirmeler

- Instrument Sans ve JetBrains Mono’nun Latin/Türkçe alt kümeleri erken yükleniyor; logo için gerçek SVG en-boy oranı ayrılıyor. İşler sayfasındaki CLS 0,058 → 0.
- İşler ve statik filtrelerin ilk iki kapak görseli eager/high öncelikli; diğer kartlar lazy kalıyor. Ölçülen İşler LCP’si yine 2,0 s; olmayan bir LCP kazancı raporlanmadı.
- Footer ana sayfa bağlantısının erişilebilir adı görünen sloganı içeriyor; label-content-name-mismatch bulgusu giderildi (yuvarlanmış erişilebilirlik puanı zaten 100’dü).
- Panel hareketleri Observer ile bir kez oynar, tamamlandıktan sonra tekrar başlamaz. Başlangıçta veya çalışma sırasında reduced-motion etkinleşince tüm paneller son durumda kalır; tekrar kapatmak hareket başlatmaz.
- Markdown bağlantıları ve vaka sonuç kaynakları da dört tutamaklı klavye seçim çerçevesi alır.
- Mobil menü cancel/Esc olayı açıkça kapatılır; kapatma olayı aria-expanded, kaydırma kilidi ve açan düğmeye odak dönüşünü birlikte sıfırlar.

## Taslak vakanın SEO sonucu

`/isler/dec-crane` için SEO 69: Lighthouse’ın is-crawlable denetimi `noindex, follow` nedeniyle başarısız. İçerik hâlâ `taslak: true`; yalnız puanı yükseltmek için indeksleme açılmadı. Gerçek yıl, içerik, görseller ve yayın izni tamamlanıp taslak false olduğunda build noindex’i kaldırır ve vaka sitemap’e girer.

## Ham raporlar

- ana-sayfa: [önce HTML](reports/lighthouse/before/ana-sayfa.html), [son HTML](reports/lighthouse/final/ana-sayfa.html), [son JSON](reports/lighthouse/final/ana-sayfa.json).
- isler: [önce HTML](reports/lighthouse/before/isler.html), [son HTML](reports/lighthouse/final/isler.html), [son JSON](reports/lighthouse/final/isler.json).
- vaka-dec-crane: [önce HTML](reports/lighthouse/before/vaka-dec-crane.html), [son HTML](reports/lighthouse/final/vaka-dec-crane.html), [son JSON](reports/lighthouse/final/vaka-dec-crane.json).
- kod: [önce HTML](reports/lighthouse/before/kod.html), [son HTML](reports/lighthouse/final/kod.html), [son JSON](reports/lighthouse/final/kod.json).

## Tekrar çalıştırma

```powershell
npm run build
npm run preview -- --port 4322
# Ayrı terminal:
$env:CHROME_PATH='C:\Program Files\Google\Chrome\Application\chrome.exe'
npm run lighthouse:mobile -- final
node scripts/lighthouse-report.mjs
```

Chrome yolu farklıysa CHROME_PATH değişkenini uygun Chrome/Chromium yürütülebilir dosyasına ayarla. Ölçüm bitince yalnız test için açılmış preview sunucusunu kapat.
