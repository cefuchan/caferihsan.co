import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const discipline = z.enum(['strateji', 'tasarim', 'video', 'kod', 'seo', 'reklam']);
const isler = defineCollection({
  loader: glob({ base: './src/content/isler', pattern: '*.md' }),
  schema: ({ image }) => z.object({
    title: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    ozet: z.string().min(1).max(140),
    // Null is allowed only for drafts: no invented dates or publication status.
    yil: z.number().int().positive().nullable(),
    sektor: z.string().min(1),
    marka: z.enum(['Kaptan Tech Digital', 'caferihsan.co', 'eniyiseofirmasi.com']).optional(),
    disiplinler: z.array(discipline).min(1).refine(items => new Set(items).size === items.length, 'Disiplinler tekrarlanmamalı.'),
    rol: z.string().min(1),
    sure: z.string().optional(),
    araclar: z.array(z.string()).min(1),
    teslim: z.string().optional(),
    canli: z.url({ protocol: /^https?$/ }).optional(),
    kod: z.url({ protocol: /^https?$/ }).optional(),
    kapak: image(),
    kapakAlt: z.string().optional(),
    kapakTaslak: z.boolean().default(false),
    gorseller: z.array(image()).optional(),
    durum: z.enum(['yayinda', 'devam-ediyor', 'tamamlandi']).nullable(),
    musteriAdiGizli: z.boolean(),
    sonuc: z.array(z.object({ metin: z.string().min(1), kaynak: z.string().optional(), tarih: z.string().optional() })).optional(),
    secili: z.boolean().default(false),
    sira: z.number().int().optional(),
    taslak: z.boolean().default(false),
  }).superRefine((data, context) => {
    if (!data.taslak && data.yil === null) context.addIssue({ code: 'custom', path: ['yil'], message: 'TODO: Taslak olmayan işte gerçek yıl gerekli.' });
    if (!data.taslak && data.durum === null) context.addIssue({ code: 'custom', path: ['durum'], message: 'TODO: Taslak olmayan işte gerçek durum gerekli.' });
  }),
});

export const collections = { isler };
