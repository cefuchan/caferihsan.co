# caferihsan.co — Kimlik v3

Gömülü yazılım başvuruları için hedefli sayfa: `/gomuluyazilim`. Tek içerik kaynağı `src/content/cv-gomulu.ts`; menü/footer, sitemap ve llms dışında, `noindex, nofollow`, kendine canonical. Üç yol haritası projesi başlangıçta Planlandı; repo bağlantısı ancak Tamamlandı durumunda ve geçerli GitHub adresi varsa görünür. Özel PDF `public/cv/cafer-ihsan-arpaci-gomulu-cv.pdf` dosyası eklendiğinde indirme butonu açılır; mevcut SEO CV’si kullanılmaz. Dec Crane `~10 kat` ifadesi doğrulanacak TODO olarak içerikte durur, yalnız dev’de görünür. Sertifika/dil ve e-posta bilgileri kullanıcının sağladığı mevcut CV’den alınmıştır. A4 yazdırma iki sayfa olarak kontrol edildi. `npm run verify:embedded` production önizleme (4322) ve dev (4321) açıkken gizlilik/düzen/JS kapalı/print kontrollerini ve `reports/embedded-cv/` ekran görüntülerini üretir. Bu klasör Git’e gönderilmez.

Güncel içerik/düzen: [DOLULUK_RAPORU.md](DOLULUK_RAPORU.md). Otomatik proje kapakları, Video/SEO uzmanlık bantları, dört çalışma adımı, 200vh disiplin akışı ve açıklamalı sayaç panelleri eklendi. Kullanıcının CV PDF’i `/cv/cafer-ihsan-arpaci-cv.pdf` adresinde; Hero ve Hakkımda indirme bağlantıları açık. Aşağıdaki aşama notları tarihçedir. GitHub deposu artık mevcut: https://github.com/cefuchan/caferihsan.co.

Güncel çalışma alanı animasyonları: [WORKSPACE_RAPORU.md](WORKSPACE_RAPORU.md). Kelime maskeleri, masaüstü sticky/FLIP, parallax, sayaç ve kart çerçeveleri hazır. Toplam animasyon JS'i 3.298 bayt gzip; son mobil ana sayfa Lighthouse performansı 99, CLS 0. İşlev testi: `npm run verify:workspace`. Önceki basit reveal aşaması tarihçesi: [SCROLL_RAPORU.md](SCROLL_RAPORU.md).

Aşama 1–6 onaylandı. Cila uygulandı; hedef hosting GitHub Pages. Production’da TODO içeren iş dosyaları yayınlanmaz; dev’de taslaklar görünür. Formspree pasif, LinkedIn/YouTube adresleri boş. `gh` CLI bu makinede bulunamadığı için GitHub deposu oluşturma/push/Pages ayarları ve uzak workflow sonucu henüz tamamlanmadı; aşağıdaki GitHub Pages adımları hazır. Astro 7.4.13, statik çıktı, düz CSS ve küçük vanilla TypeScript modülleri kullanılıyor. UI framework ve Tailwind yok.

## Çalıştırma

Node.js 22.23.4 veya üzeri desteklenen çift numaralı sürüm gerekir. Bu çalışma Node.js 26.13.1 ile derlendi. Paketlerin kurulan sürümleri package.json ve package-lock.json içinde sabitlendi.

Bu klasörde bir terminal aç:

```powershell
npm ci
npm run dev
```

Önizleme: http://127.0.0.1:4321/

Bileşen kiti (yalnız dev, production build’de üretilmez): http://127.0.0.1:4321/_kit

İşler: http://127.0.0.1:4321/isler · Statik Kod filtresi: http://127.0.0.1:4321/isler/d/kod · Örnek vaka: http://127.0.0.1:4321/isler/dec-crane

Kod: http://127.0.0.1:4321/kod · Hakkımda: http://127.0.0.1:4321/hakkimda · İletişim: http://127.0.0.1:4321/iletisim

```powershell
npm run check
npm run build
npm run preview
```

Statik çıktı `dist/` klasöründe. Kısıtlı bir ortam Astro’nun kullanıcı yapılandırma klasörüne yazmasını engellerse, bu terminal oturumu için `$env:ASTRO_TELEMETRY_DISABLED = '1'` ayarlayıp komutu tekrar çalıştır.

PNG ikonlarını ve normal latin/latin-ext Fontsource tanımlarını yeniden üretmek için `npm run assets` kullan. Orijinal SVG dosyaları değiştirilmez.

## Bu aşamada tamamlananlar

- `output: 'static'`, `site: 'https://caferihsan.co'` Astro yapılandırması.
- İstek metnindeki renk, boşluk, köşe, çizgi ve tipografi token’ları.
- Üç Fontsource ailesi; yalnız normal latin ve latin-ext WOFF2 alt kümeleri, `font-display: swap`. Display fontunun iki alt kümesi preload edilir.
- Ortak Base layout; Türkçe dil, sayfa başlığı/açıklaması, canonical ve ana içeriğe geçiş bağlantısı.
- Orijinal wordmark, temaya göre görünür logo ve footer monogramı.
- Sistem tercihini izleyen, ilk boyamadan önce uygulanan ve localStorage hatalarını karşılayan Kâğıt/Gece teması.
- Sticky header, kaydırınca alt çizgi ve belirtilen %90 opak yüzey.
- Tam ekran native dialog mobil menü; odak sınırı, Escape ile kapanma ve açan düğmeye odak dönüşü.
- 8 px / 80 px çentikli dekoratif cetvel.
- Seçim çerçevesi; konumlanmış sözde öğelerle çizgi ve dört tutamak, hover ve klavye odağı, reduced-motion desteği.
- 404 sayfası ve ana sayfaya dönüş.
- Orijinal favicon SVG’den 32, 180 ve 512 PNG, web manifest.
- İskeleti incelemek için yalnız başlık, değişmeden kullanılan tanım cümlesi ve disiplin etiketlerinden oluşan ana sayfa.

## Aşama 1 doğrulaması

- `npm run check`: 0 hata, 0 uyarı, 0 ipucu.
- `npm run build`: başarılı; `index.html` ve `404.html` statik üretildi.
- Ana sayfanın üretim çıktısında toplam 1.979 bayt JavaScript (gzip 833 bayt); iki satır içi script, framework runtime’ı yok.
- Kopyalanan tüm marka SVG’lerinin SHA-256 özetleri orijinalleriyle aynı.
- Yerel sunucu HTTP 200.
- Masaüstünde Kâğıt/Gece görünümü ve yenileme sonrası tema kalıcılığı tarayıcıda doğrulandı.
- 390 px ve 320 px mobil görünüm incelendi; 320 px testinde içerik genişliği viewport genişliğine eşit, yatay taşma yok.
- Mobil menü açılması, Escape ile kapanması ve odağın Menü düğmesine dönmesi doğrulandı.
- Olmayan bir URL’de 404 metni ve ana sayfaya dönüş doğrulandı.
- Lighthouse ölçümü henüz yapılmadı. İstenen son ölçüm 7. aşamada yapılacak; hedefler ölçülmüş skor olarak sunulmaz.

## Dosya ağacı

```text
caferihsan-co/
├── astro.config.mjs
├── integrations/content-todos.mjs
├── package.json
├── package-lock.json
├── .env.example
├── tsconfig.json
├── README.md
├── scripts/
│   └── prepare-assets.mjs
├── public/
│   ├── brand/                  # Paylaşılan SVG’ler, değiştirilmeden
│   ├── favicon.svg
│   ├── favicon-32.png
│   ├── apple-touch-icon.png
│   ├── icon-512.png
│   └── site.webmanifest
└── src/
    ├── components/
    │   ├── Buton.astro
    │   ├── Cetvel.astro
    │   ├── Etiket.astro
    │   ├── Footer.astro
    │   ├── Header.astro
    │   ├── IslerListesi.astro
    │   ├── IletisimFormu.astro
    │   ├── KitTema.astro
    │   ├── Panel.astro
    │   ├── ProjeKarti.astro
    │   ├── DisiplinPaneli/
    │   │   ├── Strateji.astro
    │   │   ├── Tasarim.astro
    │   │   ├── Video.astro
    │   │   ├── Kod.astro
    │   │   ├── Seo.astro
    │   │   └── Reklam.astro
    │   ├── Sel.astro
    │   ├── SelDecoration.astro
    │   └── TemaDugmesi.astro
    ├── assets/todo-kapak.png
    ├── content.config.ts
    ├── content/isler/           # 9 Markdown iş dosyası
    ├── data/
    │   ├── site.ts
    │   ├── repos.json
    │   └── repos.ts
    ├── lib/
    │   ├── projects.ts
    │   ├── github.ts
    │   └── contact.ts
    ├── layouts/Base.astro
    ├── pages/
    │   ├── [kit].astro          # Yalnız /_kit statik rotasını üretir
    │   ├── index.astro
    │   ├── kod.astro
    │   ├── hakkimda.astro
    │   ├── iletisim.astro
    │   ├── 404.astro
    │   └── isler/
    │       ├── index.astro
    │       ├── [slug].astro
    │       └── d/[disiplin].astro
    ├── scripts/
    │   ├── interface.ts
    │   ├── filters.ts
    │   ├── contact-form.ts
    │   └── panels.ts
    └── styles/
        ├── tokens.css
        └── global.css
```

## Kalan aşamalar

İstek metninin 13. bölümüne göre her aşama sonunda durulur. Bu sürüm henüz yayınlanmadı.

6. SEO/GEO, JSON-LD, OG görselleri, sitemap, robots ve otomatik llms.txt.
7. Animasyonlar, son erişilebilirlik ve Lighthouse ölçümü.

Header’daki tüm sayfa bağlantıları ve vaka/filtre bağlantıları çalışır. CV indir butonları gerçek PDF dosyası gelene kadar TODO notuyla pasiftir. Form gönderimi için aşağıdaki Formspree yapılandırması gerekir.

## Kullanıcıdan gelecek içerikler

- [x] CV PDF: `public/cv/cafer-ihsan-arpaci-cv.pdf`.
- [ ] LinkedIn ve YouTube profil URL’leri: `src/data/site.ts`.
- [ ] Formspree seçildi: gerçek `FORMSPREE_ID` ve gösterilecek `CONTACT_EMAIL` değerleri eklenecek.
- [ ] Dokuz işin kapak/çıktı görselleri ve yayın izinleri; her müşteri işinde `musteriAdiGizli` kararı.
- [ ] İşlerin bilinmeyen rol, süre, araç, teslim ve sonuç bilgileri; gerçek sonuçlar için kaynak ve tarih.
- [ ] Hakkımda fotoğrafı, zaman çizelgesi tarihleri ve araç listesinin kontrolü.

## Kaynakların yorumlanması

Yapıştırılan istek metni görev talimatı olarak esas alındı. Kimlik klasöründeki belge ve örnekler görsel referanstır; örneklerdeki farklı CSS değerleri ve açıklayıcı örnek metrikler kullanıcı talimatının yerine geçirilmedi. Yeni renk/font token’ı eklenmedi.

SVG dosyalarının adları kendi içeriğiyle eşleştirildi: `wordmark-gece.svg` koyu yazılı olduğu için açık temada, `wordmark-kagit.svg` açık yazılı olduğu için koyu temada kullanılır. Monogram dosyaları ise isimlerindeki zemin rengine göre kullanılır. Dosyalar yeniden çizilmedi veya renklendirilmedi.

## Aşama 2 — bileşenler ve düzeltmeler

- Mobil menünün sol üstündeki düz metin, header ile aynı temaya uygun wordmark SVG’leriyle değiştirildi. 320 px genişlikte wordmark en az 120 px kalır.
- `Buton`: birincil, ikincil, sade ve devre dışı durumlar; bağlantı veya native button, indirme ve form submit desteği.
- `Etiket`: metin etiketi, bağlantılı filtre ve seçim çerçeveli aktif filtre.
- `Panel`: 36 px başlık çubuğu, mono başlık/meta, surface-2 zemin, line kenarlık, radius-md ve shadow-panel. Dekoratif kullanımda `aria-hidden` destekler.
- `Strateji`: Sorun / Hedef / Kanal sütunları ve mavi “Tek mesaj” kartı.
- `Tasarim`: sayfa taslağı, 150 × 56 seçili öğe, ölçü etiketi.
- `Video`: zaman cetveli, V1 / V2 / A1 izleri, klipler ve Fosfor oynatma kafası.
- `Kod`: satır numaralı canonical / hreflang örneği; sözdizimi renkleri yalnız marka token’larından.
- `Seo`: temsili SERP ve AI yanıtı; deccrane.com kaynağı mavi ve kalın. Gerçek arama sonucu iddiası yok.
- `Reklam`: Kampanya / Gösterim / TO / Durum tablosu; değerler yalnız `—` ve “Örnek”.
- `ProjeKarti`: tek bağlantıyla tıklanabilir kart, 16:10 panel kapağı, meta, özet, disiplinler ve seçim çerçeveli hover/klavye odağı. Gerçek görseller geldiğinde astro:assets Picture ile AVIF/WebP, lazy loading ve width/height hazır. Gizli müşteri modunda başlık, kapak, alan adı ve özet yerine genel bilgiler gösterilir.
- `/_kit`: tüm bileşenler önce Kâğıt, sonra Gece temasında; `<meta name="robots" content="noindex, follow">`. Astro alt çizgiyle başlayan sayfa dosyalarını dışladığı için `[kit].astro` yalnız `_kit` parametresiyle statik üretilir. 6. aşamada sitemap’e dahil edilmeyecek.
- Kit sayfasında footer kullanılmaz; böylece orijinal monogramdaki Fosfor tutamak kit örneklerine ikinci bir vurgu eklemez. Her temada Fosfor yalnız video oynatma kafasındadır ve iki video örneği ayrı bölümlerdedir.
- Panel hareketleri IntersectionObserver ile görünür olunca bir kez çalışır; 600–900 ms ease-out, reduced-motion tercihi etkinse son durum animasyonsuz görünür.
- Kitteki disiplin bağlantıları `/isler/d/<disiplin>` statik hedeflerine gider. 3. aşamada bu sayfalar oluşturuldu; örnek proje kartı da kimlik vaka sayfasına bağlandı.

### Aşama 2 kontrolleri

- `npm run check`: 27 dosya; 0 hata, 0 uyarı, 0 ipucu. `npm run build`: başarılı; ana sayfa, 404 ve `/_kit` olmak üzere 3 statik sayfa.
- Üretim çıktısında kit JavaScript’i 2.385 bayt (gzip 963 bayt); ana sayfa 1.979 bayt olarak kaldı.
- Açık/koyu tema kapsamları, her temada altı disiplin paneli ve 36 px başlık çubukları DOM ve tarayıcı görünümünde doğrulandı.
- 1440 px: 3 sütun; 820 px: 2 sütun; 320 px: 1 sütun. 320 px’de yatay taşma yok.
- Mobil wordmark her iki temada doğru; menü Escape ile kapanıyor.
- Reklam hücrelerinde gerçek olmayan ölçüm yok; `noindex, follow` doğrulandı.
- Lighthouse, özgün plana göre 7. aşamada ölçülecek.

## Aşama 3 — içerik koleksiyonu ve vaka sayfaları

`src/content.config.ts`, Astro’nun glob loader’ı ve Zod ile dokuz Markdown iş kaydını doğrular. Özet en fazla 140 karakter, en az bir geçerli disiplin, URL biçimleri, yerel görseller, durum, marka ve seçim/sıra alanları kontrol edilir. Slug çakışması build’i durdurur.

İş dosyaları `src/content/isler/` altında:

```text
dec-crane.md          biletopya.md       superbubble.md
eniyiseofirmasi.md    vosso-mobilya.md   dolfin.md
lavinia.md           miorma.md          caferihsan-kimlik.md
```

İstenen altı iş `secili: true`. Bilinmeyen rol, süre, araçlar, teslim, görseller ve sonuçlar TODO ile işaretlendi. Gerçek yıl ve bazı projelerin durumu bilinmediği için `yil: null` ve `durum: null` kullanıldı; bunlara yalnız `taslak: true` kayıtlarda izin verilir. Biletopya’nın bilinen `devam-ediyor` durumu korundu. URL alanlarında TODO metni yerine yorum bırakıldı; böylece URL şeması geçerli kalır.

Her kayıtta `musteriAdiGizli` bulunur. Yerel taslakları verilen isimlerle inceleyebilmen için başlangıç değeri `false`; yayın görünürlüğü kararını bu alanı değiştirerek verebilirsin. `true`, listede ve vakada müşteri adı yerine sektörü gösterir; ham vaka metni, kapak, alan adı ve dış bağlantılar gösterilmez. **Slug/URL değişmez; bu alan URL anonimleştirmesi yapmaz.**

`kapak` zorunlu image() alanıdır. Gerçek görsel olmadığı için açıkça `TODO: KAPAK GÖRSELİ` etiketli ortak geçici görsel kullanılır. Gerçek kapak geldiğinde yolu ve `kapakAlt` metnini değiştir, `kapakTaslak: false` yap. `gorseller` dizisine yerel çıktı görsellerini ekle. Görseller astro:assets ile AVIF/WebP olarak üretilir; net genişlik/yükseklik ve lazy loading vardır.

Vaka sayfalarında başlık/özet, mevcutsa canlı site/kod bağlantıları, kapak, Rolüm/Süre/Araçlar/Teslim şeridi, Markdown Sorun/Ne yaptım bölümleri, panel içindeki çıktılar, kaynak/tarihli sonuçlar ve sıradaki iş bağlantısı bulunur. Dokuz vakanın tamamı şu an taslak olduğu için `noindex` taşır; doğrulanmış içerik tamamlandığında `taslak: false` yapılır. Gerçek sonuç verisi olmadığı için hiçbir performans rakamı yazılmadı.

### Filtre davranışı

- `/isler`: dokuz işin tamamı statik HTML’de hazırdır. JavaScript varsa filtre, sayfayı yenilemeden çalışır ve URL’yi `?d=kod` biçiminde günceller; tarayıcı ileri/geri tuşları desteklenir.
- `/isler/d/strateji`, `/isler/d/tasarim`, `/isler/d/video`, `/isler/d/kod`, `/isler/d/seo`, `/isler/d/reklam`: yalnız ilgili işlerin bulunduğu ayrı statik HTML sayfalarıdır. Filtre bağlantılarının gerçek href’leri bunlardır; JavaScript kapalıyken de çalışırlar.
- `?d=` adresleri yalnız JavaScript ile yorumlanır. JavaScript olmadan doğrudan statik disiplin URL’sini kullan.
- Sonuç bulunmadığında tam metin: **Bu filtrede henüz iş yok.**

### Aşama 3 kontrolleri

- `npm run check`: 34 dosya; 0 hata, 0 uyarı, 0 ipucu. Son `npm run build` başarılı.
- Dokuz kayıt, altı seçili iş, altı statik filtre ve dokuz vaka üretildi: toplam 19 statik sayfa.
- Statik HTML filtre içerikleri koleksiyonla karşılaştırıldı: strateji 5, tasarım 5, video 2, kod 4, SEO 4, reklam 1.
- `musteriAdiGizli: true` geçici olarak build edilip isim, ham içerik ve dış URL’nin HTML’ye sızmadığı kontrol edildi; özgün dosya geri getirildi ve son build yeniden üretildi.
- Tarayıcıda dinamik Kod filtresi, doğrudan statik SEO sayfası, geri tuşu, boş filtre ve tüm işlere dönüş doğrulandı.
- Proje kartı Enter ile vaka sayfasını açıyor; dört vaka bölümü, dört bilgi alanı ve sıradaki iş bağlantısı kontrol edildi.
- İşler ve vaka sayfalarında 320 px genişlikte yatay taşma yok. 1440 px vaka görünümü de incelendi.
- İçerik koleksiyonu ilk kez eklendiğinde geliştirme sunucusu yeniden başlatıldı. Gelecekte yeni bir koleksiyon eklenirse ve önizleme boş kalırsa sunucuyu yeniden başlat.
- Lighthouse ölçümü 7. aşamada yapılacak.

## Aşama 4 — tam ana sayfa

Ana sayfanın bölüm sırası: Hero → Seçili işler → Altı disiplin, tek masa. → Rakamlar → Marka ailesi → İletişim.

- Hero’da üst etiket, belirtilen H1/seçim çerçevesi ve değişmeden kullanılan tanım cümlesi var. İşleri gör butonu `#secili-isler` bölümüne gider. Tasarım/Video/Kod mini panel kolajı masaüstünde sağda, tablet ve mobilde metnin altında.
- **CV indir** ikincil butonu hazır. `public/cv/cafer-ihsan-arpaci-cv.pdf` yokken pasif ve yanında `TODO: CV PDF eklenecek.` görünür. Dosya bu yola eklendiğinde sonraki build’de `/cv/cafer-ihsan-arpaci-cv.pdf` indirme bağlantısı otomatik açılır. Dev’de dosya eklendikten sonra sayfayı yenile.
- Altı disiplin etiketi hero’nun sonunda. Hemen sonraki bölümde koleksiyondaki `secili: true` işler sıralarıyla gösterilir; şu an tam altı kart vardır. Kartlar masaüstü/tablette iki, mobilde bir sütundur; hover ve klavye odağında seçim çerçevesi görünür.
- Altı tam disiplin panelinin altında çalışan `/isler/d/<disiplin>` bağlantıları var.
- Sayaçlar yalnız disiplin sayısı ve `durum: yayinda` kayıt sayısını gösterir. Şu an değerler **6 / 0**; proje durumu bilinmeyen kayıtlar yayında sayılmaz. GitHub sayacı 5. aşamaya bırakıldı.
- Marka ailesinde üç isim düz metin olarak gösterilir. Altlarında `Bir caferihsan.co girişimi` satırı bulunur; alt marka logosu kullanılmadı.
- İletişim bölümünde dekoratif proje notu/form görseli ve `/iletisim` bağlantısı var. Henüz form gönderimi yok; hedef sayfa ve gerçek form 5. aşamada hazırlanacak.
- Fosfor yalnız video oynatma kafasında. Hero ve disiplin bölümündeki iki video örneği arasında tek vurgu IntersectionObserver ile görünürlüğe göre taşınır; aynı anda yalnız bir panel Fosfor kullanır. Diğer oynatma kafası tema mavisini kullanır. JavaScript yokken yalnız hero’nun oynatma kafası Fosfor kalır. Hareket azaltma tercihinde animasyonlar kapalıdır.
- Ana sayfa footer’ında Fosfor içeren monogram yerine, değiştirilmemiş orijinal wordmark kullanılır. Diğer sayfaların footer’ı korunur.

### Production TODO uyarısı

`integrations/content-todos.mjs`, yalnız `astro build` çalışırken `src/content/isler/*.md` dosyalarının tamamını (frontmatter, yorumlar ve gövde dahil) tarar. `TODO` bulunan her Markdown dosyası için dosya adı ve adet içeren `[WARN] [content-todos]` satırı yazar. Uyarı build’i durdurmaz ve dosyaları listeden çıkarmaz. `dev`, `check/sync` ve preview aşamalarında bu uyarı üretilmez.

Örnek: `TODO içeren iş dosyası: src/content/isler/dec-crane.md (19 TODO).`

### Aşama 4 kontrolleri

- `npm run check`: 35 dosya, 0 hata/uyarı/ipucu. `npm run build`: başarılı, 19 statik sayfa; dokuz mevcut iş dosyası için beklenen TODO uyarıları.
- Ayrı kontrol verisiyle dev’in sessiz kaldığı, production build’in yalnız TODO içeren Markdown kaydını uyardığı, temiz dosyalar ve `.txt` dosyalarının atlandığı doğrulandı.
- Bölüm sırası, altı seçili kart, canlı proje sayısının içerikle eşleşmesi, CV TODO durumu ve statik disiplin bağlantıları doğrulandı.
- 1440 px masaüstü görünümü, 820 px tablet sütunları ve 320 px mobil görünüm kontrol edildi. 320 ve 820 px’de yatay taşma yok; kolaj mobilde metnin altında.
- Kâğıt ve Gece görünümleri incelendi. Kaydırma sırasında tek Fosfor vurgusunun hero’dan tam video paneline geçtiği doğrulandı.
- Ana sayfanın toplam üretim JavaScript’i **2.786 bayt**; 30 KB sınırının altında. Lighthouse ölçümü henüz yapılmadı; 7. aşamada yapılacak.

## Aşama 5 — düzeltmeler ve üç yeni sayfa

### Onay sonrası düzeltmeler

- `durum` şemasına `tamamlandi` eklendi. dec-crane, vosso-mobilya, dolfin, eniyiseofirmasi: `yayinda`; biletopya: `devam-ediyor`; superbubble, lavinia, miorma, caferihsan-kimlik: `tamamlandi`.
- `tamamlandi` kayıtlar yayındaki proje sayacına katılmaz ve kartta durum etiketi üretmez. Proje sayısı sıfırsa ilgili kutu hiç üretilmez. Güncel yayındaki proje sayısı 4.
- `Bir caferihsan.co girişimi` satırı yalnız Kaptan Tech Digital ve eniyiseofirmasi.com kartlarında görünür.
- Kart ve vaka kapak çubuğu, alan adı yoksa önce marka adını, o da yoksa sektörü gösterir. Gizli müşteri görünümü korunur.

### Kod ve GitHub

`/kod`, build sırasında cefuchan kullanıcısının açık depolarını GitHub API’den sayfalar halinde alır. Fork, arşivlenmiş ve özel kayıtlar atlanır. Ad, açıklama, dil, gerçek güncelleme tarihi ve yalnız sıfırdan büyükse yıldız sayısı gösterilir. Repo adı ve URL’si GitHub’dan gelir; uydurma depo/ölçüm yoktur.

Veri aynı build içinde önbelleklenir: ana sayfa sayacı ve Kod sayfası aynı sonucu kullanır. `GITHUB_TOKEN` isteğe bağlıdır ve yalnız build tarafında kalır. Ağ, HTTP, bozuk yanıt veya zaman aşımı hatalarında `src/data/repos.json` yedeğine geçilir; build kırılmaz. Yedek başlangıçta istenen şekilde boş dizidir. Yedek kullanılırken ana sayfa repo sayacı gizlenir; başarıyla alınan repo sayısı sıfırsa kutu yine gösterilmez. Geçerli build’de 13 repo alındı.

### Hakkımda

`/hakkimda` uzun anlatımı verilen metinle aynen kullanır. Üç TODO satırlı zaman çizelgesi, dokuz araçlık ızgara, kare panel içinde TODO fotoğraf alanı ve gerçek PDF varsa etkinleşen CV butonu bulunur. Tarih, fotoğraf ve kariyer bilgisi uydurulmadı.

### Formspree yapılandırması

Ana sayfa ve `/iletisim`, aynı `IletisimFormu.astro` bileşenini kullanır. Gerçek form kimliğini `.env` içine ekle; örnek anahtarlar `.env.example` içindedir:

```text
FORMSPREE_ID=
CONTACT_EMAIL=
GITHUB_TOKEN=
```

`FORMSPREE_ID`, Formspree endpoint’inin `/f/` sonrasındaki kimliğidir; tam URL değildir. Build sırasında `action="https://formspree.io/f/<kimlik>"` olarak statik HTML’ye yazılır. Kimlik eksik/geçersizken gönderim kontrolleri pasif kalır ve ziyaretçiye formun kullanılamadığı söylenir. Uydurma endpoint eklenmedi. `CONTACT_EMAIL` verilirse e-posta adresi ve mailto bağlantısı görünür; mevcut sürümde TODO’dur. Ortam değişkenlerini ekledikten sonra dev sunucusunu yeniden başlat veya yeniden build et.

Formun adı/e-postası/mesajı zorunludur. Disiplinler native checkbox’larla çoklu seçilir (`disiplinler[]`). Formspree için POST action, alan adları ve honeypot mevcuttur. JavaScript kapalıyken tarayıcı doğrudan Formspree’ye POST eder; servis kendi onay/hata sayfasını gösterir. JavaScript varsa aynı FormData `Accept: application/json` ile gönderilir ve Türkçe başarı, doğrulama, fazla deneme ve ağ hatası mesajları sayfada gösterilir. Başarısız gönderimde alanlar korunur; başarıda sıfırlanır. Gönderim sürerken tekrar gönderim engellenir. Klavye odağı ve ARIA durum bildirimi desteklenir.

Formspree kimliği henüz sağlanmadığından **gerçek dış gönderim yapılmadı**. Başarı/hata akışları ve çoklu seçim verisi yerel mock yanıtlarıyla; JS’siz action/POST/checkbox yapısı geçici test yapılandırmasıyla doğrulandı. Test yapılandırması son çıktıda bulunmaz.

### Aşama 5 kontrolleri

- `npm run check`: 43 dosya, 0 hata/uyarı/ipucu. Üretim build’i: 22 statik sayfa; mevcut iş TODO uyarıları korunur.
- GitHub sayfalaması; fork/arşiv/özel kayıt filtresi; ağ, 403 ve bozuk yanıt durumunda yedek; repo sayacının gizlenmesi test edildi.
- Gerçek build’de proje sayacı 4, repo sayacı 13. Geçici sıfır-proje / çevrimdışı build’de iki kutunun da kaldırıldığı doğrulandı; dört işin özgün `yayinda` değerleri geri getirildi.
- Form endpoint doğrulaması, POST ve çoklu FormData değerleri, başarı/422/429/ağ hatası mesajları test edildi. Dışarıya test mesajı gönderilmedi.
- `/kod`, `/hakkimda`, `/iletisim` yerel HTTP 200. Açık/koyu tema ve 320/1440 px görünüm incelendi; 320 px’de yatay taşma yok.
- Marka ailesinin iki onay satırı ve altı seçili kartın yeni kapak başlıkları tarayıcıda doğrulandı.
- Ana sayfanın üretim JavaScript’i 4.081 bayt; 30 KB sınırının altında. Son çıktıda geçici test formu kimliği/e-postası yoktur.
- Lighthouse ölçümü 7. aşamada yapılacak.

## Aşama 6 — repo ayarları ve SEO/GEO

### Repo düzenleme

`src/data/repo-ayarlari.json` üç alan içerir:

- `gizlenecekler`: cefuchan, patika-javascript-time, patika-homework-Asian-Kitchen-Menu.
- `oneCikanlar`: deccrane.github.io → kaptantechdigital → randevula → inklab.
- `repolar`: bilinen 13 reponun her biri için boş `aciklama` ve isteğe bağlı boş `canli` alanı. Açıklamaları kullanıcı dolduracak; başlangıçta hiçbir açıklama uydurulmadı. Yeni repolar API’den otomatik görünür; elle açıklama vermek için aynı adla bir kayıt ekle.

Önce GitHub açıklaması, boşsa elle girilen `aciklama` kullanılır. İkisi de boşsa açıklama paragrafı hiç üretilmez; dil ve gerçek güncelleme bilgisi gösterilir. Canlı bağlantı önce geçerli elle girilen `canli`, sonra GitHub `homepage` alanından gelir. Repo adından tahmini adres üretilmez. `.github.io` ile biten kayıtlar Müşteri siteleri bölümünde `MÜŞTERİ SİTESİ` etiketiyle gruplanır. Her grubun içinde öne çıkanlar ayar sırasını korur; diğerleri güncelleme sırasındadır.

Gizleme ve sıralama hem API hem yedek sonuçlarına uygulanır. Ana sayfa API başarılıysa yalnız görünür repoları sayar; güncel değer **10**. Yedek kullanılırken sayaç gizli kalır. Formspree etkinleştirilmedi.

### Meta ve yapılandırılmış veri

`src/lib/seo.ts`, 22 sayfanın SEO bilgisini tek kaynaktan üretir. Benzersiz title ≤60 ve description ≤155; canonical URL’ler sondaki slash olmadan kullanılır (ana sayfa `/`). Base layout aynı bilgileri Open Graph ve Twitter `summary_large_image` kartlarına yazar. Her sayfanın kendi 1200×630 PNG görseli vardır.

Tanım cümlesi 155 karakteri aştığından kısa meta açıklamalarından ayrı tutulur: Person/WebSite/ProfilePage ve `llms.txt` içinde `site.description` aynen, eksiksiz kullanılır. Sayfaya özgü meta açıklamaları sınırı karşılar. `TODO` içeren alan bütünüyle atılır; eksik vaka title/özetinde güvenli, sayfaya özgü meta metni üretilir. Bilinmeyen yıl JSON-LD’ye yazılmaz; bilinen yıla uydurma ay/gün eklenmez.

- Ana sayfa: Person + WebSite. Person, verilen meslek tanımı, Ankara adresi, bilinen konu alanları ve doğrulanmış profil/marka URL’lerini içerir. Bilinmeyen LinkedIn/YouTube URL’leri yoktur.
- Hakkımda: ProfilePage → mainEntity Person.
- Dokuz vaka: CreativeWork + BreadcrumbList; müşteri gizleme tercihi `publicProject` üzerinden korunur.
- JSON-LD iç içe alanlarda da TODO temizliğinden geçer ve script kapanışına karşı kaçışlanır.

### OG, sitemap, robots ve llms

`src/pages/og/[slug].png.ts`, Sharp ile build sırasında 22 statik PNG üretir: Gece zemin, Bricolage başlık ve sağ altta değiştirilmemiş monogram. Orijinal TTF, OFL lisansıyla `src/assets/fonts` içinde paketlenir; makinedeki font kurulumuna bağlı değildir. Bu kod tarayıcıya gönderilmez.

`@astrojs/sitemap`, `sitemap-index.xml` ve `sitemap-0.xml` üretir. Render edilmiş `noindex` sayfaları, `/_kit` ve 404 dışarıda kalır. Şu anda dokuz vaka taslak olduğundan sitemap **11 URL** içerir. `taslak: false` olduğunda vaka otomatik dahil olur. `public/robots.txt` sitemap’i bildirir; noindex etiketlerinin ve OG görsellerinin okunabilmesi için taramaya izin verir.

`src/pages/llms.txt.ts`, içerik koleksiyonundan tanım cümlesi, altı disiplin, sayfa listesi ve altı seçili işin güvenli özet/URL bilgisini üretir. `integrations/seo-artifacts.mjs`, önceki otomatik `public/llms.txt` kopyasını build başında kaldırır (Astro public dosyalarına öncelik verir); build sonunda güncel çıktıyı tekrar `public/llms.txt` olarak kaydeder. Bu dosyayı elle düzenleme; kaynak içerikleri düzenleyip yeniden build et. Dev endpoint’i de vardır; public kopya son build’in anlık görüntüsüdür.

### Aşama 6 kontrolleri

- `npm run check`: 49 dosya, 0 hata/uyarı/ipucu.
- `npm run build`: başarılı; 22 HTML sayfa, 22 OG PNG. Dokuz iş dosyası için beklenen içerik TODO uyarıları devam eder.
- `npm run verify:seo`: tüm HTML’lerde benzersiz başlık/açıklama sınırları, canonical/OG/Twitter tutarlılığı, gerçek OG boyutları, tek H1, JSON-LD tipleri, TODO temizliği, sitemap/noindex eşleşmesi ve public/dist llms eşitliği doğrulanır. Repo gizleme, öne çıkarma, açıklama önceliği ve yedekte sayaç gizleme de test edilir.
- Geçici TODO başlık/özet içeren gerçek vaka build edildi: meta/JSON-LD’ye sızıntı yok; seçili işler değişince llms yeniden üretildi. Özgün içerik geri getirildi ve son build yeniden alındı.
- OG görseli görsel olarak incelendi; TTF’nin gerçek aile adı kullanılarak varsayılan fonta düşmesi engellendi.
- Yerel Kod sayfasında 10 repo, iki grup, boş açıklama paragrafı olmaması, öne çıkan sırası ve GitHub’dan gelen iki canlı bağlantı doğrulandı. 1440 px koyu tema ve 320 px mobilde doğru sütun sayısı ve yatay taşma olmaması kontrol edildi; tema ve önizleme boyutu geri getirildi.
- Lighthouse ölçümü ve 7. aşama henüz yapılmadı.

## Aşama 7 — cila ve yayın hazırlığı

Önceki aşama bölümleri tarihçedir; aşağıdaki bilgiler güncel durumu anlatır.

- `src/data/site.ts` içinde LinkedIn ve YouTube için boş `href` kayıtları hazır. Gerçek adresleri buraya gir; ortak `getSocials()` footer, iletişim, Person.sameAs ve llms için aynı geçerli URL’leri döndürür. Yer tutucu URL yayınlanmaz.
- `src/scripts/panel-motion.ts`, IntersectionObserver girişini tek seferlik pending → playing → complete durumuyla yönetir. Giriş tekrarları yeniden oynatmaz. Reduced-motion başlangıçta açıksa Observer/animasyon kurulmaz; sonradan açılırsa görünen/görünmeyen bütün paneller complete olur. Tekrar kapatmak animasyon başlatmaz. CSS tüm animasyon/geçişleri reduced-motion’da tamamen kapatır; temel stiller son durumu gösterir.
- Menüde `cancel` (Esc) açıkça işlenir; kapanışta aria-expanded sıfırlanır, kaydırma kilidi kalkar ve odak açan düğmeye döner.
- Markdown içindeki bağlantılar Sätteri HAST eklentisiyle build sırasında seçim çerçevesi alır. Vaka sonuç kaynakları, butonlar, kartlar ve navigasyon aynı sistemi kullanır. Tüm 21 HTML sayfasının bağlantı/düğme çerçeveleri ve İçeriğe geç → main#icerik/tabindex=-1 sözleşmesi otomatik kontrol edilir.
- `/_kit` ve OG görseli production çıktısında yoktur. Kit dev’de kullanılabilir; noindex olarak kalır. Production: 21 HTML, 21 OG, 11 sitemap URL’si.
- Fontların gerekli Latin/Türkçe alt kümeleri erken yüklenir; wordmark’ın gerçek en-boy oranı ayrılır. İşler sayfasında CLS 0,058’den 0’a indi. Üstteki iki kapak yüksek yükleme önceliği alır; alttakiler lazy kalır.
- Footer erişilebilir adı görünen sloganı da içerir; Lighthouse label-content-name-mismatch bulgusu giderildi.

### Kontroller ve ölçüm

`npm run check`, `npm run verify:seo`, `npm run verify:polish` ve production build başarıyla çalıştı. Panel hareketi/reduced-motion/Observer yedeği, gerçek menü cancel/kapatma/odak dönüşü olay kodu ve ortak sosyal kaynak birim testleriyle doğrulandı. Bu testler gerçek tarayıcıda bütün sayfaları Tab ile gezmenin yerine geçmez: Windows tarayıcı denetimi `GetCursorPos: Erişim engellendi` hatası verdi; gerçek klavye turu henüz tamamlanamadı.

Mobil Lighthouse 13.6.0, yerel production preview üzerinde varsayılan mobil/simulated Slow 4G koşullarında çalıştırıldı:

| Sayfa | Performans | Erişilebilirlik | En iyi uygulamalar | SEO |
|---|---:|---:|---:|---:|
| `/` | 100 | 100 | 100 | 100 |
| `/isler` | 99 | 100 | 100 | 100 |
| `/isler/dec-crane` | 100 | 100 | 100 | 69 |
| `/kod` | 100 | 100 | 100 | 100 |

Vaka SEO 69, içerik taslağına ait `noindex` nedeniyle. Puan uğruna indeksleme açılmadı. Tamamlanmış gerçek içerik ve yayın izniyle `taslak: false` olduğunda yeniden ölç. Ayrıntılar, LCP/CLS, önce/sonra ve ham rapor bağlantıları: [LIGHTHOUSE_RAPORU.md](LIGHTHOUSE_RAPORU.md).

### GitHub Pages — güncel yayın yapılandırması

Önceki Netlify ayar dosyası kaldırıldı. [Astro’nun resmî GitHub Pages rehberindeki](https://docs.astro.build/en/guides/deploy/github/) güncel action sürümleri kullanılır: `actions/checkout@v7`, `withastro/action@v6`, `actions/deploy-pages@v5`. Workflow `.github/workflows/deploy.yml` içindedir; `main` push ve `workflow_dispatch` ile çalışır. Node 24 kullanır. Resmî Astro action bağımlılıkları kurar, kontrol/build komutunu çalıştırır ve Pages artifact’ını yükler; deploy işi sonra bu artifact’ı yayınlar.

`astro.config.mjs`: `site: 'https://caferihsan.co'`; `base` tanımlı değildir. `public/CNAME` yalnız `caferihsan.co` içerir ve dist’e kopyalanır. Pages panelindeki custom domain ayarı ayrıca yapılmalıdır; CNAME dosyası tek başına hesap ayarını yapmaz. DNS kayıtlarını kullanıcı yönetecek; bu çalışmada DNS’e dokunulmadı.

#### Production / dev farkı

`getProjects()`, production’da her Markdown kaydının ham kaynağını tarar. Frontmatter, gövde, yorum veya görsel yolunda büyük/küçük harf fark etmeksizin `TODO` varsa kayıt dışlanır. Dev’de tüm kayıtlar kalır. Ortak filtre vaka rotası, ana sayfa, İşler/statik filtreler, sayaç, sıradaki iş, vaka OG ve llms için aynı listeyi sağlar. Derleme uyarısı hangi kayıtların dışlandığını söyler.

Şu an dokuz işin tamamında TODO var: production’da **0 vaka**, **12 HTML**, **12 OG**, **11 sitemap URL’si**. Seçili işler bölümü yalnız `Vaka çalışmaları hazırlanıyor.` satırını gösterir. Hero CV butonu/notu production’da yoktur; Hakkımda fotoğraf ve zaman çizelgesi yalnız dev’de görünür. Hakkımda’da PDF yokken pasif CV/notu da production’da gizlidir. Dev’de eski taslak görünümü korunur.

Yayınlamak için gerçek içerikleri tamamla, TODO yorumlarını da kaldır ve geçici `todo-kapak.png` yolunu gerçek kapakla değiştir. Yayın izni/görünürlük kararlarını doğrula. `taslak: true` temiz kaydı dışlamaz; noindex olarak tutar. İçerik hazır olduğunda `taslak: false` ile indekslemeyi aç.

#### 1. GitHub’da public depo oluştur — gh olmadan

1. GitHub’da **cefuchan** hesabına giriş yap; [New repository](https://github.com/new) sayfasını aç.
2. Owner **cefuchan**, Repository name **caferihsan.co**, visibility **Public** seç.
3. Başlangıç README, .gitignore veya lisans ekleme; bu dosyalar yerel projede var. **Create repository** ile boş depoyu oluştur.

Hedef adres `https://github.com/cefuchan/caferihsan.co`; bu adres henüz oluşturulmuş/doğrulanmış bir repo sonucu olarak raporlanmıyor.

#### 2. Kaynak kodunu main’e gönder

Yerel Git deposu bu proje klasöründe `main` dalıyla hazırlandı. Git ad/e-posta kimliği bu makinede ayarlı değildi. Aşağıdaki GITHUB_EMAIL değerini kendi doğrulanmış veya GitHub Settings → Emails ekranındaki noreply adresinle değiştir; yer tutucuyla commit oluşturma.

```powershell
Set-Location -LiteralPath 'C:\Users\cafer\Documents\Codex\2026-11-30\files-mentioned-by-the-user-caferihsan\outputs\caferihsan-co'
git config user.name "Cafer İhsan Arpacı"
git config user.email "GITHUB_EMAIL"
git add .
git status --short
git commit -m "Prepare portfolio for GitHub Pages"
git remote -v
git push -u origin main
```

`origin`, `https://github.com/cefuchan/caferihsan.co.git` hedefine ayarlandı. Git gerektiğinde normal GitHub oturum açma akışını açar. `.env`, `.env.*` (örnek dosya hariç), `node_modules`, `dist`, `.astro` ve ham Lighthouse raporları .gitignore ile dışarıda; `.env.example` boş örnek olarak kodla birlikte gider. İstersen commit öncesi `git ls-files --cached` ile gönderilecek listeyi incele.

#### 3. Pages ve custom domain

1. Oluşturduğun depoda **Settings → Pages → Build and deployment → Source** alanını **GitHub Actions** yap.
2. Aynı ekrandaki **Custom domain** alanına **caferihsan.co** yazıp **Save** seç.
3. DNS kontrolü henüz başarılı olmayabilir; DNS’i kullanıcı ayarlayacak. Bu aşamada DNS kaydı değiştirme adımı yoktur.
4. **Actions → Deploy to GitHub Pages** workflow’unu aç. İlk push Pages etkinleşmeden başarısız olduysa **Re-run all jobs** seç; alternatif olarak **Run workflow → main → Run workflow** ile elle tetikle.
5. Hem **build** hem **deploy** yeşil **Success** olmalı. Bu uzak sonucu burada doğrulayamadım; `gh` CLI ve oturumlu GitHub API erişimi mevcut değildi.

İleride gh CLI kurulursa eşdeğer Pages API işlemleri:

```powershell
# Önce cefuchan hesabıyla oturum aç; workflow dosyası pushlamak için workflow scope gerekir.
gh auth login --hostname github.com --git-protocol https --scopes workflow
gh api user --jq .login
# Pages henüz oluşturulmadıysa:
gh api --method POST repos/cefuchan/caferihsan.co/pages -f build_type=workflow
# Pages zaten varsa veya kaynağı güncellemek için:
gh api --method PUT repos/cefuchan/caferihsan.co/pages -f build_type=workflow -f cname=caferihsan.co
gh workflow run deploy.yml --repo cefuchan/caferihsan.co --ref main
gh run list --repo cefuchan/caferihsan.co --workflow deploy.yml --limit 1
# Liste sonucundaki gerçek run kimliğini kullan:
gh run watch RUN_ID --repo cefuchan/caferihsan.co --exit-status
```

Workflow standart `github.token` değerini yalnız build tarafında GitHub repo listesini almak için kullanır; istemciye aktarılmaz. API başarısızsa yedek ve gizli sayaç davranışı korunur. Formspree etkinleştirilmedi.

#### Yerel doğrulama

```powershell
npm ci
npm run check
npm run build
npm run verify:seo
npm run verify:polish
npm run verify:production
```

Bu kontroller workflow’un build komutunda da çalışır. YAML/Pages dosyaları, TODO’nun frontmatter/gövde/yorum içinde yakalanması, dışlanan vaka/OG/listeler/llms ve production geçici alanlarının gizlenmesi doğrulanır. Geçici TODO’suz kayıtla 1 temiz vakanın/listenin/OG’nin/llms ve sitemap’in üretildiği de test edildi; test dosyaları kaldırıldı ve gerçek içerikle son build alındı. Önceki Lighthouse raporu eski taslak vaka görünümüne aittir; yeni production’da o vaka 404 döner.

### Doldurulacak her şey

[TODO_LISTESI.md](TODO_LISTESI.md), ortak dosyaları, 13 repo alanını ve dokuz iş dosyasının 169 TODO satırını dosya/satır bazında tam olarak listeler. CV, portre, üç zaman çizelgesi satırı, araç doğrulaması, iletişim/env ve sosyal adresler de dahildir. `npm run todos` ile kaynaklardan tekrar üret.
