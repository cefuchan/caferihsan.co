import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

// Keep the original brand SVG intact and derive only the requested PNG sizes.
await Promise.all([
  [32, 'favicon-32.png'],
  [180, 'apple-touch-icon.png'],
  [512, 'icon-512.png'],
].map(([size, name]) => sharp('public/favicon.svg').resize(size, size).png().toFile(`public/${name}`)));

// Fontsource’s family suffix is an implementation detail; preserve the supplied
// CSS token family names and only include normal latin + latin-ext WOFF2 faces.
const families = [
  ['bricolage-grotesque', 'Bricolage Grotesque'],
  ['instrument-sans', 'Instrument Sans'],
  ['jetbrains-mono', 'JetBrains Mono'],
];
let faces = '/* Self-hosted Fontsource: normal, latin + latin-ext only. */\n';
for (const [slug, family] of families) {
  const css = await readFile(`node_modules/@fontsource-variable/${slug}/wght.css`, 'utf8');
  const blocks = css.match(/@font-face\s*\{[^}]+\}/g) ?? [];
  for (const block of blocks) {
    if (!block.includes('font-style: normal;') || !new RegExp(`${slug}-latin(?:-ext)?-wght-normal\\.woff2`).test(block)) continue;
    faces += block.replace(`${family} Variable`, family).replaceAll('url(./files/', `url(@fontsource-variable/${slug}/files/`) + '\n';
  }
}
const path = 'src/styles/global.css';
const global = await readFile(path, 'utf8');
const marker = '/* Application styles */';
const application = global.includes(marker) ? global.slice(global.indexOf(marker) + marker.length).trimStart() : global;
await writeFile(path, `${faces}\n${marker}\n${application}`);
console.log('Original SVG → PNG icons; six normal Fontsource faces prepared.');
