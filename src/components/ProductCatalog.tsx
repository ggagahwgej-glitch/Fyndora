'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Product } from '@/types';
import { ProductCard } from './ProductCard';
import { ProductDetailModal } from './ProductDetailModal';
import { Sparkles, SearchX, RotateCcw, Award, Layers } from 'lucide-react';
import { detectProductSubTypes, getAvailableSubTypesForCategory } from '@/lib/subTypeDetector';

interface ProductCatalogProps {
  initialProducts: Product[];
  initialCategories?: string[];
  initialRetailers?: string[];
  initialCategoryFilter?: string;
  sectionTitle?: string;
  sectionSubtitle?: string;
  wishlistIds?: string[];
  onToggleWishlist?: (product: Product) => void;
  onQuickView?: (product: Product) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  initialProducts,
  initialCategoryFilter = '',
  sectionTitle = 'All Curated Discoveries',
  sectionSubtitle = 'Browse our complete library of handpicked fashion, tech, home, and lifestyle finds.',
  wishlistIds,
  onToggleWishlist,
  onQuickView,
}) => {
  const [products] = useState<Product[]>(initialProducts);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategoryFilter);
  const [selectedSubType, setSelectedSubType] = useState<string>('');
  const [internalSelectedProduct, setInternalSelectedProduct] = useState<Product | null>(null);
  const [internalWishlist, setInternalWishlist] = useState<string[]>([]);

  // Keep internal selected category synced if prop changes
  useEffect(() => {
    setSelectedCategory(initialCategoryFilter);
    setSelectedSubType('');
  }, [initialCategoryFilter]);

  // Load wishlist from localStorage on mount if not controlled
  useEffect(() => {
    if (wishlistIds === undefined) {
      try {
        const saved = localStorage.getItem('machiavelli_wishlist') || localStorage.getItem('fyndora_wishlist');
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
        localStorage.setItem('machiavelli_wishlist', JSON.stringify(updated));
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

  const handleResetFilter = () => {
    setSelectedCategory('');
    setSelectedSubType('');
  };

  // Compute available sub-types efficiently in memory for the active category
  const availableSubTypes = useMemo(() => {
    if (!selectedCategory) return [];
    return getAvailableSubTypesForCategory(products, selectedCategory);
  }, [products, selectedCategory]);

  // Total active products in current category (or all if none selected)
  const categoryActiveCount = useMemo(() => {
    if (!selectedCategory) return products.filter((p) => p.active).length;
    return products.filter(
      (p) => p.active && p.category.trim().toLowerCase() === selectedCategory.trim().toLowerCase()
    ).length;
  }, [products, selectedCategory]);

  // Filter products client-side by active state, category, and sub-type
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (!p.active) return false;

      if (
        selectedCategory &&
        p.category.trim().toLowerCase() !== selectedCategory.trim().toLowerCase()
      ) {
        return false;
      }

      if (selectedCategory && selectedSubType) {
        const subTypes = detectProductSubTypes(p);
        if (!subTypes.includes(selectedSubType)) {
          return false;
        }
      }

      return true;
    });
  }, [products, selectedCategory, selectedSubType]);

  return (
    <section id="catalog" className="w-full py-8 sm:py-12 cv-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4 sm:mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-lavender-100 text-lavender-700 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Handpicked Shopping Curations</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight">
              {selectedCategory ? `${selectedCategory} Finds` : sectionTitle}
            </h2>
            <p className="mt-1 text-sm text-brand-subtext max-w-2xl">{sectionSubtitle}</p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {selectedCategory && (
              <button
                type="button"
                onClick={handleResetFilter}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-brand-muted text-brand-dark hover:bg-gray-200 transition-colors cursor-pointer"
              >
                <span>Department: {selectedCategory}</span>
                <span className="text-coral-500 font-bold ml-1">× Show All</span>
              </button>
            )}

            <div className="hidden sm:flex items-center gap-2 text-xs text-brand-subtext font-medium bg-brand-muted/70 px-3.5 py-2 rounded-2xl border border-brand-border">
              <Award className="w-4 h-4 text-mint-600" />
              <span>{filteredProducts.length} {filteredProducts.length === 1 ? 'Curated Find' : 'Curated Finds'}</span>
            </div>
          </div>
        </div>

        {/* Automatic Sub-Type Filter Pills (Rendered only when a category has items matching sub-types) */}
        {selectedCategory && availableSubTypes.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth py-1 mb-6 -mx-4 px-4 sm:mx-0 sm:px-0">
            <button
              type="button"
              onClick={() => setSelectedSubType('')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-150 flex-shrink-0 cursor-pointer ${
                !selectedSubType
                  ? 'bg-brand-dark text-white shadow-soft-sm'
                  : 'bg-white hover:bg-gray-100 text-brand-dark border border-brand-border/80'
              }`}
            >
              <span>All</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                  !selectedSubType ? 'bg-white/20 text-white' : 'bg-brand-bg text-brand-subtext'
                }`}
              >
                {categoryActiveCount}
              </span>
            </button>

            {availableSubTypes.map((subType) => {
              const isActive = selectedSubType === subType.name;
              return (
                <button
                  key={subType.name}
                  type="button"
                  onClick={() => setSelectedSubType(subType.name)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-150 flex-shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-brand-dark text-white shadow-soft-sm'
                      : 'bg-white hover:bg-gray-100 text-brand-dark border border-brand-border/80'
                  }`}
                >
                  <span>{subType.name}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-brand-bg text-brand-subtext'
                    }`}
                  >
                    {subType.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Direct Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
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
            <h3 className="text-lg sm:text-xl font-bold text-brand-dark">No products found</h3>
            <p className="mt-1.5 text-xs sm:text-sm text-brand-subtext max-w-md">
              {selectedSubType
                ? `No items found matching "${selectedSubType}". Try selecting "All" or another sub-type.`
                : "We haven't added active curated picks to this category yet. Check back soon for new additions."}
            </p>
            {(selectedCategory || selectedSubType) && (
              <button
                type="button"
                onClick={() => {
                  if (selectedSubType) {
                    setSelectedSubType('');
                  } else {
                    handleResetFilter();
                  }
                }}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-brand-dark hover:bg-lavender-600 text-white text-xs sm:text-sm font-semibold transition-colors shadow-soft-sm cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{selectedSubType ? 'Show All in Department' : 'Show All Products'}</span>
              </button>
            )}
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
