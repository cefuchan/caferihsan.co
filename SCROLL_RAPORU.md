# Scroll animasyonları

Bölüm başlıkları, proje kartları, disiplin panelleri, rakamlar ve marka ailesi kartları 24 px aşağıdan, opacity 0 → 1 olarak geliyor. Süre 600 ms; easing cubic-bezier(.2,.7,.2,1). Observer threshold 0.15; girişte unobserve edilir. Grid satırları gerçek yerleşime göre hesaplanır: ilk altı öğe 0/80/160/240/320/400 ms, sonraki öğeler 0 ms gecikmeyle gelir.

Hero sırası: üst etiket, birinci başlık satırı, ikinci başlık satırı, paragraf, buton grubu; aralar 100 ms. İkinci satırın girişinden sonra çerçeve scaleX ile belirir; köşe tutamakları son aşamada görünür. Bütün yeni animasyonlar transform/opacity kullanır. Mevcut video oynatma kafası da left animasyonundan transform animasyonuna çevrildi.

Gizleme sınıfı sunucudan gönderilmez; yalnız çalışan JavaScript ekler. JS kapalı/yüklenmemişse görünür içerik kalır. Reduced-motion başlangıçta açıksa gizleme/Observer kurulmaz; sonradan açılırsa bütün öğeler görünür son duruma geçer. Klavye odağı gizli hedefe gelirse bekleme/animasyon atlanır. Panel iç hareketi dış girişin tamamlanmasını bekler; medya tercihi değişince tekrar oynamaz.

## JavaScript bütçesi

Önceki Git index kaynakları geçici derlenip güncel kaynaklarla tekrar derlendi; güncel dosyalar geri getirildi. HTML içindeki yürütülebilir inline JS ve kullanılan dış JS dosyaları bayt olarak toplandı; JSON-LD sayılmadı. Sıkıştırma varsayımı kullanılmadı.

| Sayfa | Önce | Sonra | Ek |
|---|---:|---:|---:|
| Ana sayfa / İletişim | 4.445 B | 6.377 B | 1.932 B |
| Kod | 3.150 B | 5.082 B | 1.932 B |
| İşler ve altı statik filtre | 3.051 B | 4.688 B | 1.637 B |
| Hakkımda / 404 | 2.035 B | 3.672 B | 1.637 B |

Yeni scroll modülü ve mevcut panel entegrasyonu dahil en yüksek ek yük 1.932 bayt: hem 2.000 B hem 2 KiB sınırının altında. Kütüphane eklenmedi. Scriptler küçük inline modüller olarak derlenir; ek JS ağ isteği oluşmaz.

## Mobil Lighthouse: önce / sonra

Lighthouse 13.6.0; aynı yerel production preview, varsayılan mobil/simulated Slow 4G. Ham HTML/JSON raporları `reports/lighthouse/scroll-before` ve `reports/lighthouse/scroll-after` altında yerel olarak saklandı (Git’te yok).

| Sayfa | Performans önce → sonra | CLS önce → sonra | LCP önce → sonra | Son TBT |
|---|---:|---:|---:|---:|
| `/` | 100 → 99 | 0 → 0 | 0,8 s → 2,0 s | 0 ms |
| `/isler` | 100 → 100 | 0 → 0 | 0,8 s → 0,8 s | 0 ms |
| `/kod` | 100 → 100 | 0 → 0 | 0,8 s → 0,8 s | 0 ms |

Son ölçümlerde erişilebilirlik, en iyi uygulamalar ve SEO üç sayfada da 100. Production’da TODO içeren bütün vakalar dışlandığı için bir 404 sayfası vaka sonucu olarak ölçülmedi.

**Performansın aynen kalması şartı tam karşılanmadı.** Hero paragrafı LCP öğesi; istenen gecikmeli 600 ms opacity girişi bu öğenin görünme zamanını ileri alıyor. Stil hesaplamaları toplandı, giriş tamamlanması animationend ile izlendi ve ek modül ağ istekleri kaldırıldı. İlk denemede görülen 96 puan/200 ms TBT, son sürümde 99 puan/0 ms TBT oldu. CLS artışı yok. Kalan 1 puanlık farkı gizlemek için animasyon süresi, sıra veya Lighthouse koşulları değiştirilmedi.

## Kontroller

`npm run verify:scroll`: Observer eşiği, tek sefer, sekiz öğede gecikme sınırı, hero sırası, çerçeve/tutamak sırası, reduced-motion/Observer yedeği, klavye görünürlüğü ve HTML’nin gizleme sınıfı taşımaması.

`npm run verify:polish`: panel iç hareketinin reveal:done olayına kadar başlamaması ve bir kez oynaması dahil mevcut kontroller. SEO ve production filtre testleri de geçti. Gerçek production build alındı. Bu aşamada commit/push/deploy yapılmadı.
