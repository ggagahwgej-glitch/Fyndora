import Papa from 'papaparse';
import { Product } from '@/types';
import {
  extractNumericPrice,
  parseImageUrls,
  parseBooleanField,
  validateAffiliateUrl,
  detectRetailer,
} from './utils';

export interface RawCsvRow {
  [key: string]: string | undefined;
}

export interface ParseResult {
  products: Product[];
  categories: string[];
  retailers: string[];
  totalParsed: number;
  totalActive: number;
  totalInactive: number;
  errors: string[];
}

/**
 * Normalizes header keys from CSV to standard schema:
 * id, category, name, price, details, images, link, active, updated_at
 */
function normalizeHeaderKey(key: string): string {
  const clean = key.toLowerCase().trim().replace(/[\s_-]+/g, '');
  if (['id', 'productid', 'itemid', 'sr', 'sno'].includes(clean)) return 'id';
  if (['category', 'cat', 'department', 'type'].includes(clean)) return 'category';
  if (['name', 'title', 'productname', 'producttitle', 'itemname'].includes(clean)) return 'name';
  if (['price', 'mrp', 'cost', 'sellingprice', 'offerprice'].includes(clean)) return 'price';
  if (['details', 'description', 'desc', 'specs', 'features', 'info'].includes(clean)) return 'details';
  if (['images', 'image', 'photos', 'pics', 'imageurls', 'img'].includes(clean)) return 'images';
  if (['link', 'affiliatelink', 'url', 'buyurl', 'buylink', 'affiliateurl'].includes(clean)) return 'link';
  if (['active', 'status', 'isactive', 'enabled', 'publish', 'visible'].includes(clean)) return 'active';
  if (['updatedat', 'updated_at', 'date', 'lastupdated', 'modified'].includes(clean)) return 'updated_at';
  if (['featured', 'isfeatured', 'trending', 'spotlight', 'popular'].includes(clean)) return 'featured';
  if (['originalprice', 'original_price', 'mrp_price', 'strikeprice'].includes(clean)) return 'original_price';
  if (['collection', 'tag', 'curation'].includes(clean)) return 'collection';
  if (['retailer', 'store', 'platform', 'merchant'].includes(clean)) return 'retailer';
  if (['badge', 'label', 'highlight'].includes(clean)) return 'badge';
  return clean;
}

/**
 * Parses Google Sheets CSV text into clean, typed, validated Product objects.
 * Handles edge cases, missing columns, extra spaces, malformed quotes, and inactive rows.
 */
export function parseGoogleSheetsCsv(csvText: string): ParseResult {
  if (!csvText || typeof csvText !== 'string' || csvText.trim().length === 0) {
    return {
      products: [],
      categories: [],
      retailers: [],
      totalParsed: 0,
      totalActive: 0,
      totalInactive: 0,
      errors: ['Empty CSV content received.'],
    };
  }

  const cleanedCsv = csvText.trim();
  const parseErrors: string[] = [];
  let parsedRows: RawCsvRow[] = [];

  try {
    const result = Papa.parse<RawCsvRow>(cleanedCsv, {
      header: true,
      skipEmptyLines: 'greedy',
      transformHeader: (header) => normalizeHeaderKey(header),
      transform: (val) => (typeof val === 'string' ? val.trim() : val),
    });

    if (result.errors && result.errors.length > 0) {
      result.errors.forEach((e) => {
        if (e.type !== 'Delimiter') {
          parseErrors.push(`Row ${e.row}: ${e.message}`);
        }
      });
    }

    parsedRows = result.data || [];
  } catch (err: unknown) {
    parseErrors.push(`CSV parsing error: ${err instanceof Error ? err.message : String(err)}`);
  }

  const products: Product[] = [];
  const categoriesSet = new Set<string>();
  const retailersSet = new Set<string>();
  let totalActive = 0;
  let totalInactive = 0;

  parsedRows.forEach((row, index) => {
    try {
      // Must have at least a name or an id to be considered a product row
      const name = (row.name || '').trim();
      if (!name) {
        return; // skip completely blank row
      }

      const rawId = (row.id || '').trim();
      const id = rawId || `PROD-${index + 1}`;
      const category = (row.category || 'General').trim();
      const rawPrice = (row.price || '').trim() || 'Check Price';
      const numericPrice = extractNumericPrice(rawPrice);
      const rawOriginalPrice = (row.original_price || '').trim();
      const details = (row.details || '').trim() || 'Curated pick discovered on top Indian shopping platforms.';
      const images = parseImageUrls(row.images);
      const rawLink = (row.link || '').trim();
      const link = validateAffiliateUrl(rawLink);
      const active = parseBooleanField(row.active, true);
      const updated_at = (row.updated_at || new Date().toISOString().split('T')[0]).trim();
      const featured = parseBooleanField(row.featured, false);
      const collection = (row.collection || '').trim();
      const retailer = (row.retailer || '').trim() || detectRetailer(link);
      const badge = (row.badge || '').trim();

      if (!active) {
        totalInactive++;
        return; // Exclude inactive products as per requirement 7
      }

      totalActive++;

      const product: Product = {
        id,
        category,
        name,
        price: rawPrice,
        numericPrice,
        originalPrice: rawOriginalPrice || undefined,
        details,
        images,
        link,
        active: true,
        updated_at,
        featured,
        collection: collection || undefined,
        retailer,
        badge: badge || undefined,
      };

      products.push(product);
      if (category) categoriesSet.add(category);
      if (retailer) retailersSet.add(retailer);
    } catch (rowError) {
      parseErrors.push(`Error parsing row ${index + 1}: ${rowError instanceof Error ? rowError.message : String(rowError)}`);
    }
  });

  return {
    products,
    categories: Array.from(categoriesSet),
    retailers: Array.from(retailersSet),
    totalParsed: parsedRows.length,
    totalActive,
    totalInactive,
    errors: parseErrors,
  };
}
