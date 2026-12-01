import { defineConfig } from 'astro/config';
import contentTodos from './integrations/content-todos.mjs';
import seoArtifacts from './integrations/seo-artifacts.mjs';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';
import selectionLinks from './integrations/selection-links.mjs';
import { satteri } from '@astrojs/markdown-satteri';

export default defineConfig({
  site: 'https://caferihsan.co',
  output: 'static',
  trailingSlash: 'never',
  devToolbar: { enabled: false },
  markdown: { processor: satteri({ hastPlugins: [selectionLinks] }) },
  integrations: [contentTodos(), seoArtifacts(), sitemap({
    filter: page => {
      const path = new URL(page).pathname.replace(/\/+$/, '') || '/';
      if (path === '/_kit' || path === '/404' || path === '/404.html') return false;
      // Read the rendered page so draft/noindex decisions stay in one place.
      const html = new URL(`./dist/${path === '/' ? '' : `${path.slice(1)}/`}index.html`, import.meta.url);
      try { return !/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(readFileSync(html, 'utf8')); }
      catch { return false; }
    },
    serialize: item => ({ ...item, url: item.url.replace(/\/+$/, '') + (new URL(item.url).pathname === '/' ? '/' : '') }),
  })],
});
