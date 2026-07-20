import type { MetadataRoute } from 'next';
import { getAllMusic } from '@/lib/cms';
import { site } from '@/lib/data/site';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const releases = await getAllMusic();

  return [
    {
      url: `${site.url}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...releases.map((m) => ({
      url: `${site.url}/music/${m.slug}/`,
      lastModified: new Date(m.releaseDate),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
