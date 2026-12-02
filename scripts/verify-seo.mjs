import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import ts from 'typescript';
import sharp from 'sharp';
import { parse } from 'yaml';

const root = resolve('dist');
const read = path => readFile(path, 'utf8');
const importTs = source => import(`data:text/javascript;base64,${Buffer.from(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText).toString('base64')}`);
const { hasPendingContent } = await importTs(await read('src/lib/publication.ts'));
const github = await importTs(await read('src/lib/github.ts'));
const actualSettings = JSON.parse(await read('src/data/repo-ayarlari.json'));
const settings = { ...actualSettings, repolar: Object.fromEntries(Object.keys(actualSettings.repolar).map(name => [name, { aciklama: '', canli: '' }])) };
const fixture = ['inklab', 'cefuchan', 'patika-javascript-time', 'randevula', 'deccrane.github.io', 'kaptantechdigital', 'patika-homework-Asian-Kitchen-Menu', 'other'].map(name => ({ name, html_url: `https://github.com/cefuchan/${name}`, description: null, language: 'HTML', updated_at: '2026-01-02T00:00:00Z', homepage: name === 'deccrane.github.io' ? 'https://example.org' : null }));
const normalized = github.normalizeRepositories([...fixture, { ...fixture[0], name: 'fork', html_url: 'https://github.com/cefuchan/fork', fork: true }, { ...fixture[0], name: 'archive', html_url: 'https://github.com/cefuchan/archive', archived: true }]);
const result = github.applyRepoSettings({ repos: normalized, count: normalized.length, source: 'github' }, settings);
assert.equal(result.count, 5);
assert.deepEqual(result.repos.slice(0, 4).map(repo => repo.name), settings.oneCikanlar);
assert.equal(result.repos[0].homepage, 'https://example.org/');
assert.equal(result.repos[0].description, null);
const manual = structuredClone(settings);
manual.repolar.inklab.aciklama = 'Elle girilen test açıklaması';
let described = github.applyRepoSettings({ repos: normalized, count: 8, source: 'github' }, manual);
assert.equal(described.repos.find(repo => repo.name === 'inklab').description, manual.repolar.inklab.aciklama);
described = github.applyRepoSettings({ repos: normalized.map(repo => ({ ...repo, description: 'GitHub açıklaması' })), count: 8, source: 'github' }, manual);
assert(described.repos.every(repo => repo.description === 'GitHub açıklaması'));
assert.equal(github.applyRepoSettings({ repos: normalized, count: null, source: 'fallback' }, settings).count, null);
assert.equal(github.safeWebUrl('javascript:alert(1)'), null);

// Inject only collection dependencies, retaining the actual SEO implementation.
const siteSource = (await read('src/data/site.ts')).replace(/^export /gm, '');
const embeddedCvSource = (await read('src/content/cv-gomulu.ts')).replace(/^export /gm, '');
const seoSource = (await read('src/lib/seo.ts')).replace(/^import .*;\r?\n/gm, '').replace(/import\.meta\.env\.DEV/g, 'false');
const seo = await importTs(`${siteSource}\n${embeddedCvSource}\nconst getProjects = async () => []; const publicProject = project => project.data;\n${seoSource}`);
const cleaned = seo.cleanStructured({ good: 'Bilinen veri', bad: 'TODO: Eksik', nested: ['TODO', 'HTML'], empty: null });
assert.deepEqual(cleaned, { good: 'Bilinen veri', nested: ['HTML'] });
assert(!seo.jsonLd({ text: '</script><script>alert(1)</script>' }).includes('<'));
assert(!JSON.stringify(seo.structuredData({ path: '/isler/test', title: 'Test', description: 'Test', heading: 'Test', project: { data: { title: 'TODO: Başlık', ozet: 'TODO: Özet', yil: null, disiplinler: ['kod'] } } })).includes('TODO'));
assert(!seo.person().sameAs.some(url => !url || /\[|\]/.test(url)));
assert(!((await seo.getSeoPages()).some(page => page.path === '/_kit')));

async function walk(dir) {
  const results = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = resolve(dir, entry.name);
    if (entry.isDirectory()) results.push(...await walk(path));
    else if (entry.name.endsWith('.html')) results.push(path);
  }
  return results;
}
const decode = text => text.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#(x[0-9a-f]+|\d+);/gi, (_, value) => String.fromCodePoint(value.startsWith('x') ? parseInt(value.slice(1), 16) : Number(value)));
const titles = new Set(), descriptions = new Set(), indexed = new Set();
const htmlFiles = await walk(root);
assert(!htmlFiles.some(file => file.includes('_kit')), 'Bileşen kiti production çıktısında olmamalı.');
const definition = seo.person().description;
for (const file of htmlFiles) {
  const html = await read(file);
  const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1];
  assert(head, file);
  assert(!/TODO/i.test(head), `TODO meta: ${file}`);
  const title = decode(head.match(/<title>(.*?)<\/title>/)?.[1] ?? '');
  const meta = (name, property = 'name') => decode(head.match(new RegExp(`<meta ${property}="${name}" content="([^"]*)"`))?.[1] ?? '');
  const description = meta('description');
  assert(title.length > 0 && title.length <= 60 && !titles.has(title), `Benzersiz title <=60: ${file}`);
  assert(description.length > 0 && description.length <= 155 && !descriptions.has(description), `Benzersiz description <=155: ${file}`);
  titles.add(title); descriptions.add(description);
  const canonical = head.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert(canonical?.startsWith('https://caferihsan.co/'));
  assert.equal(meta('og:url', 'property'), canonical);
  assert.equal(meta('og:title', 'property'), title);
  assert.equal(meta('og:description', 'property'), description);
  assert.equal(meta('twitter:card'), 'summary_large_image');
  assert.equal(meta('twitter:title'), title);
  assert.equal(meta('twitter:description'), description);
  const ogImage = meta('og:image', 'property');
  assert.equal(meta('twitter:image'), ogImage);
  const dimensions = await sharp(resolve(root, new URL(ogImage).pathname.slice(1))).metadata();
  assert.equal(dimensions.width, 1200); assert.equal(dimensions.height, 630);
  if (!meta('robots').includes('noindex')) indexed.add(canonical);
  const schemaText = head.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  const graph = schemaText ? JSON.parse(schemaText)['@graph'] : [];
  const pathname = new URL(canonical).pathname;
  if (pathname === '/') {
    assert.deepEqual(graph.map(item => item['@type']), ['Person', 'WebSite']);
    assert(graph.every(item => item.description === definition));
  }
  if (pathname === '/hakkimda') {
    assert.equal(graph[0]['@type'], 'ProfilePage');
    assert.equal(graph[0].mainEntity.description, definition);
  }
  if (/^\/isler\/[^/]+$/.test(pathname)) {
    assert(graph.some(item => item['@type'] === 'CreativeWork'));
    assert.equal(graph.find(item => item['@type'] === 'BreadcrumbList').itemListElement.length, 3);
    const date = graph.find(item => item['@type'] === 'CreativeWork').dateCreated;
    if (date) assert(/^\d{4}$/.test(date), 'Yıl bilgisine uydurma ay/gün eklenmemeli.');
  }
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  assert(/<main id="icerik" tabindex="-1"/.test(html), `İçeriğe geç hedefi: ${file}`);
  assert(/class="skip-link focus-frame" href="#icerik"/.test(html), `İçeriğe geç bağlantısı: ${file}`);
  for (const anchor of html.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/g)) {
    assert(/class="[^"]*\bfocus-frame\b/.test(anchor[0]) && anchor[0].includes('selection-corners'), `Çerçevesiz bağlantı: ${file}: ${anchor[0].slice(0,160)}`);
  }
  for (const button of html.matchAll(/<button\b[^>]*>[\s\S]*?<\/button>/g)) assert(/class="[^"]*\bfocus-frame\b/.test(button[0]) && button[0].includes('selection-corners'), `Çerçevesiz düğme: ${file}`);
}
const sitemap = await read(resolve(root, 'sitemap-0.xml'));
assert.deepEqual(new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])), indexed);
assert((await read(resolve(root, 'robots.txt'))).includes('Sitemap: https://caferihsan.co/sitemap-index.xml'));
const llms = await read(resolve(root, 'llms.txt'));
assert.equal(llms, await read('public/llms.txt'));
assert(llms.includes(definition) && !/TODO/i.test(llms));
const projectSources = await Promise.all((await readdir('src/content/isler')).filter(file => file.endsWith('.md')).map(file => read(`src/content/isler/${file}`)));
const selectedCount = projectSources.filter(source => !hasPendingContent(source) && parse(source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '').secili).length;
assert.equal((llms.split('## Seçili işler')[1].split('## Profiller')[0].match(/^- /gm) ?? []).length, selectedCount);
const kod = await read(resolve(root, 'kod/index.html'));
assert(!kod.includes('Açıklama eklenmemiş'));
for (const hidden of settings.gizlenecekler) assert(!kod.includes(`<h3>${hidden}</h3>`));
const repoCards = kod.match(/<h3>[^<]+<\/h3>/g) ?? [];
const home = await read(resolve(root, 'index.html'));
const counter = home.match(/data-repo-count[^>]*>(\d+)/)?.[1];
if (counter) assert.equal(Number(counter), repoCards.length);
assert(home.includes('data-ready="false"'), 'Form pasif kalmalı.');
assert(repoCards.length ? kod.includes('Müşteri siteleri') || kod.includes('Uygulamalar ve araçlar') : kod.includes('Depo listesi şu anda yüklenemiyor.') || kod.includes('Henüz açık bir repo yok.'));
console.log(`Başarılı: ${htmlFiles.length} sayfa, ${indexed.size} sitemap URL’si, ${titles.size} benzersiz SEO/OG seti; repo ayarları, TODO temizliği, JSON-LD, llms ve pasif form.`);
console.log(`Repo kartı: ${repoCards.length}; ana sayfa sayacı: ${counter ?? 'gizli'}.`);
