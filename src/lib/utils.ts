import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Validates and sanitizes affiliate URL.
 * Only HTTP and HTTPS URLs are permitted to prevent XSS (e.g., javascript:, data:).
 */
export function validateAffiliateUrl(url: string): string {
  if (!url || typeof url !== 'string') return '#';
  const trimmed = url.trim();
  
  // Test if starts with http:// or https://
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      return parsed.href;
    } catch {
      return '#';
    }
  }
  
  return '#';
}

/**
 * Extracts numeric price value from string (e.g., "₹1,499" -> 1499, "699.00" -> 699, "Rs. 2,999" -> 2999)
 */
export function extractNumericPrice(priceStr: string | number): number {
  if (typeof priceStr === 'number') return isNaN(priceStr) ? 0 : priceStr;
  if (!priceStr || typeof priceStr !== 'string') return 0;
  
  // Match the numeric portion (e.g., "2,499.00" or "1299" or "499")
  const match = priceStr.match(/[\d,]+(?:\.\d+)?/);
  if (!match) return 0;

  const cleaned = match[0].replace(/,/g, '');
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? 0 : parsed;
}

/**
 * Formats price into standard Indian Rupee representation (e.g. ₹1,299)
 */
export function formatPriceDisplay(price: string | number): string {
  if (typeof price === 'string' && price.trim().startsWith('₹')) {
    return price.trim();
  }
  
  const num = extractNumericPrice(price);
  if (num <= 0) return 'Check Price';
  
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

/**
 * Parses comma-separated image URLs/paths safely
 */
export function parseImageUrls(imagesRaw: string | undefined | null): string[] {
  if (!imagesRaw || typeof imagesRaw !== 'string') {
    return ['/placeholder-product.svg'];
  }

  // Handle both comma-separated and newline-separated image URLs or local paths
  const splitUrls = imagesRaw
    .split(/,|\n/)
    .map((img) => img.trim().replace(/^["']|["']$/g, ''))
    .filter((img) => img.length > 0 && (/^https?:\/\//i.test(img) || img.startsWith('/') || img.startsWith('.') || img.includes('/')))
    .map((img) => (img.startsWith('http') || img.startsWith('/') ? img : `/${img}`));

  if (splitUrls.length === 0) {
    return ['/placeholder-product.svg'];
  }

  return splitUrls;
}

/**
 * Parses boolean field from Google Sheets (e.g., TRUE, true, 1, yes, active, or blank)
 * If left blank/empty or TRUE, the product is published (active: true).
 * Only when explicitly FALSE (or 0, no, inactive, off, hide) is it hidden.
 */
export function parseBooleanField(value: string | boolean | undefined | null, defaultValue = true): boolean {
  if (value === undefined || value === null) return true;
  if (typeof value === 'boolean') return value;
  
  const str = String(value).trim().toLowerCase();
  if (str === '') return true; // Blank / empty cell is active by default
  if (['false', '0', 'no', 'inactive', 'off', 'hide'].includes(str)) return false; // ONLY FALSE hides
  if (['true', '1', 'yes', 'active', 'on', 'show'].includes(str)) return true;
  return true; // Any other value is treated as active
}

/**
 * Slugifies text for clean SEO URLs
 */
export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

/**
 * Detects affiliate retailer name from link URL
 */
export function detectRetailer(link: string): string {
  if (!link || typeof link !== 'string') return 'Store';
  const lower = link.toLowerCase();
  
  if (lower.includes('amazon') || lower.includes('amzn.to') || lower.includes('amzn.in')) return 'Amazon India';
  if (lower.includes('flipkart') || lower.includes('fkrt.it')) return 'Flipkart';
  if (lower.includes('myntra')) return 'Myntra';
  if (lower.includes('ajio')) return 'AJIO';
  if (lower.includes('nykaa')) return 'Nykaa';
  if (lower.includes('tatacliq')) return 'Tata CLiQ';
  if (lower.includes('croma')) return 'Croma';
  if (lower.includes('boat-lifestyle') || lower.includes('boat')) return 'boAt';
  if (lower.includes('meesho')) return 'Meesho';
  if (lower.includes('snitch')) return 'Snitch';
  if (lower.includes('urbanic')) return 'Urbanic';
  if (lower.includes('bewakoof')) return 'Bewakoof';
  
  return 'Verified Retailer';
}

/**
 * Helper to truncate text
 */
export function truncate(text: string, maxLength: number): string {
  if (!text || text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}
