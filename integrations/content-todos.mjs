import { readdir, readFile } from 'node:fs/promises';

/** @returns {import('astro').AstroIntegration} */
export default function contentTodos() {
  return {
    name: 'content-todos',
    hooks: {
      'astro:config:setup': async ({ command, config, logger }) => {
        if (command !== 'build') return;
        const directory = new URL('content/isler/', config.srcDir);
        const files = (await readdir(directory, { withFileTypes: true })).filter(file => file.isFile() && file.name.endsWith('.md')).sort((a, b) => a.name.localeCompare(b.name));
        const pending = await Promise.all(files.map(async file => {
          const source = await readFile(new URL(file.name, directory), 'utf8');
          return { name: file.name, count: (source.match(/TODO/gi) ?? []).length };
        }));
        for (const file of pending.filter(file => file.count > 0)) {
          logger.warn(`TODO içeren iş dosyası yayına alınmadı: src/content/isler/${file.name} (${file.count} TODO).`);
        }
      },
    },
  };
}
