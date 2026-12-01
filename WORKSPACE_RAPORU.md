# Çalışma alanı / seçim çerçevesi animasyonları

Bu aşama önceki basit scroll reveal'in üzerine uygulanmıştır. Yeni istemci kütüphanesi eklenmedi; çalışma kodu vanilla TypeScript/JavaScript ve CSS'tir.

## Davranışlar

- Bölüm başlıkları kelimelere ayrılır. Her kelimenin maskesi overflow:hidden; içi translateY(100%) → 0, 60 ms aralıklı. Başlığın erişilebilir adı bütün cümle olarak korunur; satır sonları ve boşluklar korunur. Son kelime vurgulanır: dört çerçeve kenarı toplam 300 ms'de çizilir; köşeler sonraki 100 ms'de belirir. Animasyon bitince son durum kalır.
- Disiplinler ≥1024 px ve hareket tercihi normal olduğunda 300vh çalışma alanıdır. Sol başlık/bilgi, sağ panel destesi sticky kalır. Scroll ilerlemesi altı disiplinden birini seçer; panel scale(.96)/opacity(.5) → scale(1)/opacity(1) geçer. Tek mavi seçim çerçevesi FLIP ile 450 ms'de taşınır. Altı gerçek düğme klavye/fare alternatifi sunar. İnaktif panel içerikleri inert/aria-hidden; yalnız aktif filtre bağlantısı görünür ve odaklanabilir. Mobil/tablet ve JS kapalı durumda normal grid/liste kalır.
- Hero'nun üç mini paneli farklı katsayılarla kayar. Scroll ve pointer listener'ları passive, çizim requestAnimationFrame ile tek karede birleştirilir. X/Y vektörünün toplam uzunluğu 12 px ile sınırlanır; yalnız her ekseni ayrı sınırlamakla yetinilmez.
- Rakamlar görünür alanda bir kez, 0'dan gerçek içerik/API hedefine 900 ms cubic ease-out ile sayar. Tabular-nums kullanılır; ekran okuyucu için son hedef korunur. Yeni veya uydurma metrik eklenmedi.
- Proje kapakları hover/focus'ta scale(1.03). Kart çerçevesi dört kenarda sırayla 300 ms'de çizilir; köşeler en son gelir. Görsel kapak alanında kırpılır. Production'da taslak işler gizli olduğundan gerçek kart etkileşimi yerel dev İşler sayfasında test edildi.

Görsel hareketlerde yalnız transform/opacity animasyonu vardır. FLIP yeni konumu/boyutu bir kez yerleştirir; ara hareketi transform ile yapar, width/height/left/top tween edilmez. Yeni çerçeveler seçim mavisi kullanır. Mevcut tek Fosfor koordinatörü korunmuştur; sarı vurgu yalnız video oynatma kafasına aittir. SVG marka dosyaları değiştirilmedi.

## Reduced motion ve JS yedeği

Başlangıçta reduce varsa başlıklar son hâlindedir; sticky alan açılmaz, parallax/sayaç hareketi kurulmaz. Çalışma sırasında reduce açılırsa FLIP iptal edilir, paneller normal listeye döner, inert kaldırılır, parallax sıfırlanır, sayaçlar gerçek hedefe gider. Önceki reveal ve panel hareketleri de son durumlarına geçer. Testte çalışan animasyon ve gizli reveal sayısı sıfırdı.

JS kapalı/yüklenmediğinde sunucu HTML'si görünür içerik, bütün disiplin panelleri ve son rakamları içerir. Sticky/gizleme sınıfları sunucudan gönderilmez.

## JavaScript bütçesi

Production ana sayfasındaki bütün animasyon scriptleri (başlıklar, sticky/FLIP, parallax, sayaç, önceki reveal, panel iç hareketi ve Fosfor koordinasyonu) minify edilmiş çıktılarından gzip ile toplandı: **3.298 bayt**. Sınır 5.000 bayt olarak test edildi; 5 KiB sınırının da altındadır. Sayfa genelindeki form/tema kodu animasyon bütçesine dahil değildir. Ham test çıktısı `reports/workspace/verification.json` içindedir; üretilen raporlar Git'ten dışlanır.

## Mobil Lighthouse — son üretim çıktısı

Lighthouse 13.6.0; yerel static preview, varsayılan mobil/simulated Slow 4G. İşlev testi için kullanılan Chrome kapatıldıktan sonra ayrı ölçüm alındı.

| Performans | Erişilebilirlik | İyi uygulamalar | SEO | CLS | LCP | TBT |
|---:|---:|---:|---:|---:|---:|---:|
| 99 | 100 | 100 | 100 | 0 | 2,1 s | 70 ms |

Koşular arasında 99–100 performans görüldü; son koşu yukarıda aynen raporlandı. CLS ölçümlerde 0 kaldı. Bunlar yerel laboratuvar verileridir, canlı hosting/gerçek kullanıcı ölçümü değildir. Ham son rapor `reports/lighthouse/workspace-final/ana-sayfa.html` ve `.json` içinde saklandı.

## Doğrulama

`npm run verify:workspace`, izole headless Chrome'da gerçek DOM/CSS ile şunları doğruladı:

- 1440×1000: bölüm yüksekliği 3 viewport, altı kontrol, beş inert panel; Reklam'a geçiş ve çerçeve/panel sınırlarının 1 px içinde hizalanması.
- Sayaçlar 900 ms sonrasında 6 ve 11 gerçek hedeflerine ulaştı; tabular-nums etkin. Repo sayısı sonraki API yanıtıyla değişebilir.
- Üç parallax vektörü yaklaşık 4,8 / 8,4 / 12 px; hiçbiri 12 px'i aşmadı.
- Reduce açıldığında 0 çalışan animasyon, 0 gizli reveal; parallax sıfırlandı ve tüm panel içerikleri geri açıldı.
- 800 px tablet: sticky kapalı, inert yok. JS kapalı 1440 px: tüm paneller görünür, hedef rakamlar mevcut, gizleme sınıfı yok.
- Dev proje kartında dört kenar, 1,03 kapak ölçeği ve gerçek klavye :focus-visible doğrulandı. Runtime hatası yok.

Test için önce production build ve `npm run preview -- --port 4322`, ayrı terminalde `npm run dev` gerekir. Chrome farklı yerdeyse CHROME_PATH tanımla. Sonra `npm run verify:workspace` çalıştır. Görünüm örneği `reports/workspace/desktop.png` olarak kaydedilir. Önceki `verify:scroll`, `verify:polish`, `verify:seo`, `verify:production` kontrolleri de korunur. `npm run check` hata/uyarı vermeden tamamlandı.

Bu aşamada commit, push veya deploy yapılmadı; yerel geliştirme sunucusu açık bırakılır.
