export const site = {
  name: 'Cafer İhsan Arpacı',
  brand: 'caferihsan.co',
  url: 'https://caferihsan.co',
  description: "Cafer İhsan Arpacı, strateji, tasarım, video, yazılım, SEO/GEO ve reklamı tek elden yürüten çok disiplinli bir dijital üretici; Kaptan Tech Digital'in ve eniyiseofirmasi.com'un kurucusu.",
  metaDescription: 'Strateji, tasarım, video, yazılım, SEO/GEO ve reklam. Cafer İhsan Arpacı’nın çok disiplinli dijital çalışma alanı. Fikirden yayına, tek elden.',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/caferihsan.co/' },
    { label: 'GitHub', href: 'https://github.com/cefuchan' },
    { label: 'LinkedIn', href: '' }, // TODO: LinkedIn profil URL’si.
    { label: 'YouTube', href: '' }, // TODO: YouTube kanal URL’si.
  ],
};

// Empty profile fields remain editable without producing placeholder links.
export function getSocials() {
  return site.socials.filter(profile => /^https:\/\//.test(profile.href) && !/TODO|\[|\]/i.test(profile.href));
}

export const navigation = [
  { label: 'İşler', href: '/isler' },
  { label: 'Kod', href: '/kod' },
  { label: 'Hakkımda', href: '/hakkimda' },
  { label: 'İletişim', href: '/iletisim' },
];

export const disciplines = [
  { slug: 'strateji', name: 'Strateji', label: 'STRATEJİ · 01' },
  { slug: 'tasarim', name: 'Tasarım', label: 'TASARIM · 02' },
  { slug: 'video', name: 'Video', label: 'VİDEO · 03' },
  { slug: 'kod', name: 'Kod', label: 'KOD · 04' },
  { slug: 'seo', name: 'SEO', label: 'SEO · 05' },
  { slug: 'reklam', name: 'Reklam', label: 'REKLAM · 06' },
] as const;
