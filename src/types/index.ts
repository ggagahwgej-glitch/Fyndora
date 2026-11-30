export interface Product {
  id: string;
  category: string;
  name: string;
  price: string;
  numericPrice: number;
  originalPrice?: string;
  details: string;
  images: string[];
  link: string;
  active: boolean;
  updated_at: string;
  featured?: boolean;
  collection?: string;
  retailer?: string;
  store?: string;
  rating?: string | number;
  delivery?: string;
  payment?: string;
  badge?: string;
}

export interface CategoryInfo {
  id: string;
  name: string;
  slug: string;
  iconName: string;
  color: string;
  accentBg: string;
  accentBorder: string;
  description: string;
  itemCount?: number;
}

export interface CollectionInfo {
  id: string;
  title: string;
  slug: string;
  description: string;
  badge: string;
  gradient: string;
  filterFn: (p: Product) => boolean;
}

export type SortOption = 'latest' | 'price-low' | 'price-high' | 'name-asc';

export interface FilterState {
  searchQuery: string;
  selectedCategory: string;
  selectedRetailer: string;
  priceRange: [number, number];
  sortBy: SortOption;
  onlyFeatured: boolean;
  selectedCollection?: string;
}

export interface SheetFetchResult {
  products: Product[];
  categories: string[];
  retailers: string[];
  lastUpdated: string;
  source: 'google-sheets' | 'fallback-cache' | 'custom-url';
  error?: string;
  totalActive: number;
  totalInactive: number;
}
