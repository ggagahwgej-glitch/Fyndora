import { MetadataRoute } from 'next';
import { siteConfig } from '@/config/siteConfig';
import { fetchProductsData } from '@/lib/sheetFetcher';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;

  // Static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  // Dynamic product routes
  try {
    const data = await fetchProductsData();
    const productRoutes: MetadataRoute.Sitemap = data.products
      .filter((p) => p.active)
      .map((p) => {
        const parsedDate = p.updated_at && !isNaN(Date.parse(p.updated_at)) ? new Date(p.updated_at) : new Date();
        return {
          url: `${baseUrl}/product/${p.id}`,
          lastModified: parsedDate,
          changeFrequency: 'weekly',
          priority: 0.8,
        };
      });

    return [...staticRoutes, ...productRoutes];
  } catch {
    return staticRoutes;
  }
}
