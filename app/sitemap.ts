import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const rawAppUrl = process.env.APP_URL;
  const baseUrl =
    rawAppUrl && rawAppUrl.startsWith('http')
      ? rawAppUrl.replace(/\/$/, '')
      : 'https://ongmatechglobal.com';

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
