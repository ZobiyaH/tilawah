import { MetadataRoute } from 'next';
import { SURAH_TAJWEED_GUIDES } from '@/lib/seo/surahGuides';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://tilawah.site';

  const routes = [
    '',
    '/learn',
    '/learn/arabic-letters',
    '/learn/common-words',
    '/learn/harakat',
    '/learn/joining',
    '/learn/makharij',
    '/learn/short-surahs',
    '/learn/tajweed',
    '/recite',
    '/halaqah',
    '/guides',
    '/learn-surah-al-fatiha-with-tajweed',
    '/practice-surah-al-mulk-recitation',
    ...SURAH_TAJWEED_GUIDES.map((g) => `/common-tajweed-mistakes/${g.slug}`),
    '/progress',
    '/privacy',
    '/terms',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
