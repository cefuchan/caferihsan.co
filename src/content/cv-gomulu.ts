export interface EmbeddedProject {
  slug: string;
  title: string;
  subtitle: string;
  status: 'Planlandı' | 'Geliştiriliyor' | 'Tamamlandı';
  technologies: string[];
  goal: string;
  scope: string[];
  why: string;
  repo: string;
}

export const embeddedCv = {
  name: 'Cafer İhsan Arpacı',
  location: 'Ankara, Türkiye',
  eyebrow: 'GÖMÜLÜ YAZILIM · JUNIOR',
  subtitle: 'Gömülü yazılıma geçiş yapan junior geliştirici · C / C++ · Python',
  summary: '2022’den beri 12+ web projesinde geliştirme deneyimim ve .NET/React ekibinde departman yönetimi geçmişim var. Siemens Healthineers bünyesinde laboratuvar cihazlarıyla çalışırken prosedüre bağlı test ve doğrulama disiplini kazandım. Şu an C/C++ ve mikrodenetleyiciler üzerine kendimi geliştiriyorum; Bilgisayar Programcılığı eğitimim devam ediyor.',
  focus: { title: 'Şimdiki odak', text: 'Web geliştirme ve laboratuvar deneyimimi, cihazlarla çalışan yazılımlar geliştirme hedefine taşıyorum.', labels: ['C / C++', 'Mikrodenetleyiciler', 'Test / doğrulama'] },
  contact: { github: 'https://github.com/cefuchan', email: 'caferihsanco@gmail.com' },
  // Yalnız bu başvuruya uygun, kullanıcı tarafından sağlanan PDF eklenmeli.
  pdf: '/cv/cafer-ihsan-arpaci-gomulu-cv.pdf',
  seo: { title: 'Gömülü yazılım CV — Cafer İhsan Arpacı', description: 'C/C++ ve mikrodenetleyiciler üzerine gelişen junior geliştirici. Web geliştirme ve laboratuvar deneyimi, proje yol haritası ve eğitim.' },
  roadmap: {
    title: 'Yol haritası.',
    introduction: 'Gömülü sistemler için üzerinde çalıştığım projeler. Her proje tamamlandıkça kodu ve sonuçlarıyla buraya ekleniyor.',
    projects: [
      {
        slug: 'labtemp', title: 'LabTemp', subtitle: 'Laboratuvar soğuk zincir izleme cihazı', status: 'Planlandı',
        technologies: ['ESP32', 'ESP-IDF', 'FreeRTOS', 'MQTT'],
        goal: 'Laboratuvar soğuk zincirini izleyen, bağlantı kesintilerini gözeten bir cihaz geliştirmeyi hedefliyorum.',
        scope: ['SHT31 I2C sürücüsü', 'Ayrı FreeRTOS görevleri ve kuyruklar', 'Eşik alarmı', 'Wi-Fi kopmasında yerel tamponlama', 'MQTT ile canlı web paneli', 'OTA güncelleme'],
        why: 'Laboratuvar geçmişimdeki soğuk zincir hassasiyetini, sensör verisi ve eşik takibiyle çalışan bir projeye taşımak istiyorum.', repo: '',
      },
      {
        slug: 'uart-komut', title: 'Bare-metal UART', subtitle: 'Komut yorumlayıcı', status: 'Planlandı',
        technologies: ['STM32F4', 'C', 'Register seviyesi'],
        goal: 'Donanım soyutlama katmanı kullanmadan sürücü ve komut yorumlayıcı geliştirmeyi hedefliyorum.',
        scope: ['HAL’siz GPIO / UART / timer sürücüleri', 'Kesme tabanlı UART ve ring buffer', 'Komut yorumlayıcı', 'Makefile ve arm-none-eabi-gcc', 'Unity birim testleri', 'GitHub Actions CI'],
        why: 'Cihaz kalibrasyonundaki kontrollü komut ve yanıt yaklaşımını, register seviyesini öğrenmek için bir hedefe dönüştürmek istiyorum.', repo: '',
      },
      {
        slug: 'embedded-linux', title: 'Embedded Linux', subtitle: 'Özel Linux imajı', status: 'Planlandı',
        technologies: ['Raspberry Pi', 'Buildroot', 'U-Boot'],
        goal: 'Sensör verisi okuyan bir servis içeren, ölçülebilir ve doğrulanabilir minimal Linux imajı oluşturmayı hedefliyorum.',
        scope: ['Minimal imaj', 'U-Boot yapılandırması', 'I2C sensör için device tree overlay', 'i2c-dev ile okuyan C servisi', 'İmaj boyutu ve açılış süresi ölçümü', 'Python doğrulama betiği'],
        why: 'Laboratuvardaki prosedüre bağlı test disiplinini, imajın tekrarlanabilir biçimde doğrulanmasına taşımak istiyorum.', repo: '',
      },
    ] satisfies EmbeddedProject[],
  },
  experience: {
    title: 'Deneyim.',
    items: [
      { role: 'Social Media & Video Content Producer', organization: 'Ajans Dijital Pusulam', period: 'Eyl 2026 – Günümüz', points: ['İçerik takvimi, video üretimi, revizyon, müşteri onayı ve yayın akışında teslim takibi.'], pending: '' },
      { role: 'Kurucu & Web Geliştirici', organization: 'KAPTANtech', period: '2022 – Günümüz', points: ['12+ müşteri sitesi ve girişim projesinde web geliştirme.', 'Dec Crane kurumsal sitesinin yeniden yapılandırılması ve Biletopya platformu üzerine çalışma.'], pending: 'TODO: Dec Crane “~10 kat” performans ifadesinin kaynağını ve ölçüm koşullarını doğrula.' },
      { role: 'Yazılım Departmanı Müdürü', organization: 'Sonya Community', period: 'Nis–Tem 2025', points: ['.NET, React.js ve web teknolojileriyle yürütülen projelerde departman süreçleri ve ekip koordinasyonu.'], pending: '' },
      { role: 'Klinik Laboratuvar Stajyeri', organization: 'Siemens Healthineers, CCN Holding, Gazi Üni.', period: 'Haz 2024 – May 2025', points: ['Klinik laboratuvar cihazları, biyokimya ve numune analizi iş akışlarıyla çalışma; prosedüre bağlı test ve doğrulama disiplini.'], pending: '' },
    ],
  },
  education: { title: 'Eğitim.', items: [
    { program: 'Bilgisayar Programcılığı', institution: 'Açıköğretim', status: 'Devam ediyor' },
    { program: 'Tıbbi Laboratuvar Teknikleri', institution: 'Ankara Yıldırım Beyazıt Üniversitesi', status: 'Mezun' },
  ] },
  skills: { title: 'Beceriler.', used: { title: 'Kullandığım', items: ['JavaScript', 'HTML/CSS', 'Python', 'Git/GitHub', 'Linux terminal', 'Trello / Asana / Notion / Jira', '.NET/React ekip deneyimi'] }, learning: { title: 'Öğreniyorum', items: ['C/C++', 'ESP32 / ESP-IDF', 'FreeRTOS', 'STM32 bare-metal', 'UART / I2C / SPI', 'MQTT', 'Buildroot / U-Boot', 'device tree'] } },
  // Sertifikalar, dil seviyesi ve e-posta: kullanıcının sağladığı mevcut CV.
  certificates: { title: 'Sertifikalar', items: ['How To Use Ahrefs — Ahrefs Academy', 'SEO Essentials with Semrush', 'Google Dijital Pazarlama', 'Web Tasarım ve Programlama', 'freeCodeCamp Responsive Web Design'] },
  languages: { title: 'Diller', items: ['Türkçe — Ana dil', 'İngilizce — Orta / B1'] },
};
