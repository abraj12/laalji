import { CANONICAL_HOME_URL } from '@/data/catalog';

export default function sitemap() {
  return [
    {
      url: CANONICAL_HOME_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
