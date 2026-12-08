import React from 'react';
import { fetchProductsData } from '@/lib/sheetFetcher';
import { ClientHomePage } from '@/components/ClientHomePage';
import { siteConfig } from '@/config/siteConfig';

export const revalidate = 60; // Next.js ISR: revalidate every 60 seconds

export default async function HomePage() {
  const initialData = await fetchProductsData();

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Machiavelli Curated Top Value Discoveries',
    description: 'Independently evaluated and value-checked products across India’s leading shopping platforms.',
    numberOfItems: initialData.products.filter((p) => p.active).length,
    itemListElement: initialData.products
      .filter((p) => p.active)
      .map((p, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: p.name,
        url: `${siteConfig.url}/product/${p.id}`,
        image: p.images[0]?.startsWith('http')
          ? p.images[0]
          : `${siteConfig.url}${p.images[0] || '/logo-icon.svg'}`,
      })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <ClientHomePage
        initialProducts={initialData.products}
        initialCategories={initialData.categories}
        initialRetailers={initialData.retailers}
        initialSheetStatus={initialData}
      />
    </>
  );
}
