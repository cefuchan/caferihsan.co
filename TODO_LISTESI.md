# Doldurulacak içerikler — dosya dosya

Bu liste mevcut kaynaklardan üretilmiştir. Gerçek bilgi ekle; ölçüm, tarih, URL veya müşteri izni uydurma. Formspree kullanıcı kararıyla sonraya bırakıldı. LinkedIn/YouTube adresleri de sonra eklenecek.

## Ortak dosyalar

### `src/data/site.ts`

- [ ] LinkedIn kaydının boş `href` alanına gerçek profil URL’si.
- [ ] YouTube kaydının boş `href` alanına gerçek kanal URL’si.
Doldurunca footer, iletişim, sameAs ve llms aynı adresleri kullanır. Boşken bağlantı/JSON-LD değeri üretilmez.

### `.env` / `.env.example`

- [ ] `CONTACT_EMAIL`: sayfada gösterilecek gerçek iletişim e-postası.
- [ ] `FORMSPREE_ID`: daha sonra verilecek gerçek form kimliği; şimdilik boş ve form pasif.
- [ ] `GITHUB_TOKEN`: yalnız API limiti için isteğe bağlı build değişkeni; zorunlu değil. Repoya yazma.

### `public/cv/cafer-ihsan-arpaci-cv.pdf`

- [x] Kullanıcının verdiği CV PDF’i eklendi; ana sayfa ve Hakkımda bağlantıları açık.

### `src/pages/hakkimda.astro`

- [ ] Üç zaman çizelgesi satırının her biri: gerçek tarih, dönüm noktası, o dönemdeki çalışma/rol bilgisi.
- [ ] Portre paneli: gerçek fotoğrafı yerel görsel olarak ekle, açıklamasını yaz ve TODO alanını değiştir.
- [ ] Araçlar ızgarasını doğrula/düzelt: Figma; Adobe Premiere / After Effects; CapCut; HTML / CSS / JS; Astro; Search Console; GA4; Meta Ads; Google Ads.
CV, ortak PDF dosyasından gelir. Uzun anlatım ve tanım cümlesi verilen metinlerdir; yeniden yazılmaları gerekmiyor.

### `src/data/repo-ayarlari.json`

Her reponun `aciklama` alanı boş bırakıldı. GitHub açıklaması doluysa ona öncelik verilir. İsteğe bağlı `canli` yalnız gerçek URL biliniyorsa doldurulur; boşsa GitHub homepage kullanılır. Gizli repoların açıklamaları şu an görünmez.

- [ ] `deccrane.github.io`: elle açıklama; isteğe bağlı canlı URL.
- [ ] `whatsapp-frontend`: elle açıklama; isteğe bağlı canlı URL.
- [ ] `kaptantechdigital`: elle açıklama; isteğe bağlı canlı URL.
- [ ] `cefuchan`: elle açıklama; isteğe bağlı canlı URL (gizli).
- [ ] `turanconceptwebdesign.github.io`: elle açıklama; isteğe bağlı canlı URL.
- [ ] `inklab`: elle açıklama; isteğe bağlı canlı URL.
- [ ] `randevula`: elle açıklama; isteğe bağlı canlı URL.
- [ ] `umutankaraotokurtarma.github.io`: elle açıklama; isteğe bağlı canlı URL.
- [ ] `bs-mimarlik.github.io`: elle açıklama; isteğe bağlı canlı URL.
- [ ] `mk-psikoloji-web-design.github.io`: elle açıklama; isteğe bağlı canlı URL.
- [ ] `siltem.github.io`: elle açıklama; isteğe bağlı canlı URL.
- [ ] `patika-javascript-time`: elle açıklama; isteğe bağlı canlı URL (gizli).
- [ ] `patika-homework-Asian-Kitchen-Menu`: elle açıklama; isteğe bağlı canlı URL (gizli).

### `src/data/repos.json`

- [ ] İsteğe bağlı: GitHub erişimi kesildiğinde de liste görmek istersen gerçek API yanıtından fork/arşiv/özel olmayan kayıtları yedekle. Başlangıç yedeği bilinçli olarak `[]`; zorunlu değil.

## Dokuz iş dosyasındaki eksikler

Aşağıda frontmatter, gövde ve yorumlardaki bütün TODO satırları dosyadaki sırasıyla yer alır. Satır numaraları bu rapor üretilirken geçerlidir. Aynı yayın izni hatırlatması iki yerde bulunabilir.

### `src/content/isler/biletopya.md`

20 eksik/hatırlatma satırı.

- [ ] Satır 5: `yil: null # TODO: Gerçek proje yılı.`
- [ ] Satır 7: `# TODO: Varsa bağlı marka; bilinmediği için eklenmedi.`
- [ ] Satır 9: `rol: "TODO: Üstlendiğim rol ve sorumluluklar."`
- [ ] Satır 10: `sure: "TODO: Çalışmanın süresi."`
- [ ] Satır 11: `araclar: ["TODO: Kullanılan araçlar."]`
- [ ] Satır 12: `teslim: "TODO: Teslim edilen dosyalar, sayfalar veya içerikler."`
- [ ] Satır 13: `# TODO: Canlı URL doğrulanınca canli alanını ekle.`
- [ ] Satır 14: `# TODO: Paylaşılabilir repo URL’si varsa kod alanını ekle.`
- [ ] Satır 15: `kapak: ../../assets/todo-kapak.png # TODO: Gerçek kapak görseliyle değiştir.`
- [ ] Satır 16: `kapakAlt: "TODO: Gerçek görselin açıklaması."`
- [ ] Satır 17: `kapakTaslak: true # TODO: Gerçek kapak eklendiğinde false yap.`
- [ ] Satır 18: `gorseller: [] # TODO: Gerçek çıktı görsellerinin göreli yolları.`
- [ ] Satır 20: `musteriAdiGizli: false # TODO: Kullanıcı yayın iznine göre görünürlüğü belirleyecek; bu yerel bir taslak.`
- [ ] Satır 21: `sonuc: [] # TODO: Gerçek nitel sonuç veya ölçüm + kaynak + tarih. Rakam uydurma.`
- [ ] Satır 24: `taslak: true # TODO: İçerikler doğrulanıp tamamlandığında false yap.`
- [ ] Satır 31: `TODO: Başlangıçtaki sorunu ve hedefi 2–3 cümleyle, gerçek bilgilere dayanarak ekle.`
- [ ] Satır 35: `1. **STRATEJİ** · TODO: Platformun hedefini ve kullanıcı akışlarını anlat.`
- [ ] Satır 36: `2. **TASARIM** · TODO: Arayüz tasarımında üstlendiğin rolü açıkla.`
- [ ] Satır 37: `3. **KOD** · TODO: Giriş, ödeme, QR ve yönetim özelliklerinin mevcut durumunu ayrı ayrı belirt.`
- [ ] Satır 40: `<!-- TODO: Müşteri işi ise yayın iznini ve musteriAdiGizli değerini kontrol et. -->`

### `src/content/isler/caferihsan-kimlik.md`

18 eksik/hatırlatma satırı.

- [ ] Satır 5: `yil: null # TODO: Gerçek proje yılı.`
- [ ] Satır 9: `rol: "TODO: Üstlendiğim rol ve sorumluluklar."`
- [ ] Satır 10: `sure: "TODO: Çalışmanın süresi."`
- [ ] Satır 11: `araclar: ["TODO: Kullanılan araçlar."]`
- [ ] Satır 12: `teslim: "TODO: Teslim edilen dosyalar, sayfalar veya içerikler."`
- [ ] Satır 13: `# TODO: Canlı URL doğrulanınca canli alanını ekle.`
- [ ] Satır 14: `# TODO: Paylaşılabilir repo URL’si varsa kod alanını ekle.`
- [ ] Satır 15: `kapak: ../../assets/todo-kapak.png # TODO: Gerçek kapak görseliyle değiştir.`
- [ ] Satır 16: `kapakAlt: "TODO: Gerçek görselin açıklaması."`
- [ ] Satır 17: `kapakTaslak: true # TODO: Gerçek kapak eklendiğinde false yap.`
- [ ] Satır 18: `gorseller: [] # TODO: Gerçek çıktı görsellerinin göreli yolları.`
- [ ] Satır 20: `musteriAdiGizli: false # TODO: Kullanıcı yayın iznine göre görünürlüğü belirleyecek; bu yerel bir taslak.`
- [ ] Satır 21: `sonuc: [] # TODO: Gerçek nitel sonuç veya ölçüm + kaynak + tarih. Rakam uydurma.`
- [ ] Satır 24: `taslak: true # TODO: İçerikler doğrulanıp tamamlandığında false yap.`
- [ ] Satır 31: `TODO: Başlangıçtaki sorunu ve hedefi 2–3 cümleyle, gerçek bilgilere dayanarak ekle.`
- [ ] Satır 35: `1. **STRATEJİ** · TODO: Altı disiplini “Fikirden yayına, tek elden.” mesajında bir araya getirme kararını anlat.`
- [ ] Satır 36: `2. **TASARIM** · TODO: Seçim çerçevesi, dört tutamak, Kâğıt/Gece temaları ve disiplin panellerinin kullanımını göster.`
- [ ] Satır 39: `<!-- TODO: Müşteri işi ise yayın iznini ve musteriAdiGizli değerini kontrol et. -->`

### `src/content/isler/dec-crane.md`

18 eksik/hatırlatma satırı.

- [ ] Satır 5: `yil: null # TODO: Gerçek proje yılı.`
- [ ] Satır 9: `rol: "TODO: Üstlendiğim rol ve sorumluluklar."`
- [ ] Satır 10: `sure: "TODO: Çalışmanın süresi."`
- [ ] Satır 11: `araclar: ["HTML","CSS","JavaScript","TODO: Diğer araçlar"]`
- [ ] Satır 12: `teslim: "TODO: Teslim edilen dosyalar, sayfalar veya içerikler."`
- [ ] Satır 14: `# TODO: Paylaşılabilir repo URL’si varsa kod alanını ekle.`
- [ ] Satır 15: `kapak: ../../assets/todo-kapak.png # TODO: Gerçek kapak görseliyle değiştir.`
- [ ] Satır 16: `kapakAlt: "TODO: Gerçek görselin açıklaması."`
- [ ] Satır 17: `kapakTaslak: true # TODO: Gerçek kapak eklendiğinde false yap.`
- [ ] Satır 18: `gorseller: [] # TODO: Gerçek çıktı görsellerinin göreli yolları.`
- [ ] Satır 20: `musteriAdiGizli: false # TODO: Kullanıcı yayın iznine göre görünürlüğü belirleyecek; bu yerel bir taslak.`
- [ ] Satır 21: `sonuc: [] # TODO: Gerçek nitel sonuç veya ölçüm + kaynak + tarih. Rakam uydurma.`
- [ ] Satır 24: `taslak: true # TODO: İçerikler doğrulanıp tamamlandığında false yap.`
- [ ] Satır 31: `TODO: Başlangıçtaki sorunu ve hedefi 2–3 cümleyle, gerçek bilgilere dayanarak ekle.`
- [ ] Satır 35: `1. **KOD** · TODO: Statik dönüşümdeki katkını, yapı kararlarını ve kapsamı anlat.`
- [ ] Satır 36: `2. **TASARIM** · TODO: Mevcut arayüzün nasıl korunduğunu gerçek ekranlarla göster.`
- [ ] Satır 37: `3. **SEO** · TODO: Türkçe/İngilizce sayfalar için yaptığın SEO çalışmalarını doğrula.`
- [ ] Satır 40: `<!-- TODO: Müşteri işi ise yayın iznini ve musteriAdiGizli değerini kontrol et. -->`

### `src/content/isler/dolfin.md`

19 eksik/hatırlatma satırı.

- [ ] Satır 5: `yil: null # TODO: Gerçek proje yılı.`
- [ ] Satır 7: `# TODO: Varsa bağlı marka; bilinmediği için eklenmedi.`
- [ ] Satır 9: `rol: "TODO: Üstlendiğim rol ve sorumluluklar."`
- [ ] Satır 10: `sure: "TODO: Çalışmanın süresi."`
- [ ] Satır 11: `araclar: ["TODO: Kullanılan araçlar."]`
- [ ] Satır 12: `teslim: "TODO: Teslim edilen dosyalar, sayfalar veya içerikler."`
- [ ] Satır 13: `# TODO: Canlı URL doğrulanınca canli alanını ekle.`
- [ ] Satır 14: `# TODO: Paylaşılabilir repo URL’si varsa kod alanını ekle.`
- [ ] Satır 15: `kapak: ../../assets/todo-kapak.png # TODO: Gerçek kapak görseliyle değiştir.`
- [ ] Satır 16: `kapakAlt: "TODO: Gerçek görselin açıklaması."`
- [ ] Satır 17: `kapakTaslak: true # TODO: Gerçek kapak eklendiğinde false yap.`
- [ ] Satır 18: `gorseller: [] # TODO: Gerçek çıktı görsellerinin göreli yolları.`
- [ ] Satır 20: `musteriAdiGizli: false # TODO: Kullanıcı yayın iznine göre görünürlüğü belirleyecek; bu yerel bir taslak.`
- [ ] Satır 21: `sonuc: [] # TODO: Gerçek nitel sonuç veya ölçüm + kaynak + tarih. Rakam uydurma.`
- [ ] Satır 24: `taslak: true # TODO: İçerikler doğrulanıp tamamlandığında false yap.`
- [ ] Satır 31: `TODO: Başlangıçtaki sorunu ve hedefi 2–3 cümleyle, gerçek bilgilere dayanarak ekle.`
- [ ] Satır 35: `1. **KOD** · TODO: Statik yapının gerçek teknolojilerini ve kendi katkını yaz.`
- [ ] Satır 36: `2. **SEO** · TODO: Uyguladığın SEO çalışmalarını somut sayfa örnekleriyle açıkla.`
- [ ] Satır 39: `<!-- TODO: Müşteri işi ise yayın iznini ve musteriAdiGizli değerini kontrol et. -->`

### `src/content/isler/eniyiseofirmasi.md`

18 eksik/hatırlatma satırı.

- [ ] Satır 5: `yil: null # TODO: Gerçek proje yılı.`
- [ ] Satır 9: `rol: "TODO: Üstlendiğim rol ve sorumluluklar."`
- [ ] Satır 10: `sure: "TODO: Çalışmanın süresi."`
- [ ] Satır 11: `araclar: ["TODO: Kullanılan araçlar."]`
- [ ] Satır 12: `teslim: "TODO: Teslim edilen dosyalar, sayfalar veya içerikler."`
- [ ] Satır 14: `# TODO: Paylaşılabilir repo URL’si varsa kod alanını ekle.`
- [ ] Satır 15: `kapak: ../../assets/todo-kapak.png # TODO: Gerçek kapak görseliyle değiştir.`
- [ ] Satır 16: `kapakAlt: "TODO: Gerçek görselin açıklaması."`
- [ ] Satır 17: `kapakTaslak: true # TODO: Gerçek kapak eklendiğinde false yap.`
- [ ] Satır 18: `gorseller: [] # TODO: Gerçek çıktı görsellerinin göreli yolları.`
- [ ] Satır 20: `musteriAdiGizli: false # TODO: Kullanıcı yayın iznine göre görünürlüğü belirleyecek; bu yerel bir taslak.`
- [ ] Satır 21: `sonuc: [] # TODO: Gerçek nitel sonuç veya ölçüm + kaynak + tarih. Rakam uydurma.`
- [ ] Satır 24: `taslak: true # TODO: İçerikler doğrulanıp tamamlandığında false yap.`
- [ ] Satır 31: `TODO: Başlangıçtaki sorunu ve hedefi 2–3 cümleyle, gerçek bilgilere dayanarak ekle.`
- [ ] Satır 35: `1. **STRATEJİ** · TODO: Rehberlerin hedef kitlesini ve içerik planını açıkla.`
- [ ] Satır 36: `2. **KOD** · TODO: Sitenin gerçek teknik yapısını ve kendi katkını ekle.`
- [ ] Satır 37: `3. **SEO** · TODO: SEO/GEO yaklaşımını somut sayfa örnekleriyle anlat.`
- [ ] Satır 40: `<!-- TODO: Müşteri işi ise yayın iznini ve musteriAdiGizli değerini kontrol et. -->`

### `src/content/isler/lavinia.md`

19 eksik/hatırlatma satırı.

- [ ] Satır 5: `yil: null # TODO: Gerçek proje yılı.`
- [ ] Satır 7: `# TODO: Varsa bağlı marka; bilinmediği için eklenmedi.`
- [ ] Satır 9: `rol: "TODO: Üstlendiğim rol ve sorumluluklar."`
- [ ] Satır 10: `sure: "TODO: Çalışmanın süresi."`
- [ ] Satır 11: `araclar: ["TODO: Kullanılan araçlar."]`
- [ ] Satır 12: `teslim: "TODO: Teslim edilen dosyalar, sayfalar veya içerikler."`
- [ ] Satır 13: `# TODO: Canlı URL doğrulanınca canli alanını ekle.`
- [ ] Satır 14: `# TODO: Paylaşılabilir repo URL’si varsa kod alanını ekle.`
- [ ] Satır 15: `kapak: ../../assets/todo-kapak.png # TODO: Gerçek kapak görseliyle değiştir.`
- [ ] Satır 16: `kapakAlt: "TODO: Gerçek görselin açıklaması."`
- [ ] Satır 17: `kapakTaslak: true # TODO: Gerçek kapak eklendiğinde false yap.`
- [ ] Satır 18: `gorseller: [] # TODO: Gerçek çıktı görsellerinin göreli yolları.`
- [ ] Satır 20: `musteriAdiGizli: false # TODO: Kullanıcı yayın iznine göre görünürlüğü belirleyecek; bu yerel bir taslak.`
- [ ] Satır 21: `sonuc: [] # TODO: Gerçek nitel sonuç veya ölçüm + kaynak + tarih. Rakam uydurma.`
- [ ] Satır 24: `taslak: true # TODO: İçerikler doğrulanıp tamamlandığında false yap.`
- [ ] Satır 31: `TODO: Başlangıçtaki sorunu ve hedefi 2–3 cümleyle, gerçek bilgilere dayanarak ekle.`
- [ ] Satır 35: `1. **STRATEJİ** · TODO: Hikâyenin hedefini ve anlatı fikrini yaz.`
- [ ] Satır 36: `2. **VİDEO** · TODO: Çekim, kurgu ve diğer teslimlerdeki rolünü ve kapsamı açıkla.`
- [ ] Satır 39: `<!-- TODO: Müşteri işi ise yayın iznini ve musteriAdiGizli değerini kontrol et. -->`

### `src/content/isler/miorma.md`

18 eksik/hatırlatma satırı.

- [ ] Satır 5: `yil: null # TODO: Gerçek proje yılı.`
- [ ] Satır 7: `# TODO: Varsa bağlı marka; bilinmediği için eklenmedi.`
- [ ] Satır 9: `rol: "TODO: Üstlendiğim rol ve sorumluluklar."`
- [ ] Satır 10: `sure: "TODO: Çalışmanın süresi."`
- [ ] Satır 11: `araclar: ["TODO: Kullanılan araçlar."]`
- [ ] Satır 12: `teslim: "TODO: Teslim edilen dosyalar, sayfalar veya içerikler."`
- [ ] Satır 13: `# TODO: Canlı URL doğrulanınca canli alanını ekle.`
- [ ] Satır 14: `# TODO: Paylaşılabilir repo URL’si varsa kod alanını ekle.`
- [ ] Satır 15: `kapak: ../../assets/todo-kapak.png # TODO: Gerçek kapak görseliyle değiştir.`
- [ ] Satır 16: `kapakAlt: "TODO: Gerçek görselin açıklaması."`
- [ ] Satır 17: `kapakTaslak: true # TODO: Gerçek kapak eklendiğinde false yap.`
- [ ] Satır 18: `gorseller: [] # TODO: Gerçek çıktı görsellerinin göreli yolları.`
- [ ] Satır 20: `musteriAdiGizli: false # TODO: Kullanıcı yayın iznine göre görünürlüğü belirleyecek; bu yerel bir taslak.`
- [ ] Satır 21: `sonuc: [] # TODO: Gerçek nitel sonuç veya ölçüm + kaynak + tarih. Rakam uydurma.`
- [ ] Satır 24: `taslak: true # TODO: İçerikler doğrulanıp tamamlandığında false yap.`
- [ ] Satır 31: `TODO: Başlangıçtaki sorunu ve hedefi 2–3 cümleyle, gerçek bilgilere dayanarak ekle.`
- [ ] Satır 35: `1. **TASARIM** · TODO: Logo fikrini, varyantlarını ve teslim kapsamını anlat.`
- [ ] Satır 38: `<!-- TODO: Müşteri işi ise yayın iznini ve musteriAdiGizli değerini kontrol et. -->`

### `src/content/isler/superbubble.md`

21 eksik/hatırlatma satırı.

- [ ] Satır 5: `yil: null # TODO: Gerçek proje yılı.`
- [ ] Satır 7: `# TODO: Varsa bağlı marka; bilinmediği için eklenmedi.`
- [ ] Satır 9: `rol: "TODO: Üstlendiğim rol ve sorumluluklar."`
- [ ] Satır 10: `sure: "TODO: Çalışmanın süresi."`
- [ ] Satır 11: `araclar: ["TODO: Kullanılan araçlar."]`
- [ ] Satır 12: `teslim: "TODO: Teslim edilen dosyalar, sayfalar veya içerikler."`
- [ ] Satır 13: `# TODO: Canlı URL doğrulanınca canli alanını ekle.`
- [ ] Satır 14: `# TODO: Paylaşılabilir repo URL’si varsa kod alanını ekle.`
- [ ] Satır 15: `kapak: ../../assets/todo-kapak.png # TODO: Gerçek kapak görseliyle değiştir.`
- [ ] Satır 16: `kapakAlt: "TODO: Gerçek görselin açıklaması."`
- [ ] Satır 17: `kapakTaslak: true # TODO: Gerçek kapak eklendiğinde false yap.`
- [ ] Satır 18: `gorseller: [] # TODO: Gerçek çıktı görsellerinin göreli yolları.`
- [ ] Satır 20: `musteriAdiGizli: false # TODO: Kullanıcı yayın iznine göre görünürlüğü belirleyecek; bu yerel bir taslak.`
- [ ] Satır 21: `sonuc: [] # TODO: Gerçek nitel sonuç veya ölçüm + kaynak + tarih. Rakam uydurma.`
- [ ] Satır 24: `taslak: true # TODO: İçerikler doğrulanıp tamamlandığında false yap.`
- [ ] Satır 31: `TODO: Başlangıçtaki sorunu ve hedefi 2–3 cümleyle, gerçek bilgilere dayanarak ekle.`
- [ ] Satır 35: `1. **STRATEJİ** · TODO: Marka ve içerik yaklaşımının dayanağını anlat.`
- [ ] Satır 36: `2. **TASARIM** · TODO: Marka sisteminin kapsamını ve hazırladığın öğeleri göster.`
- [ ] Satır 37: `3. **VİDEO** · TODO: Gerçek çekim ve kurgu sürecindeki rolünü belirt.`
- [ ] Satır 38: `4. **REKLAM** · TODO: Yürüttüğün reklam işlerinin kapsamını yaz; ölçüm yoksa sayı ekleme.`
- [ ] Satır 41: `<!-- TODO: Müşteri işi ise yayın iznini ve musteriAdiGizli değerini kontrol et. -->`

### `src/content/isler/vosso-mobilya.md`

18 eksik/hatırlatma satırı.

- [ ] Satır 5: `yil: null # TODO: Gerçek proje yılı.`
- [ ] Satır 7: `# TODO: Varsa bağlı marka; bilinmediği için eklenmedi.`
- [ ] Satır 9: `rol: "TODO: Üstlendiğim rol ve sorumluluklar."`
- [ ] Satır 10: `sure: "TODO: Çalışmanın süresi."`
- [ ] Satır 11: `araclar: ["Search Console","TODO: Diğer araçlar"]`
- [ ] Satır 12: `teslim: "TODO: Teslim edilen dosyalar, sayfalar veya içerikler."`
- [ ] Satır 14: `# TODO: Paylaşılabilir repo URL’si varsa kod alanını ekle.`
- [ ] Satır 15: `kapak: ../../assets/todo-kapak.png # TODO: Gerçek kapak görseliyle değiştir.`
- [ ] Satır 16: `kapakAlt: "TODO: Gerçek görselin açıklaması."`
- [ ] Satır 17: `kapakTaslak: true # TODO: Gerçek kapak eklendiğinde false yap.`
- [ ] Satır 18: `gorseller: [] # TODO: Gerçek çıktı görsellerinin göreli yolları.`
- [ ] Satır 20: `musteriAdiGizli: false # TODO: Kullanıcı yayın iznine göre görünürlüğü belirleyecek; bu yerel bir taslak.`
- [ ] Satır 21: `sonuc: [] # TODO: Gerçek nitel sonuç veya ölçüm + kaynak + tarih. Rakam uydurma.`
- [ ] Satır 24: `taslak: true # TODO: İçerikler doğrulanıp tamamlandığında false yap.`
- [ ] Satır 31: `TODO: Başlangıçtaki sorunu ve hedefi 2–3 cümleyle, gerçek bilgilere dayanarak ekle.`
- [ ] Satır 35: `1. **SEO** · TODO: Kurulum kapsamını, yaptığın kontrolleri ve kendi rolünü belirt.`
- [ ] Satır 36: `2. **SEO** · TODO: Search Console verisini kaynak ve tarih aralığıyla ekle; veri yoksa sonuç rakamı yazma.`
- [ ] Satır 39: `<!-- TODO: Müşteri işi ise yayın iznini ve musteriAdiGizli değerini kontrol et. -->`

## Şablonlarda görünen TODO’ların kaynakları

- `src/pages/index.astro`: gerçek PDF varsa Hero CV bağlantısı tüm ortamlarda görünür; dosya yoksa TODO notu yalnız dev’de görünür.
- `src/pages/hakkimda.astro`: fotoğraf ve üç zaman çizelgesi satırı burada doldurulur; TODO alanları yalnız dev’de görünür. Production’da gerçek CV PDF’i varsa CV bağlantısı açılır.
- `src/pages/iletisim.astro`: e-posta notu CONTACT_EMAIL ile kalkar.
- `src/components/ProjeKarti.astro`: yıl notu iş dosyasından gelir. Kapaklarda otomatik web görüntüsü, video/artboard çerçevesi veya tipografik yedek kullanılır; gri TODO kutusu gösterilmez.
- `src/pages/isler/[slug].astro`: yıl, rol, süre, araçlar, teslim, görseller ve sonuçlar ilgili Markdown dosyasından gelir; bu şablonda sahte değer doldurma.
- `src/components/IslerListesi.astro`: taslak uyarısı taslak iş kaldığı sürece görünür.
- `src/assets/todo-kapak.png`: ortak geçici görsel. Her işte gerçek kapak yolu ve kapakAlt metni girilip kapakTaslak false yapılınca kullanımı biter.

## İçerik tamamlandığında

- [ ] Her müşteri dosyasında yayın izni ve `musteriAdiGizli` kararını doğrula. Bu alan URL slug’ını anonimleştirmez; gizlilik gerekiyorsa slug ve URL’yi de gözden geçir.
- [ ] Gerçek yıl ve diğer bilgiler hazırsa ilgili dosyada `taslak: false` yap. Vakanın noindex’i kalkar ve sitemap’e otomatik girer. `durum` işin yayında/tamamlandı/devam ediyor durumudur; taslak içerik kararıyla karıştırma.
- [ ] TODO yorumlarını, metinlerini ve geçici todo-kapak.png yolunu tamamladıkça kaldır. Ham kaynağında TODO kalan dosya production’da hiçbir vaka/listede/OG/llms içinde yayınlanmaz. Dev’de görünür. Yalnız taslak bayrağını kapatmak bu filtreyi aşmaz.
- [ ] `npm run check`, `npm run build`, `npm run verify:seo`, `npm run verify:polish`, `npm run verify:production` çalıştır. Build dışladığı dosyaları uyarır; OG/llms/sitemap güncellenir.
- [ ] İçerik değiştikçe `npm run todos` ile bu listeyi yenile.

Toplam: dokuz iş dosyasında 169 TODO satırı. Test örnekleri, doğrulama hata mesajları, geçmiş README anlatımı ve bu rapor içerik eksikliği sayılmadı.
