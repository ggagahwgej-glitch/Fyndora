'use client';

import React, { useState } from 'react';
import { Sparkles, ArrowRight, Flame } from 'lucide-react';
import { Product } from '@/types';
import { ProductCard } from './ProductCard';
import { ProductDetailModal } from './ProductDetailModal';

interface FeaturedSectionProps {
  products: Product[];
  wishlistIds?: string[];
  onToggleWishlist?: (product: Product) => void;
  onQuickView?: (product: Product) => void;
}

export const FeaturedSection: React.FC<FeaturedSectionProps> = ({
  products,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
}) => {
  const [internalSelectedProduct, setInternalSelectedProduct] = useState<Product | null>(null);
  const [internalWishlist, setInternalWishlist] = useState<string[]>([]);

  // Filter featured products or take first 4 active items
  const featured = products.filter((p) => p.active && p.featured).slice(0, 4);
  const displayItems = featured.length >= 2 ? featured : products.filter((p) => p.active).slice(0, 4);

  if (displayItems.length === 0) return null;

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

  return (
    <section className="w-full py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-coral-100 text-coral-600 mb-2">
              <Flame className="w-3.5 h-3.5 fill-current" />
              <span>Trending &amp; Spotlight</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight">
              Trending Finds of the Week
            </h2>
            <p className="mt-1 text-sm text-brand-subtext">
              Handpicked standout products chosen for utility, positive reviews, and honest value.
            </p>
          </div>

          <a
            href="#catalog"
            className="text-xs sm:text-sm font-semibold text-brand-dark hover:text-lavender-600 inline-flex items-center gap-1 transition-colors self-start sm:self-auto"
          >
            <span>Explore All Finds</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 4-col Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {displayItems.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={handleQuickView}
              isWishlisted={activeWishlist.includes(product.id)}
              onToggleWishlist={handleToggleWishlist}
            />
          ))}
        </div>
      </div>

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
