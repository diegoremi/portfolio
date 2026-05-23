import type { Locale } from '@/i18n/routing';

export const siteUrl = 'https://www.diegoremicio.dev';

export const localeUrls: Record<Locale, string> = {
  en: `${siteUrl}/en`,
  es: `${siteUrl}/es`,
  pt: `${siteUrl}/pt`,
};

export const alternateLanguages = {
  en: localeUrls.en,
  es: localeUrls.es,
  pt: localeUrls.pt,
  'x-default': localeUrls.en,
};

export const ogImage = {
  url: `${siteUrl}/foto_diego_2026.jpeg`,
  width: 1106,
  height: 1304,
  alt: 'Diego Remicio, Senior Angular and TypeScript Developer',
};

