import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const entries = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/entries' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['puisi', 'tulisan', 'perjalanan']),
    location: z.string().optional(),
    weather: z.string().optional(),
    coverImage: z.string().optional(),
    excerpt: z.string().optional(),
  }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/gallery' }),
  schema: z.object({
    title: z.string(),
    image: z.string(),
    date: z.coerce.date(),
    location: z.string().optional(),
    caption: z.string().optional(),
  }),
});

const settings = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/settings' }),
  schema: z.object({
    siteName: z.string().default('Perjalanan Menawar Racun'),
    siteNameAccent: z.string().default('Racun'),
    siteTagline: z.string().default('Arsip Puisi, Tulisan & Perjalanan'),
    siteDescription: z
      .string()
      .default('Jurnal arsip pribadi berisi puisi, catatan sunyi, dan jejak foto perjalanan.'),
    heroIntro: z
      .string()
      .default(
        'Kumpulan bait yang tertinggal di kaca berembun, *catatan sunyi* yang ditulis perlahan, serta jejak langkah di antara hujan dan dedaunan yang mengering.'
      ),
    heroImage: z.string().optional().default('/images/hero-collage.jpg'),
    heroCaption: z.string().optional().default('CATATAN 01 — HUJAN SORE'),
    bgImage: z.string().optional().default('/images/bg-journal.jpg'),
    bgOpacity: z.enum(['0', '0.08', '0.12', '0.18', '0.25', '0.35', '1']).default('1'),
    heroPhotoPosition: z.enum(['right', 'left', 'hidden']).default('right'),
    galleryColumns: z.enum(['2', '3', 'masonry']).default('masonry'),
    enableWashiTape: z.boolean().default(true),
    aboutHeading: z.string().default('Tentang Perjalanan Menawar Racun'),
    footerNote: z.string().default('Hujan, bunga kering & catatan perjalanan'),
  }),
});

export const collections = { entries, gallery, settings };
