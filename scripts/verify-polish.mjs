import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
import selectionLinks from '../integrations/selection-links.mjs';
import { markdownToHtml } from 'satteri';

const read = path => readFile(path, 'utf8');
const load = source => import(`data:text/javascript;base64,${Buffer.from(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText).toString('base64')}`);
const { initPanelMotion } = await load(await read('src/scripts/panel-motion.ts'));
const observers = [];
class Observer {
  observed = new Set(); stopped = false;
  constructor(callback) { this.callback = callback; observers.push(this); }
  observe(panel) { this.observed.add(panel); }
  unobserve(panel) { this.observed.delete(panel); }
  disconnect() { this.stopped = true; this.observed.clear(); }
  emit(panel, isIntersecting = true) { this.callback([{ target: panel, isIntersecting }]); }
}
function media(matches) {
  return { matches, addEventListener(_, callback) { this.callback = callback; }, change(matches) { this.matches = matches; this.callback?.({ matches }); } };
}
function panel() {
  let finish;
  const finished = new Promise(resolve => { finish = resolve; });
  return { dataset: {}, reads: 0, finish, closest() { return null; }, getAnimations() { this.reads++; return [{ finished }]; } };
}
const item = panel(), motion = media(false);
initPanelMotion([item], motion, Observer);
const observer = observers.at(-1);
assert.equal(item.dataset.panelState, 'pending');
observer.emit(item, false); assert.equal(item.reads, 0);
observer.emit(item); assert.equal(item.dataset.panelState, 'playing');
assert.equal(observer.observed.size, 0);
observer.emit(item); assert.equal(item.reads, 1, 'Tekrarlanan görünürlük animasyonu başlatmamalı.');
item.finish(); await new Promise(resolve => setTimeout(resolve, 0));
assert.equal(item.dataset.panelState, 'complete');
observer.emit(item); assert.equal(item.reads, 1);
const reduced = panel(), reducedMedia = media(true), count = observers.length;
initPanelMotion([reduced], reducedMedia, Observer);
assert.equal(observers.length, count); assert.equal(reduced.dataset.panelState, 'complete'); assert.equal(reduced.reads, 0);
reducedMedia.change(false); assert.equal(reduced.reads, 0);
const playing = panel(), unseen = panel(), dynamicMotion = media(false);
initPanelMotion([playing, unseen], dynamicMotion, Observer);
const dynamicObserver = observers.at(-1);
dynamicObserver.emit(playing);
dynamicMotion.change(true);
assert(dynamicObserver.stopped);
assert([playing, unseen].every(item => item.dataset.panelState === 'complete'));
dynamicMotion.change(false); dynamicObserver.emit(unseen);
assert.equal(unseen.reads, 0, 'Tercih tekrar kapatılınca animasyon başlamamalı.');
const noObserver = panel(); initPanelMotion([noObserver], media(false), undefined);
assert.equal(noObserver.dataset.panelState, 'complete');
const outer = new EventTarget(); outer.hasAttribute = () => false;
const sequenced = panel(); sequenced.closest = selector => selector === '[data-reveal]' ? outer : null;
initPanelMotion([sequenced], media(false), Observer);
observers.at(-1).emit(sequenced);
assert.equal(sequenced.reads, 0, 'Panel içi giriş tamamlanmadan başlamamalı.');
outer.dispatchEvent(new Event('reveal:done'));
assert.equal(sequenced.reads, 1);
outer.dispatchEvent(new Event('reveal:done'));
assert.equal(sequenced.reads, 1);
const css = await read('src/styles/global.css');
assert(/@media \(prefers-reduced-motion: reduce\)[\s\S]*animation: none !important; transition: none !important/.test(css));
assert(/\.video-playhead \{[^}]*left: 64%/.test(css));
const { html } = markdownToHtml('[Kaynak](https://example.org)', { hastPlugins: [selectionLinks, selectionLinks] });
assert(html.includes('class="focus-frame"'));
assert.equal((html.match(/selection-corners/g) ?? []).length, 1);
assert(html.includes('aria-hidden="true"'));
const source = await read('src/data/site.ts');
const real = await load(source);
assert(!real.getSocials().some(item => ['LinkedIn', 'YouTube'].includes(item.label)));
const filled = await load(source.replace("{ label: 'LinkedIn', href: '' }", "{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/test-profile' }").replace("{ label: 'YouTube', href: '' }", "{ label: 'YouTube', href: 'https://www.youtube.com/@test-channel' }"));
assert(filled.getSocials().some(item => item.label === 'LinkedIn'));
assert(filled.getSocials().some(item => item.label === 'YouTube'));
for (const file of ['src/components/Footer.astro', 'src/lib/seo.ts', 'src/pages/iletisim.astro', 'src/pages/llms.txt.ts']) assert((await read(file)).includes('getSocials()'), `${file} ortak sosyal kaynağı kullanmalı.`);

// Exercise the actual menu handlers; native key dispatch is checked in the browser.
class Element extends EventTarget {
  hidden = true; attributes = new Map(); dataset = {}; open = false;
  classList = { values: new Set(), add(value) { this.values.add(value); }, remove(value) { this.values.delete(value); } };
  setAttribute(name, value) { this.attributes.set(name, value); }
  querySelector() { return { textContent: '' }; }
  querySelectorAll() { return []; }
  focus() { fixture.document.activeElement = this; }
  showModal() { this.open = true; }
  close() { this.open = false; this.dispatchEvent(new Event('close')); }
}
const menu = new Element(), toggle = new Element(), close = new Element(), root = new Element();
root.dataset.theme = 'light';
const elements = { '#mobile-menu': menu, '.menu-toggle': toggle, '.menu-close': close, '.theme-toggle': new Element() };
const fixture = { document: { documentElement: root, activeElement: null, querySelector: name => elements[name] ?? null }, window: { matchMedia: () => media(false), addEventListener() {} }, localStorage: { getItem() { return null; }, setItem() {} } };
globalThis.__interfaceFixture = fixture;
try {
  await load(`const { document, window, localStorage } = globalThis.__interfaceFixture;\n${await read('src/scripts/interface.ts')}`);
  toggle.dispatchEvent(new Event('click'));
  assert(menu.open && root.classList.values.has('menu-is-open'));
  const escape = new Event('cancel', { cancelable: true }); menu.dispatchEvent(escape);
  assert(escape.defaultPrevented && !menu.open);
  assert.equal(toggle.attributes.get('aria-expanded'), 'false');
  assert.equal(fixture.document.activeElement, toggle);
  assert(!root.classList.values.has('menu-is-open'));
} finally { delete globalThis.__interfaceFixture; }
console.log('Başarılı: tek seferlik/reduced-motion panel hareketi, Markdown odak çerçevesi, ortak sosyal kaynak ve menü cancel/kapatma/odak dönüşü olayları.');
