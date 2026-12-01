import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { parse } from 'yaml';
import ts from 'typescript';
import config from '../astro.config.mjs';

const read = path => readFile(path, 'utf8');
const js = ts.transpileModule(await read('src/lib/publication.ts'), { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { hasPendingContent } = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
assert(hasPendingContent('---\ntitle: "TODO: başlık"\n---\nBilinen kapsam.'));
assert(hasPendingContent('---\ntitle: "Başlık"\n---\n<!-- TODO: yayın izni -->'));
assert(hasPendingContent('---\ntitle: "Başlık"\n---\n## Süreç\nTODO: yazılacak.'));
assert(hasPendingContent('kapak: todo-kapak.png'));
assert(!hasPendingContent('---\ntitle: "Başlık"\n---\nDoğrulanmış içerik.'));
const entries = await Promise.all((await readdir('src/content/isler')).filter(name => name.endsWith('.md')).map(async name => {
  const source = await read(`src/content/isler/${name}`);
  return { ...parse(source.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]), excluded: hasPendingContent(source) };
}));
const home = await read('dist/index.html');
const works = await read('dist/isler/index.html');
const llms = await read('dist/llms.txt');
const sitemap = await read('dist/sitemap-0.xml');
const ready = entries.filter(entry => !entry.excluded);
for (const entry of entries) {
  assert.equal(existsSync(`dist/isler/${entry.slug}/index.html`), !entry.excluded, `Vaka yayını: ${entry.slug}`);
  assert.equal(existsSync(`dist/og/isler-${entry.slug}.png`), !entry.excluded, `Vaka OG: ${entry.slug}`);
  if (entry.excluded) for (const text of [home, works, llms, sitemap]) assert(!text.includes(`/isler/${entry.slug}`), `Dışlanan vaka bağlantısı: ${entry.slug}`);
}
const cardCount = html => (html.match(/class="project-card focus-frame"/g) ?? []).length;
assert.equal(cardCount(home), ready.filter(entry => entry.secili).length);
assert.equal(cardCount(works), ready.length);
if (!ready.some(entry => entry.secili)) {
  const section = home.match(/<section[^>]*home-selected[^>]*>([\s\S]*?)<\/section>/)[1];
  assert(section.includes('Vaka çalışmaları hazırlanıyor.'));
  assert.equal((section.match(/<p\b/g) ?? []).length, 1);
  assert(!section.includes('<h2') && !section.includes('<a '));
}
for (const discipline of ['strateji', 'tasarim', 'video', 'kod', 'seo', 'reklam']) {
  const html = await read(`dist/isler/d/${discipline}/index.html`);
  assert.equal(cardCount(html), ready.filter(entry => entry.disiplinler.includes(discipline)).length);
  for (const entry of entries.filter(entry => entry.excluded)) assert(!html.includes(`/isler/${entry.slug}`));
}
const hero = home.match(/<section[^>]*\bhero\b[^>]*>([\s\S]*?)<\/section>/)[1];
assert(!hero.includes('TODO'));
const hasCv = existsSync('public/cv/cafer-ihsan-arpaci-cv.pdf');
assert.equal(hero.includes('CV indir'), hasCv);
if (hasCv) {
  assert(hero.includes('/cv/cafer-ihsan-arpaci-cv.pdf'));
  assert.equal((await readFile('dist/cv/cafer-ihsan-arpaci-cv.pdf')).equals(await readFile('public/cv/cafer-ihsan-arpaci-cv.pdf')), true);
}
const about = await read('dist/hakkimda/index.html');
assert(!about.includes('TODO') && !about.includes('portrait-pending') && !about.includes('career-timeline'));
assert(about.includes('about-intro--text-only'));
assert.equal((await read('public/CNAME')).trim(), 'caferihsan.co');
assert.equal((await read('dist/CNAME')).trim(), 'caferihsan.co');
assert.equal(config.site, 'https://caferihsan.co');
assert(!Object.hasOwn(config, 'base'));
assert(!existsSync('netlify.toml'));
const workflow = parse(await read('.github/workflows/deploy.yml'));
assert.deepEqual(workflow.on.push.branches, ['main']);
assert(Object.hasOwn(workflow.on, 'workflow_dispatch'));
assert(workflow.jobs.build.steps.some(step => step.uses === 'withastro/action@v6'));
assert(workflow.jobs.deploy.steps.some(step => step.uses === 'actions/deploy-pages@v5'));
assert.equal(workflow.jobs.deploy.needs, 'build');
assert.equal(workflow.permissions.pages, 'write');
assert.equal(workflow.permissions['id-token'], 'write');
console.log(`Başarılı: ${entries.filter(entry => entry.excluded).length} TODO içeren iş dışlandı, ${ready.length} temiz iş yayınlandı; listeler/vakalar/OG/llms, production geçici alanları ve Pages dosyaları doğrulandı.`);
