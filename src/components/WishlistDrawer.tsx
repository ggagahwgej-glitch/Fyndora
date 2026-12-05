'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { X, Heart, Trash2, ArrowUpRight, ShoppingBag, ExternalLink } from 'lucide-react';
import { Product } from '@/types';
import { formatPriceDisplay } from '@/lib/utils';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  wishlistIds: string[];
  onRemoveFromWishlist: (productId: string) => void;
  onClearWishlist: () => void;
  onSelectProduct: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  products,
  wishlistIds,
  onRemoveFromWishlist,
  onClearWishlist,
  onSelectProduct,
}) => {
  // Close on Escape key and prevent background scroll when drawer is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const wishlistedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-md h-full bg-white shadow-2xl flex flex-col animate-slide-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-brand-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-coral-100 text-coral-600 flex items-center justify-center">
              <Heart className="w-4 h-4 fill-current" />
            </div>
            <div>
              <h3 className="font-bold text-brand-dark text-base sm:text-lg">Saved Wishlist</h3>
              <p className="text-xs text-brand-subtext">
                {wishlistedProducts.length} {wishlistedProducts.length === 1 ? 'item' : 'items'} saved
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-8 h-8 rounded-full bg-brand-muted hover:bg-gray-200 text-brand-dark flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {wishlistedProducts.length > 0 ? (
            wishlistedProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                className="group flex gap-3 p-3 rounded-2xl bg-brand-bg border border-brand-border/80 hover:border-lavender-300 transition-colors duration-150 cursor-pointer"
              >
                {/* Product Image */}
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white flex-shrink-0">
                  <Image
                    src={product.images[0] || '/placeholder-product.svg'}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-lavender-600">
                        {product.category}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemoveFromWishlist(product.id);
                        }}
                        aria-label="Remove item"
                        className="text-gray-400 hover:text-coral-500 p-0.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <h4 className="text-xs font-bold text-brand-dark truncate group-hover:text-lavender-700">
                      {product.name}
                    </h4>
                  </div>

                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-brand-border/40">
                    <span className="text-xs font-extrabold text-brand-dark">
                      {formatPriceDisplay(product.price)}
                    </span>
                    <a
                      href={product.link}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-white bg-brand-dark hover:bg-lavender-600 px-2.5 py-1 rounded-xl transition-colors"
                    >
                      <span>View &amp; Buy</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6">
              <div className="w-16 h-16 rounded-full bg-coral-50 flex items-center justify-center text-coral-400 mb-3">
                <Heart className="w-8 h-8 stroke-[1.5]" />
              </div>
              <h4 className="font-bold text-brand-dark text-base">Your Wishlist is Empty</h4>
              <p className="mt-1 text-xs text-brand-subtext max-w-xs">
                Tap the heart icon on any curated product card to save your favorite finds for later.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-4 px-5 py-2 rounded-2xl bg-brand-dark text-white text-xs font-semibold hover:bg-lavender-600 transition-colors"
              >
                Start Browsing
              </button>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {wishlistedProducts.length > 0 && (
          <div className="p-4 border-t border-brand-border bg-white flex items-center justify-between">
            <button
              type="button"
              onClick={onClearWishlist}
              className="text-xs font-semibold text-coral-600 hover:text-coral-800"
            >
              Clear All Saved
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-brand-muted text-xs font-semibold text-brand-dark hover:bg-gray-200"
            >
              Continue Exploring
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
