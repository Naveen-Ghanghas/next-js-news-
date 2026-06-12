import type { MetadataRoute } from 'next';

import { getCategoryListing } from '@/lib/categories';
import { SITE_CONFIG } from '@/lib/constants';
import { getAllPosts } from '@/lib/posts';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories] = await Promise.all([getAllPosts(), getCategoryListing()]);
  const now = new Date();

  const articleUrls = posts.map((post) => ({
    url: `${SITE_CONFIG.url}/article/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'weekly' as const,
    priority: 0.8
  }));

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_CONFIG.url,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1
    },
    ...categories.map((category) => ({
      url: `${SITE_CONFIG.url}/category/${category.slug}`,
      lastModified: now,
      changeFrequency: 'daily' as const,
      priority: 0.8
    })),
    {
      url: `${SITE_CONFIG.url}/search`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.5
    },
    {
      url: `${SITE_CONFIG.url}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6
    },
    {
      url: `${SITE_CONFIG.url}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6
    },
    {
      url: `${SITE_CONFIG.url}/privacy-policy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3
    },
    {
      url: `${SITE_CONFIG.url}/terms-of-use`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3
    },
    {
      url: `${SITE_CONFIG.url}/cookie-policy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3
    },
    {
      url: `${SITE_CONFIG.url}/editorial-policy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.4
    },
    {
      url: `${SITE_CONFIG.url}/disclaimer`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3
    }
  ];

  return [
    ...staticPages,
    ...articleUrls
  ];
}
