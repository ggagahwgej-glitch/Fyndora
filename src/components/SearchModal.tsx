'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Search, X, ArrowUpRight, Sparkles, ExternalLink } from 'lucide-react';
import { Product } from '@/types';
import { formatPriceDisplay } from '@/lib/utils';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Keyboard shortcut listener (Cmd+K or Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // Toggle or open
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmedQuery = query.toLowerCase().trim();
  const searchResults = trimmedQuery
    ? products
        .filter((p) => {
          if (!p.active) return false;
          return (
            p.name.toLowerCase().includes(trimmedQuery) ||
            p.category.toLowerCase().includes(trimmedQuery) ||
            p.details.toLowerCase().includes(trimmedQuery) ||
            (p.retailer || '').toLowerCase().includes(trimmedQuery)
          );
        })
        .slice(0, 8)
    : products.filter((p) => p.active && p.featured).slice(0, 5);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-brand-border overflow-hidden animate-slide-up flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header Bar */}
        <div className="p-4 sm:p-5 border-b border-brand-border flex items-center gap-3">
          <Search className="w-5 h-5 text-lavender-600 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by product name, category, or features..."
            className="flex-1 text-sm sm:text-base font-medium text-brand-dark placeholder-gray-400 focus:outline-none bg-transparent"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1 rounded-full text-gray-400 hover:text-brand-dark"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-brand-muted text-brand-subtext hover:bg-gray-200"
          >
            ESC
          </button>
        </div>

        {/* Search Results List */}
        <div className="overflow-y-auto p-3 sm:p-4 space-y-2">
          <div className="px-2 py-1 text-[11px] font-bold text-brand-subtext uppercase tracking-wider flex items-center justify-between">
            <span>{trimmedQuery ? 'Search Results' : 'Trending Curations'}</span>
            <span>{searchResults.length} items</span>
          </div>

          {searchResults.length > 0 ? (
            searchResults.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                className="group flex items-center gap-3 p-2.5 sm:p-3 rounded-2xl hover:bg-brand-bg border border-transparent hover:border-brand-border/80 transition-all cursor-pointer"
              >
                {/* Thumbnail */}
                <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-brand-muted flex-shrink-0">
                  <Image
                    src={product.images[0] || '/placeholder-product.svg'}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-semibold text-lavender-600">
                      {product.category}
                    </span>
                    <span className="text-[11px] text-gray-400">•</span>
                    <span className="text-[11px] text-gray-500 font-medium">
                      {product.store || product.retailer || 'Official Store'}
                    </span>
                    {product.rating && (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.2 rounded-md">
                        ★ {product.rating}
                      </span>
                    )}
                  </div>
                  <h4 className="text-xs sm:text-sm font-semibold text-brand-dark truncate group-hover:text-lavender-700">
                    {product.name}
                  </h4>
                  <p className="text-[11px] text-brand-subtext truncate">{product.details}</p>
                </div>

                {/* Price & Action */}
                <div className="flex flex-col items-end flex-shrink-0">
                  <span className="text-xs sm:text-sm font-bold text-brand-dark">
                    {formatPriceDisplay(product.price)}
                  </span>
                  <a
                    href={product.link}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="mt-1 text-[11px] font-semibold text-lavender-600 hover:text-lavender-800 flex items-center gap-0.5"
                  >
                    <span>View &amp; Buy</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-xs text-brand-subtext">
              No products found matching &quot;{query}&quot;. Try different keywords.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
