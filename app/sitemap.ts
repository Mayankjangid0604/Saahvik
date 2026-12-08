import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://saahvik.com';
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/hostel-website-sikar`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/coaching-website-sikar`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/work/sunrise-hostels`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
  ];
}
