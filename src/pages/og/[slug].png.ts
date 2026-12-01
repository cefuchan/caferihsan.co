import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { resolve } from 'node:path';
import { readFile } from 'node:fs/promises';
import { getSeoPages, ogSlug, type SeoPage } from '../../lib/seo';

export async function getStaticPaths() {
  return (await getSeoPages()).map(page => ({ params: { slug: ogSlug(page.path) }, props: { page } }));
}
const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const GET: APIRoute = async ({ props }) => {
  const page = props.page as SeoPage;
  const fontfile = resolve('src/assets/fonts/BricolageGrotesque-Variable.ttf');
  // Match the TTF's registered family; its filename is not its family name.
  const text = async (value: string, size: number, width: number, color: string) => sharp({ text: { text: `<span foreground="${color}">${escape(value)}</span>`, font: `Bricolage Grotesque 96pt ExtraBold ${size}`, fontfile, width, rgba: true, spacing: 8 } }).png().toBuffer();
  let size = 82;
  let heading = await text(page.heading, size, 1000, '#F3F2EE');
  while ((await sharp(heading).metadata()).height! > 310 && size > 38) heading = await text(page.heading, size -= 4, 1000, '#F3F2EE');
  const monogram = await sharp(await readFile(resolve('public/brand/monogram-gece.svg'))).resize(112, 112).png().toBuffer();
  const output = await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#121318' } }).composite([
    { input: await text('caferihsan.co', 28, 700, '#9A9CA6'), left: 64, top: 56 },
    { input: heading, left: 64, top: 170 },
    { input: await text('Strateji · Tasarım · Video · Kod · SEO · Reklam', 21, 900, '#9A9CA6'), left: 64, top: 550 },
    { input: monogram, left: 1024, top: 454 },
  ]).png().toBuffer();
  return new Response(new Uint8Array(output), { headers: { 'Content-Type': 'image/png' } });
};
