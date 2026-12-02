import { site, disciplines, getSocials } from '../data/site';
import { getProjects, publicProject, type Project } from './projects';
import { embeddedCv } from '../content/cv-gomulu';

export function cleanText(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() && !/TODO/i.test(value) ? value.trim().replace(/\s+/g, ' ') : undefined;
}
function limit(value: string, length: number) {
  if (value.length <= length) return value;
  const shortened = value.slice(0, length - 1);
  const space = shortened.lastIndexOf(' ');
  return `${shortened.slice(0, space > length / 2 ? space : shortened.length).trimEnd()}…`;
}
export function canonicalPath(path: string) {
  return path === '/404' || path === '/404.html' ? '/404.html' : path.replace(/\/+$/, '') || '/';
}
export const absolute = (path: string) => new URL(path, site.url).href;
export const ogSlug = (path: string) => path === '/' ? 'index' : canonicalPath(path).slice(1).replace(/\//g, '-').replace(/\.html$/, '');
export interface SeoPage { path: string; title: string; description: string; heading: string; project?: Project; }
const staticPages: SeoPage[] = [
  { path: '/gomuluyazilim', ...embeddedCv.seo, heading: `${embeddedCv.name}\nGömülü yazılım` },
  { path: '/', title: 'Cafer İhsan Arpacı — Fikirden yayına, tek elden.', description: site.metaDescription, heading: 'Fikirden yayına,\ntek elden.' },
  { path: '/isler', title: 'İşler — Cafer İhsan Arpacı', description: 'Strateji, tasarım, video, kod, SEO ve reklam alanlarındaki işlerimi incele. Projeleri disipline göre keşfet.', heading: 'İşler.' },
  { path: '/kod', title: 'Kod ve GitHub projeleri — Cafer İhsan Arpacı', description: 'Müşteri siteleri, uygulamalar ve araçlar. Cafer İhsan Arpacı’nın GitHub projeleri, kaynak kodları ve canlı bağlantıları.', heading: 'Kod.' },
  { path: '/hakkimda', title: 'Hakkımda — Cafer İhsan Arpacı', description: 'Cafer İhsan Arpacı’nın çalışma yaklaşımı, altı disiplini bir araya getiren üretim süreci, kullandığı araçlar ve özgeçmişi.', heading: 'Altı disiplin,\ntek masa.' },
  { path: '/iletisim', title: 'İletişim — Cafer İhsan Arpacı', description: 'Bir fikrin, projen veya birlikte çalışma önerin mi var? Stratejiden yayına uzanan dijital üretim için Cafer İhsan Arpacı ile iletişime geç.', heading: 'Birlikte üretelim.' },
  { path: '/_kit', title: 'Bileşen kiti — caferihsan.co', description: 'caferihsan.co Kimlik v3: butonlar, etiketler, proje kartları ve altı disiplin paneli. Kâğıt ve Gece temalarını incele.', heading: 'Bileşen kiti.' },
  { path: '/404.html', title: 'Sayfa bulunamadı — caferihsan.co', description: 'Aradığın sayfa burada yok. Cafer İhsan Arpacı’nın ana sayfasına dön veya strateji, tasarım, video, kod, SEO ve reklam işlerini keşfet.', heading: 'Bu sayfa\nburada yok.' },
];
export async function getSeoPages(): Promise<SeoPage[]> {
  return [
    ...staticPages.filter(page => import.meta.env.DEV || page.path !== '/_kit'),
    ...disciplines.map(item => ({ path: `/isler/d/${item.slug}`, title: `${item.name} işleri — Cafer İhsan Arpacı`, description: `${item.name} disiplinindeki proje ve çalışmaları incele. Cafer İhsan Arpacı’nın ${item.name.toLocaleLowerCase('tr-TR')} alanındaki işlerini bu sayfada keşfet.`, heading: `${item.name} işleri.` })),
    ...(await getProjects()).map(project => {
      const data = publicProject(project);
      const title = cleanText(data.title) ?? `Vaka ${data.slug}`;
      return { path: `/isler/${data.slug}`, title: limit(`${title} — caferihsan.co`, 60), description: cleanText(data.ozet) ?? `${title} projesinin kapsamı ve çalışma süreci. Cafer İhsan Arpacı’nın işlerinden bir vaka.`, heading: title, project };
    }),
  ].map(page => ({ ...page, title: limit(page.title, 60), description: limit(page.description, 155) }));
}

// Remove the whole unfinished field, including nested objects and array entries.
export function cleanStructured(value: unknown): unknown {
  if (typeof value === 'string') return cleanText(value);
  if (Array.isArray(value)) {
    const result = value.map(cleanStructured).filter(item => item !== undefined);
    return result.length ? result : undefined;
  }
  if (value && typeof value === 'object') {
    const result = Object.fromEntries(Object.entries(value).map(([key, item]) => [key, cleanStructured(item)]).filter(([, item]) => item !== undefined));
    return Object.keys(result).length ? result : undefined;
  }
  return value === null || value === undefined ? undefined : value;
}
export function person() {
  return { '@type': 'Person', '@id': absolute('/#person'), name: site.name, alternateName: site.brand, url: absolute('/'), description: site.description,
    jobTitle: 'Çok disiplinli dijital üretici', address: { '@type': 'PostalAddress', addressLocality: 'Ankara', addressCountry: 'TR' },
    knowsAbout: ['Strateji', 'Marka tasarımı', 'Video prodüksiyon', 'Web geliştirme', 'SEO', 'GEO', 'Meta Ads', 'Google Ads'], sameAs: [...getSocials().map(item => item.href), 'https://kaptantechdigital.com', 'https://eniyiseofirmasi.com'] };
}
export function structuredData(page: SeoPage) {
  let graph: unknown[] = [];
  if (page.path === '/') graph = [person(), { '@type': 'WebSite', '@id': absolute('/#website'), name: site.brand, url: absolute('/'), description: site.description, inLanguage: 'tr-TR', publisher: { '@id': absolute('/#person') } }];
  if (page.path === '/hakkimda') graph = [{ '@type': 'ProfilePage', '@id': absolute('/hakkimda#profile'), url: absolute('/hakkimda'), name: page.title, description: site.description, mainEntity: person() }];
  if (page.project) {
    const data = publicProject(page.project);
    graph = [person(), { '@type': 'CreativeWork', '@id': absolute(`${page.path}#work`), url: absolute(page.path), name: cleanText(data.title), description: cleanText(data.ozet), author: { '@id': absolute('/#person') }, inLanguage: 'tr-TR', about: data.disiplinler.map(slug => ({ '@type': 'Thing', name: disciplines.find(item => item.slug === slug)?.name })), dateCreated: data.yil ? String(data.yil) : undefined },
      { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Ana sayfa', item: absolute('/') }, { '@type': 'ListItem', position: 2, name: 'İşler', item: absolute('/isler') }, { '@type': 'ListItem', position: 3, name: cleanText(data.title) ?? 'Vaka', item: absolute(page.path) } ] }];
  }
  return graph.length ? cleanStructured({ '@context': 'https://schema.org', '@graph': graph }) : undefined;
}
export function jsonLd(value: unknown) {
  return JSON.stringify(cleanStructured(value)).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}
