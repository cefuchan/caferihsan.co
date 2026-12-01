import type { ImageMetadata } from 'astro';
import { existsSync } from 'node:fs';
import captures from '../data/kapaklar.json';
const assets = import.meta.glob<{default:ImageMetadata}>('../assets/kapaklar/*.{webp,png,jpg,jpeg}',{eager:true});
const vectors=import.meta.glob<string>('../assets/kapaklar/*.svg',{query:'?url',import:'default',eager:true});
const get = (name:string) => Object.entries(assets).find(([path])=>path.split('/').at(-1)?.replace(/\.[^.]+$/,'')===name)?.[1].default;
export function projectCover(slug:string) {
  const type = ['superbubble','lavinia'].includes(slug) ? 'video' : ['miorma','caferihsan-kimlik'].includes(slug) ? 'design' : 'web';
  const capture = (captures as Record<string,{url:string|null;status:string}>)[slug];
  return { type, image:type==='web' ? capture?.status==='captured' ? get(slug) : undefined : get(`${slug}-logo`) ?? get(slug),
    vector:Object.entries(vectors).find(([path])=>path.endsWith(`/${slug}-logo.svg`)||path.endsWith(`/${slug}.svg`))?.[1],
    video:type==='video' && existsSync(`public/video/${slug}.mp4`) ? `/video/${slug}.mp4` : undefined };
}
