import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const rawAppUrl = process.env.APP_URL;
  const baseUrl =
    rawAppUrl && rawAppUrl.startsWith('http')
      ? rawAppUrl.replace(/\/$/, '')
      : 'https://ongmatechglobal.com';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
