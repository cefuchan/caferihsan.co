import type { APIRoute } from 'astro';
import { site, disciplines, getSocials } from '../data/site';
import { getProjects, publicProject } from '../lib/projects';
import { absolute, cleanText } from '../lib/seo';

export const GET: APIRoute = async () => {
  const projects = await getProjects();
  const lines = [
    `# ${site.name} — ${site.brand}`, '', `> ${site.description}`, '',
    '## Disiplinler', '', disciplines.map(item => item.name).join(' · '), '',
    '## Sayfalar', '',
    `- [Ana sayfa](${absolute('/')})`, `- [İşler](${absolute('/isler')})`,
    `- [Kod](${absolute('/kod')}): GitHub projeleri ve kaynak kodları.`,
    `- [Hakkımda](${absolute('/hakkimda')}): Çalışma yaklaşımı ve araçlar.`,
    `- [İletişim](${absolute('/iletisim')})`, '',
    '## Disipline göre işler', '', ...disciplines.map(item => `- [${item.name}](${absolute(`/isler/d/${item.slug}`)})`), '',
    '## Seçili işler', '',
    ...projects.filter(project => project.data.secili).flatMap(project => {
      const data = publicProject(project);
      const title = cleanText(data.title);
      if (!title) return [];
      const summary = cleanText(data.ozet);
      return [`- [${title}](${absolute(`/isler/${data.slug}`)})${summary ? `: ${summary}` : ''}`];
    }), '',
    '## Profiller', '', ...getSocials().map(item => `- [${item.label}](${item.href})`), '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
