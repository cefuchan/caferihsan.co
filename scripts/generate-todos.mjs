import { readFile, readdir, writeFile } from 'node:fs/promises';
const read = path => readFile(path, 'utf8');
const lines = [
  '# Doldurulacak içerikler — dosya dosya', '',
  'Bu liste mevcut kaynaklardan üretilmiştir. Gerçek bilgi ekle; ölçüm, tarih, URL veya müşteri izni uydurma. Formspree kullanıcı kararıyla sonraya bırakıldı. LinkedIn/YouTube adresleri de sonra eklenecek.', '',
  '## Ortak dosyalar', '',
  '### `src/data/site.ts`', '',
  '- [ ] LinkedIn kaydının boş `href` alanına gerçek profil URL’si.',
  '- [ ] YouTube kaydının boş `href` alanına gerçek kanal URL’si.',
  'Doldurunca footer, iletişim, sameAs ve llms aynı adresleri kullanır. Boşken bağlantı/JSON-LD değeri üretilmez.', '',
  '### `.env` / `.env.example`', '',
  '- [ ] `CONTACT_EMAIL`: sayfada gösterilecek gerçek iletişim e-postası.',
  '- [ ] `FORMSPREE_ID`: daha sonra verilecek gerçek form kimliği; şimdilik boş ve form pasif.',
  '- [ ] `GITHUB_TOKEN`: yalnız API limiti için isteğe bağlı build değişkeni; zorunlu değil. Repoya yazma.', '',
  '### `public/cv/cafer-ihsan-arpaci-cv.pdf`', '',
  '- [x] Kullanıcının verdiği CV PDF’i eklendi; ana sayfa ve Hakkımda bağlantıları açık.', '',
  '### `src/pages/hakkimda.astro`', '',
  '- [ ] Üç zaman çizelgesi satırının her biri: gerçek tarih, dönüm noktası, o dönemdeki çalışma/rol bilgisi.',
  '- [ ] Portre paneli: gerçek fotoğrafı yerel görsel olarak ekle, açıklamasını yaz ve TODO alanını değiştir.',
  '- [ ] Araçlar ızgarasını doğrula/düzelt: Figma; Adobe Premiere / After Effects; CapCut; HTML / CSS / JS; Astro; Search Console; GA4; Meta Ads; Google Ads.',
  'CV, ortak PDF dosyasından gelir. Uzun anlatım ve tanım cümlesi verilen metinlerdir; yeniden yazılmaları gerekmiyor.', '',
  '### `src/data/repo-ayarlari.json`', '',
  'Her reponun `aciklama` alanı boş bırakıldı. GitHub açıklaması doluysa ona öncelik verilir. İsteğe bağlı `canli` yalnız gerçek URL biliniyorsa doldurulur; boşsa GitHub homepage kullanılır. Gizli repoların açıklamaları şu an görünmez.', '',
];
const repoSettings = JSON.parse(await read('src/data/repo-ayarlari.json'));
for (const [name, settings] of Object.entries(repoSettings.repolar)) {
  const pending = [];
  if (!settings.aciklama) pending.push('elle açıklama');
  if (!settings.canli) pending.push('isteğe bağlı canlı URL');
  if (pending.length) lines.push(`- [ ] \`${name}\`: ${pending.join('; ')}${repoSettings.gizlenecekler.includes(name) ? ' (gizli)' : ''}.`);
}
lines.push('', '### `src/data/repos.json`', '',
  '- [ ] İsteğe bağlı: GitHub erişimi kesildiğinde de liste görmek istersen gerçek API yanıtından fork/arşiv/özel olmayan kayıtları yedekle. Başlangıç yedeği bilinçli olarak `[]`; zorunlu değil.', '',
  '## Dokuz iş dosyasındaki eksikler', '',
  'Aşağıda frontmatter, gövde ve yorumlardaki bütün TODO satırları dosyadaki sırasıyla yer alır. Satır numaraları bu rapor üretilirken geçerlidir. Aynı yayın izni hatırlatması iki yerde bulunabilir.', '');
let count = 0;
for (const file of (await readdir('src/content/isler')).filter(file => file.endsWith('.md')).sort()) {
  const path = `src/content/isler/${file}`;
  const source = await read(path);
  const pending = source.split(/\r?\n/).flatMap((line, index) => /TODO/i.test(line) ? [{ line, number: index + 1 }] : []);
  count += pending.length;
  lines.push(`### \`${path}\``, '', `${pending.length} eksik/hatırlatma satırı.`, '');
  for (const item of pending) lines.push(`- [ ] Satır ${item.number}: \`${item.line.trim().replace(/`/g, "'")}\``);
  lines.push('');
}
lines.push('## Şablonlarda görünen TODO’ların kaynakları', '',
  '- `src/pages/index.astro`: gerçek PDF varsa Hero CV bağlantısı tüm ortamlarda görünür; dosya yoksa TODO notu yalnız dev’de görünür.',
  '- `src/pages/hakkimda.astro`: fotoğraf ve üç zaman çizelgesi satırı burada doldurulur; TODO alanları yalnız dev’de görünür. Production’da gerçek CV PDF’i varsa CV bağlantısı açılır.',
  '- `src/pages/iletisim.astro`: e-posta notu CONTACT_EMAIL ile kalkar.',
  '- `src/components/ProjeKarti.astro`: yıl notu iş dosyasından gelir. Kapaklarda otomatik web görüntüsü, video/artboard çerçevesi veya tipografik yedek kullanılır; gri TODO kutusu gösterilmez.',
  '- `src/pages/isler/[slug].astro`: yıl, rol, süre, araçlar, teslim, görseller ve sonuçlar ilgili Markdown dosyasından gelir; bu şablonda sahte değer doldurma.',
  '- `src/components/IslerListesi.astro`: taslak uyarısı taslak iş kaldığı sürece görünür.',
  '- `src/assets/todo-kapak.png`: ortak geçici görsel. Her işte gerçek kapak yolu ve kapakAlt metni girilip kapakTaslak false yapılınca kullanımı biter.', '',
  '## İçerik tamamlandığında', '',
  '- [ ] Her müşteri dosyasında yayın izni ve `musteriAdiGizli` kararını doğrula. Bu alan URL slug’ını anonimleştirmez; gizlilik gerekiyorsa slug ve URL’yi de gözden geçir.',
  '- [ ] Gerçek yıl ve diğer bilgiler hazırsa ilgili dosyada `taslak: false` yap. Vakanın noindex’i kalkar ve sitemap’e otomatik girer. `durum` işin yayında/tamamlandı/devam ediyor durumudur; taslak içerik kararıyla karıştırma.',
  '- [ ] TODO yorumlarını, metinlerini ve geçici todo-kapak.png yolunu tamamladıkça kaldır. Ham kaynağında TODO kalan dosya production’da hiçbir vaka/listede/OG/llms içinde yayınlanmaz. Dev’de görünür. Yalnız taslak bayrağını kapatmak bu filtreyi aşmaz.',
  '- [ ] `npm run check`, `npm run build`, `npm run verify:seo`, `npm run verify:polish`, `npm run verify:production` çalıştır. Build dışladığı dosyaları uyarır; OG/llms/sitemap güncellenir.',
  '- [ ] İçerik değiştikçe `npm run todos` ile bu listeyi yenile.', '',
  `Toplam: dokuz iş dosyasında ${count} TODO satırı. Test örnekleri, doğrulama hata mesajları, geçmiş README anlatımı ve bu rapor içerik eksikliği sayılmadı.`, '');
await writeFile('TODO_LISTESI.md', lines.join('\n'));
console.log(`TODO_LISTESI.md üretildi: 9 iş dosyası / ${count} TODO satırı; ortak alanlar ve 13 repo ayrıca listelendi.`);
