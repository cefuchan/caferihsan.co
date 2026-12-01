import { copyFile, mkdir, rm } from 'node:fs/promises';

/** Keep the requested public snapshot in sync with the collection-generated endpoint. */
export default function seoArtifacts() {
  let publicDir;
  return { name: 'seo-artifacts', hooks: {
    'astro:config:setup': async ({ command, config }) => {
      // Astro gives public files precedence over endpoints. Remove only this
      // generated snapshot before building so collection changes reach llms.txt.
      if (command === 'build') await rm(new URL('llms.txt', config.publicDir), { force: true });
    },
    'astro:config:done': ({ config }) => { publicDir = config.publicDir; },
    'astro:build:done': async ({ dir }) => {
      await mkdir(publicDir, { recursive: true });
      await copyFile(new URL('llms.txt', dir), new URL('llms.txt', publicDir));
    },
  } };
}
