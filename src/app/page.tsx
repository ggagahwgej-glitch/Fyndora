import React from 'react';
import { fetchProductsData } from '@/lib/sheetFetcher';
import { ClientHomePage } from '@/components/ClientHomePage';

export const revalidate = 60; // Next.js ISR: revalidate every 60 seconds

export default async function HomePage() {
  const initialData = await fetchProductsData();

  return (
    <ClientHomePage
      initialProducts={initialData.products}
      initialCategories={initialData.categories}
      initialRetailers={initialData.retailers}
      initialSheetStatus={initialData}
    />
  );
}
