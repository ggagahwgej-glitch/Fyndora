'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Product, FilterState, SortOption } from '@/types';
import { ProductCard } from './ProductCard';
import { FilterBar } from './FilterBar';
import { ProductDetailModal } from './ProductDetailModal';
import { Sparkles, SearchX, RotateCcw, Award } from 'lucide-react';

interface ProductCatalogProps {
  initialProducts: Product[];
  initialCategories: string[];
  initialRetailers: string[];
  initialCategoryFilter?: string;
  initialCollectionFilter?: string;
  sectionTitle?: string;
  sectionSubtitle?: string;
  wishlistIds?: string[];
  onToggleWishlist?: (product: Product) => void;
  onQuickView?: (product: Product) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  initialProducts,
  initialCategories,
  initialRetailers,
  initialCategoryFilter = '',
  initialCollectionFilter = '',
  sectionTitle = 'All Curated Discoveries',
  sectionSubtitle = 'Browse our complete library of handpicked fashion, tech, home, and lifestyle finds.',
  wishlistIds,
  onToggleWishlist,
  onQuickView,
}) => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [internalSelectedProduct, setInternalSelectedProduct] = useState<Product | null>(null);
  const [internalWishlist, setInternalWishlist] = useState<string[]>([]);

  // Filter state
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    selectedCategory: initialCategoryFilter,
    selectedRetailer: '',
    priceRange: [0, 100000],
    sortBy: 'latest',
    onlyFeatured: false,
    selectedCollection: initialCollectionFilter || undefined,
  });

  // Load wishlist from localStorage on mount if not controlled
  useEffect(() => {
    if (wishlistIds === undefined) {
      try {
        const saved = localStorage.getItem('fyndora_wishlist');
        if (saved) {
          setInternalWishlist(JSON.parse(saved));
        }
      } catch {
        // ignore
      }
    }
  }, [wishlistIds]);

  const activeWishlist = wishlistIds !== undefined ? wishlistIds : internalWishlist;

  const handleToggleWishlist = (product: Product) => {
    if (onToggleWishlist) {
      onToggleWishlist(product);
      return;
    }
    setInternalWishlist((prev) => {
      const exists = prev.includes(product.id);
      const updated = exists ? prev.filter((id) => id !== product.id) : [...prev, product.id];
      try {
        localStorage.setItem('fyndora_wishlist', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const handleQuickView = (product: Product) => {
    if (onQuickView) {
      onQuickView(product);
    } else {
      setInternalSelectedProduct(product);
    }
  };

  const handleUpdateFilters = (updated: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...updated }));
  };

  const handleResetFilters = () => {
    setFilters({
      searchQuery: '',
      selectedCategory: '',
      selectedRetailer: '',
      priceRange: [0, 100000],
      sortBy: 'latest',
      onlyFeatured: false,
      selectedCollection: undefined,
    });
  };

  // Filter and sort products client-side
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Must be active
      if (!p.active) return false;

      // Category filter (trimmed and case-insensitive)
      if (
        filters.selectedCategory &&
        p.category.trim().toLowerCase() !== filters.selectedCategory.trim().toLowerCase()
      ) {
        return false;
      }

      // Retailer / Store filter
      if (
        filters.selectedRetailer &&
        (p.retailer || '').trim().toLowerCase() !== filters.selectedRetailer.trim().toLowerCase() &&
        (p.store || '').trim().toLowerCase() !== filters.selectedRetailer.trim().toLowerCase()
      ) {
        return false;
      }

      // Collection filter
      if (filters.selectedCollection) {
        const matchesCollection =
          p.collection === filters.selectedCollection ||
          (filters.selectedCollection === 'wellness-recovery' &&
            p.category.toLowerCase().includes('wellness'));
        if (!matchesCollection) return false;
      }

      // Price range filter
      if (p.numericPrice > 0) {
        if (
          p.numericPrice < filters.priceRange[0] ||
          p.numericPrice > filters.priceRange[1]
        ) {
          return false;
        }
      }

      // Only featured
      if (filters.onlyFeatured && !p.featured) {
        return false;
      }

      // Search keyword filter
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase().trim();
        const inName = p.name.toLowerCase().includes(query);
        const inCategory = p.category.toLowerCase().includes(query);
        const inDetails = p.details.toLowerCase().includes(query);
        const inRetailer = (p.retailer || '').toLowerCase().includes(query);
        const inStore = (p.store || '').toLowerCase().includes(query);
        const inBadge = (p.badge || '').toLowerCase().includes(query);

        if (!inName && !inCategory && !inDetails && !inRetailer && !inStore && !inBadge) {
          return false;
        }
      }

      return true;
    });
  }, [products, filters]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    switch (filters.sortBy) {
      case 'price-low':
        return list.sort((a, b) => a.numericPrice - b.numericPrice);
      case 'price-high':
        return list.sort((a, b) => b.numericPrice - a.numericPrice);
      case 'name-asc':
        return list.sort((a, b) => a.name.localeCompare(b.name));
      case 'latest':
      default:
        return list.sort((a, b) => (b.updated_at || '').localeCompare(a.updated_at || ''));
    }
  }, [filteredProducts, filters.sortBy]);

  return (
    <section id="catalog" className="w-full py-8 sm:py-12 cv-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-lavender-100 text-lavender-700 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Handpicked Shopping Curations</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight">
              {sectionTitle}
            </h2>
            <p className="mt-1 text-sm text-brand-subtext max-w-2xl">{sectionSubtitle}</p>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-brand-subtext font-medium bg-brand-muted/70 px-3.5 py-2 rounded-2xl border border-brand-border">
            <Award className="w-4 h-4 text-mint-600" />
            <span>Handpicked &amp; Curated Shopping Picks</span>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <FilterBar
          filters={filters}
          onChangeFilters={handleUpdateFilters}
          onResetFilters={handleResetFilters}
          categories={initialCategories}
          retailers={initialRetailers}
          totalResults={sortedProducts.length}
          totalProducts={products.length}
        />

        {/* Products Grid */}
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {sortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={handleQuickView}
                isWishlisted={activeWishlist.includes(product.id)}
                onToggleWishlist={handleToggleWishlist}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="w-full py-16 px-4 text-center bg-white rounded-3xl border border-brand-border/80 shadow-soft-sm flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-lavender-50 flex items-center justify-center text-lavender-600 mb-4">
              <SearchX className="w-8 h-8" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-brand-dark">No matching finds found</h3>
            <p className="mt-1.5 text-xs sm:text-sm text-brand-subtext max-w-md">
              We couldn&apos;t find any active curated products matching your current search or filter
              criteria. Try broadening your keywords or resetting filters.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-brand-dark hover:bg-lavender-600 text-white text-xs sm:text-sm font-semibold transition-colors shadow-soft-sm"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset All Filters</span>
            </button>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      {!onQuickView && (
        <ProductDetailModal
          product={internalSelectedProduct}
          isOpen={Boolean(internalSelectedProduct)}
          onClose={() => setInternalSelectedProduct(null)}
          isWishlisted={internalSelectedProduct ? activeWishlist.includes(internalSelectedProduct.id) : false}
          onToggleWishlist={handleToggleWishlist}
        />
      )}
    </section>
  );
};
