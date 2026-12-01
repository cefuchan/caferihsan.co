import { getCollection, type CollectionEntry } from 'astro:content';
import { disciplines } from '../data/site';
import { hasPendingContent } from './publication';

const projectSources = import.meta.glob<string>('../content/isler/*.md', { query: '?raw', import: 'default', eager: true });

export type Project = CollectionEntry<'isler'>;
export type Discipline = typeof disciplines[number]['slug'];

export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('isler');
  const slugs = new Set<string>();
  for (const project of projects) {
    if (slugs.has(project.data.slug)) throw new Error(`Tekrarlanan iş slug’ı: ${project.data.slug}`);
    slugs.add(project.data.slug);
  }
  const visible = import.meta.env.PROD ? projects.filter(project => {
    const filename = project.filePath?.replace(/\\/g, '/').split('/').at(-1) ?? `${project.id}.md`;
    const source = projectSources[`../content/isler/${filename}`];
    if (typeof source !== 'string') throw new Error(`İş kaynağı bulunamadı: ${filename}`);
    return !hasPendingContent(source);
  }) : projects;
  return visible.sort((a, b) => (a.data.sira ?? Number.MAX_SAFE_INTEGER) - (b.data.sira ?? Number.MAX_SAFE_INTEGER) || a.data.title.localeCompare(b.data.title, 'tr'));
}

export function filterProjects(projects: Project[], discipline?: string): Project[] {
  return discipline ? projects.filter(project => project.data.disiplinler.some(item => item === discipline)) : projects;
}

// Keep customer names, domains, images and case copy out of the rendered view
// when hidden. Slugs are unchanged; this flag does not anonymize URLs.
export function publicProject(project: Project) {
  const data = project.data;
  if (!data.musteriAdiGizli) return data;
  return {
    ...data,
    title: `${data.sektor} projesi`,
    ozet: 'Projenin kapsamı yayın iznine göre paylaşılacak.',
    marka: undefined,
    canli: undefined,
    kod: undefined,
    kapak: undefined,
    gorseller: [],
    sonuc: [],
    rol: 'Paylaşılabilecek rol bilgisi eklenecek.',
    sure: undefined,
    araclar: [],
    teslim: undefined,
  };
}
