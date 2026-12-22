import { getEntry } from 'astro:content';

export interface SiteSettings {
  siteName: string;
  siteNameAccent: string;
  siteTagline: string;
  siteDescription: string;
  heroIntro: string;
  heroImage: string;
  heroCaption: string;
  bgImage: string;
  bgOpacity: '0' | '0.08' | '0.12' | '0.18' | '0.25' | '0.35' | '1';
  heroPhotoPosition: 'right' | 'left' | 'hidden';
  galleryColumns: '2' | '3' | 'masonry';
  enableWashiTape: boolean;
  aboutHeading: string;
  footerNote: string;
}

const DEFAULTS: SiteSettings = {
  siteName: 'Perjalanan Menawar Racun',
  siteNameAccent: 'Racun',
  siteTagline: 'Arsip Puisi, Tulisan & Perjalanan',
  siteDescription:
    'Jurnal arsip pribadi berisi puisi, catatan sunyi, dan jejak foto perjalanan.',
  heroIntro:
    'Kumpulan bait yang tertinggal di kaca berembun, *catatan sunyi* yang ditulis perlahan, serta jejak langkah di antara hujan, bunga kering, dan dedaunan yang mulai luruh.',
  heroImage: '/images/hero-collage.jpg',
  heroCaption: 'CATATAN 01 — HUJAN SORE',
  bgImage: '/images/bg-journal.jpg',
  bgOpacity: '1',
  heroPhotoPosition: 'right',
  galleryColumns: 'masonry',
  enableWashiTape: true,
  aboutHeading: 'Tentang Perjalanan Menawar Racun',
  footerNote: 'Hujan, bunga kering & catatan perjalanan',
};

export async function getSiteSettings() {
  const entry = await getEntry('settings', 'site');
  const data = entry?.data;

  const settings: SiteSettings = {
    siteName: data?.siteName || DEFAULTS.siteName,
    siteNameAccent: data?.siteNameAccent ?? DEFAULTS.siteNameAccent,
    siteTagline: data?.siteTagline || DEFAULTS.siteTagline,
    siteDescription: data?.siteDescription || DEFAULTS.siteDescription,
    heroIntro: data?.heroIntro || DEFAULTS.heroIntro,
    heroImage: data?.heroImage || DEFAULTS.heroImage,
    heroCaption: data?.heroCaption || DEFAULTS.heroCaption,
    bgImage: data?.bgImage || DEFAULTS.bgImage,
    bgOpacity: data?.bgOpacity ?? DEFAULTS.bgOpacity,
    heroPhotoPosition: data?.heroPhotoPosition ?? DEFAULTS.heroPhotoPosition,
    galleryColumns: data?.galleryColumns ?? DEFAULTS.galleryColumns,
    enableWashiTape: data?.enableWashiTape ?? DEFAULTS.enableWashiTape,
    aboutHeading: data?.aboutHeading || DEFAULTS.aboutHeading,
    footerNote: data?.footerNote ?? DEFAULTS.footerNote,
  };

  return { entry, settings };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Converts simple *italic* markers in intro prose into safe <em> tags. */
export function renderSimpleItalics(text: string): string {
  const escaped = escapeHtml(text);
  return escaped.replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

/** Splits siteName around siteNameAccent for header typography. */
export function splitBrandTitle(siteName: string, accent: string) {
  const trimmedAccent = accent.trim();
  if (!trimmedAccent) {
    return { before: siteName, accent: '', after: '' };
  }
  const idx = siteName.toLowerCase().lastIndexOf(trimmedAccent.toLowerCase());
  if (idx === -1) {
    return { before: siteName, accent: '', after: '' };
  }
  return {
    before: siteName.slice(0, idx),
    accent: siteName.slice(idx, idx + trimmedAccent.length),
    after: siteName.slice(idx + trimmedAccent.length),
  };
}
