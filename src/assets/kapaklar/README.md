# Kapak dosyaları

`npm run kapak` ve `npm run build` öncesi otomatik script, Markdown dosyasındaki doğrulanmış `canli` adresinden 1440×900 ekran görüntüsü alır. `<slug>.webp` üretilir; başarılı/başarısız durum `src/data/kapaklar.json` içindedir. Ağ/Chrome hatası build'i durdurmaz; erişilemeyen adresler ve adresi olmayan işler tipografik kapak kullanır. Eski ekran görüntüsü dosyası dursa bile başarısız yeni yakalama kartta canlı görüntü olarak sunulmaz.

Tasarım işi için `<slug>-logo.svg`, `.webp`, `.png`, `.jpg` eklenebilir. Raster `<slug>.*` de desteklenir. Orijinal caferihsan.co wordmark'ı kimlik kapağında zaten kullanılır; yeniden çizilmez. Başka bir müşterinin logosu uydurulmaz.

Videolar `public/video/superbubble.mp4`, `lavinia.mp4` ve `showreel.mp4` yollarına eklenir. Poster olarak `<slug>.webp` eklenebilir. Video yokken tipografik kapak, showreel yokken mevcut tipografik poster kullanılır. Reduced-motion'da videolar otomatik oynatılmaz.

Dolfin ve Biletopya için `canli` URL'si henüz bilinmiyor; ilgili Markdown alanını gerçek URL ile doldur. Ekran görüntüsünün alınması, TODO içeren işin production'da yayınlanmasına izin vermez; yayın filtresi korunur. Müşteri adı gizliyse görsel ve video kartta gösterilmez.
