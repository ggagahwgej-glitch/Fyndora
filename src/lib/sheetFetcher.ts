import { Product, SheetFetchResult } from '@/types';
import { parseGoogleSheetsCsv } from './csvParser';
import { SAMPLE_PRODUCTS } from './sampleData';
import { siteConfig } from '@/config/siteConfig';

/**
 * Converts various Google Sheet URLs into direct CSV download URLs
 */
export function normalizeGoogleSheetCsvUrl(rawUrl: string): string {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();

  // Already a published CSV or export CSV URL
  if (trimmed.includes('pub?output=csv') || trimmed.includes('export?format=csv') || trimmed.includes('tqx=out:csv')) {
    return trimmed;
  }

  // Extract Sheet ID from standard Google Sheets URL:
  // e.g. https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit?usp=sharing
  const sheetIdMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (sheetIdMatch && sheetIdMatch[1]) {
    const sheetId = sheetIdMatch[1];
    return `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv`;
  }

  return trimmed;
}

// In-memory cache for fast server-side responses
let memoryCache: {
  data: SheetFetchResult | null;
  timestamp: number;
} = {
  data: null,
  timestamp: 0,
};

const CACHE_TTL_MS = 60 * 1000; // 1 minute cache

/**
 * Fetches and parses product data from Google Sheets CSV endpoint.
 * Supports caching, custom URLs, error handling, and seamless fallback.
 */
export async function fetchProductsData(
  customUrl?: string,
  forceRefresh = false
): Promise<SheetFetchResult> {
  const targetUrl = customUrl ? normalizeGoogleSheetCsvUrl(customUrl) : normalizeGoogleSheetCsvUrl(siteConfig.googleSheetsCsvUrl);

  // Check cache if not forcing refresh and using default URL
  if (!forceRefresh && !customUrl && memoryCache.data && Date.now() - memoryCache.timestamp < CACHE_TTL_MS) {
    return memoryCache.data;
  }

  // If no valid URL configured or is placeholder, return fallback sample products
  if (!targetUrl || targetUrl.includes('example_publish_url')) {
    const fallbackCategories = Array.from(new Set(SAMPLE_PRODUCTS.map((p) => p.category)));
    const fallbackRetailers = Array.from(new Set(SAMPLE_PRODUCTS.map((p) => p.retailer || 'Store')));

    const result: SheetFetchResult = {
      products: SAMPLE_PRODUCTS,
      categories: fallbackCategories,
      retailers: fallbackRetailers,
      lastUpdated: new Date().toISOString(),
      source: 'fallback-cache',
      totalActive: SAMPLE_PRODUCTS.length,
      totalInactive: 0,
    };

    memoryCache = { data: result, timestamp: Date.now() };
    return result;
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000); // 8 sec timeout

    const response = await fetch(targetUrl, {
      signal: controller.signal,
      headers: {
        Accept: 'text/csv, text/plain, */*',
        'User-Agent': 'Machiavelli-Product-Fetcher/1.0',
      },
      next: { revalidate: 60 }, // Next.js ISR revalidation
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Google Sheets responded with HTTP status ${response.status} (${response.statusText})`);
    }

    const csvText = await response.text();

    // Check if Google returned an HTML login page or error instead of CSV
    if (csvText.includes('<!DOCTYPE html>') || csvText.includes('<html')) {
      throw new Error(
        'Google Sheets URL returned an HTML page instead of CSV. Ensure your sheet is Published to Web as CSV (File > Share > Publish to web > CSV).'
      );
    }

    const parsed = parseGoogleSheetsCsv(csvText);

    if (parsed.products.length === 0) {
      throw new Error(
        parsed.errors.length > 0
          ? `No valid active products found: ${parsed.errors.join(', ')}`
          : 'Spreadsheet has no active product rows.'
      );
    }

    const result: SheetFetchResult = {
      products: parsed.products,
      categories: parsed.categories,
      retailers: parsed.retailers,
      lastUpdated: new Date().toISOString(),
      source: customUrl ? 'custom-url' : 'google-sheets',
      totalActive: parsed.totalActive,
      totalInactive: parsed.totalInactive,
    };

    if (!customUrl) {
      memoryCache = { data: result, timestamp: Date.now() };
    }

    return result;
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.warn(`[Machiavelli SheetFetcher] Notice: ${errorMessage}. Serving verified backup dataset.`);

    const fallbackCategories = Array.from(new Set(SAMPLE_PRODUCTS.map((p) => p.category)));
    const fallbackRetailers = Array.from(new Set(SAMPLE_PRODUCTS.map((p) => p.retailer || 'Store')));

    return {
      products: SAMPLE_PRODUCTS,
      categories: fallbackCategories,
      retailers: fallbackRetailers,
      lastUpdated: new Date().toISOString(),
      source: 'fallback-cache',
      error: errorMessage,
      totalActive: SAMPLE_PRODUCTS.length,
      totalInactive: 0,
    };
  }
}
