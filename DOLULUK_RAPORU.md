# Kapaklar ve içerik düzeni

Video ve SEO bantları Hero'nun hemen arkasında. Çalışma süreci dört panelden oluşuyor. Disiplin akışı masaüstünde 200vh; aktif disiplinin üç teslimi değişiyor. Bölüm aralıkları masaüstünde 96px, mobilde 48px. Sayaçlar gerçek içerik/GitHub verisinden geliyor; açıklama ve ilgili sayfa bağlantısı içeriyor.

## Kapak üretimi

`npm run build` öncesinde `scripts/kapak.mjs` çalışır. Yalnız iş dosyalarındaki doğrulanmış `canli` URL'leri kullanılır. 1440×900 ekran görüntüleri WebP olarak `src/assets/kapaklar/` altına yazılır; sonuç manifesti `src/data/kapaklar.json` içindedir. DEC Crane ve Vosso görüntüleri alındı. eniyiseofirmasi.com erişim zaman aşımında tipografik kapağa döndü; Dolfin ve Biletopya'nın canlı adresleri verilmediği için adres uydurulmadı.

Yerelde Chrome veya `CHROME_PATH` kullanılır; bulunamazsa Playwright Chromium denenir. GitHub Actions build komutu Chromium ve bağımlılıklarını kurar. Tarayıcı/site erişimi yoksa build sürer ve tasarlanmış tipografik kapak kullanılır. Elle yenileme: `npm run kapak`.

Video önizlemeleri `public/video/superbubble.mp4`, `public/video/lavinia.mp4`; showreel `public/video/showreel.mp4` yolundan otomatik algılanır. Dosyalar henüz yok; video kapakları zaman çizelgeli tipografi, showreel özel SVG poster gösterir. Tasarım görselleri `src/assets/kapaklar/<slug>.*` veya `<slug>-logo.svg` yolundan algılanır. Ayrıntılar: `src/assets/kapaklar/README.md`. caferihsan kimliğinde mevcut orijinal wordmark kullanılır.

Kapaklar tarayıcı/video/artboard çerçevesinde 16:10. Gizli müşteri modunda medya gizlenir. Tek Fosfor yönetimi korunur; yeni kapaklar ve showreel mavi seçim rengi kullanır. Gradient ve uydurma metrik yok.

## CV ve yayın görünümü

Kullanıcının `Cafer_Ihsan_Arpaci_CV_SEO_Uzmani.pdf` dosyası değiştirilmeden `public/cv/cafer-ihsan-arpaci-cv.pdf` konumuna kopyalandı; SHA-256 eşitliği doğrulandı. Ana sayfa ve Hakkımda indirmeleri production'da açıktır. PDF yoksa production'da CV butonu/notu gizlenir.

Dokuz iş dosyasının TODO içeriği korunuyor; bu nedenle production vaka/listelerinde görünmüyorlar. Yeni kapaklar dev `/isler` sayfasında incelenebilir. Production'da seçili işler yerinde “Vaka çalışmaları hazırlanıyor.” gösterilir. Kapak üretmek eksik vaka içeriğini tamamlanmış yapmaz.

## Kontroller

- `npm run check`, production build, `verify:seo`, `verify:production`, `verify:scroll`, `verify:polish`.
- `npm run verify:content`: 1440×1000 ve 390×844, taşma yok, iki uzmanlık bandı, dört süreç paneli, üç aktif teslim, 96/48px aralık, dokuz 16:10 kapak, iki video zaman çizelgesi, gerçek görüntü boyutları.
- `npm run verify:workspace`: 200vh, FLIP, sayaçlar, parallax, reduced-motion, JS kapalı görünürlük, kart hover; çalışma zamanı hatası yok. Animasyon JS'i 3.543 bayt gzip, 5KB sınırının altında.

Yerel ekran görüntüleri `reports/content/desktop.png`, `mobile.png`, `desktop-full.png`, `mobile-full.png`, `project-covers.png`; doğrulama JSON'u aynı klasörde. Rapor görselleri Git'e gönderilmez. Bu aşamada yeni Lighthouse ölçümü istenmedi; önceki skorlar yeni ölçüm olarak sunulmaz.
