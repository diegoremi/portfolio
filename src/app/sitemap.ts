import type { MetadataRoute } from 'next';
import { localeUrls, siteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...Object.values(localeUrls).map((url) => ({
      url,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 1,
    })),
  ];
}

