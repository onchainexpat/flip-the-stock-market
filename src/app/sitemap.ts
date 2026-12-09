import type { MetadataRoute } from 'next';
import { PLACES } from '../lib/places';
import { FACTS_CHECKED, SITE_URL } from '../lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = FACTS_CHECKED.iso;
  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: 'daily',
      priority: 1,
    },
    { url: `${SITE_URL}/how-to-buy-spx6900`, lastModified, priority: 0.9 },
    {
      url: `${SITE_URL}/spx6900-contract-address`,
      lastModified,
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/spx6900-vs-sp500`,
      lastModified,
      changeFrequency: 'daily',
      priority: 0.8,
    },
    ...PLACES.map((p) => ({
      url: `${SITE_URL}/where-to-buy/${p.slug}`,
      lastModified,
      priority: 0.7,
    })),
  ];
}
