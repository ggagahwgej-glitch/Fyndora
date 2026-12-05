'use client';

import React, { useEffect, useState } from 'react';
import {
  X,
  Heart,
  Share2,
  Check,
  Sparkles,
  Info,
  Calendar,
  Store,
  Tag,
  ArrowUpRight,
  Star,
  Truck,
  CreditCard,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Product } from '@/types';
import { ImageGallery } from './ImageGallery';
import { formatPriceDisplay } from '@/lib/utils';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  isWishlisted?: boolean;
  onToggleWishlist?: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
  isWishlisted = false,
  onToggleWishlist,
}) => {
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  // Reset expanded state on product/open change
  useEffect(() => {
    setIsExpanded(false);
  }, [product?.id, isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent background scroll when modal open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen || !product) return null;

  const storeName = product.store || product.retailer || 'Official Store';

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/product/${product.id}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} | Fyndora`,
          text: `Check out ${product.name} for ${product.price} on Fyndora:`,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/60 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-3xl sm:rounded-4xl shadow-2xl border border-brand-border animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          aria-label="Close modal"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-brand-muted hover:bg-gray-200 text-brand-dark flex items-center justify-center transition-colors shadow-soft-sm"
        >
          <X className="w-5 h-5 stroke-[2.5]" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 p-5 sm:p-8">
          {/* Left Column: Multi-Image Gallery with Thumbnails */}
          <div className="flex flex-col">
            <ImageGallery
              images={product.images}
              productName={product.name}
              aspectRatio="square"
              showThumbnails={true}
            />
          </div>

          {/* Right Column: Info & Action */}
          <div className="flex flex-col justify-between">
            <div>
              {/* Category, Store, Rating & Updated Date Badges Row */}
              <div className="flex items-center gap-1.5 sm:gap-2 mb-2.5 flex-wrap">
                <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs font-semibold bg-lavender-100 text-lavender-700">
                  {product.category}
                </span>

                <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs font-semibold bg-skyAccent-100 text-skyAccent-700 flex items-center gap-1">
                  <Store className="w-3 h-3" />
                  {storeName}
                </span>

                {product.rating && (
                  <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs font-bold bg-amberAccent-500 text-brand-dark flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{product.rating}</span>
                  </span>
                )}

                {product.updated_at && (
                  <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[11px] sm:text-xs font-medium bg-gray-100 text-gray-600 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-gray-400" />
                    <span>Checked {product.updated_at}</span>
                  </span>
                )}

                {product.badge && (
                  <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs font-semibold bg-coral-100 text-coral-600 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Title */}
              <h2
                id="modal-product-title"
                className="text-xl sm:text-2xl font-bold text-brand-dark tracking-tight leading-snug"
              >
                {product.name}
              </h2>

              {/* Compact & Eye-Catching Price Display */}
              <div className="mt-3 flex items-baseline gap-2.5">
                <span className="text-2xl sm:text-3xl font-black text-brand-dark tracking-tight">
                  {formatPriceDisplay(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm sm:text-base text-gray-400 line-through font-medium">
                    {product.originalPrice}
                  </span>
                )}
              </div>

              {/* Delivery & Payment Badges Strip */}
              {(product.delivery || product.payment) && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.delivery && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold bg-mint-50 text-mint-800 border border-mint-200">
                      <Truck className="w-3.5 h-3.5 text-mint-600" />
                      <span>{product.delivery}</span>
                    </span>
                  )}
                  {product.payment && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold bg-skyAccent-50 text-skyAccent-800 border border-skyAccent-200">
                      <CreditCard className="w-3.5 h-3.5 text-skyAccent-600" />
                      <span>{product.payment}</span>
                    </span>
                  )}
                </div>
              )}

              {/* Product Details / Features with Collapsible 'Read more' */}
              {product.details && (
                <div className="mt-4">
                  <h3 className="text-xs font-bold text-brand-subtext uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-lavender-500" />
                    <span>Curator&apos;s Highlights &amp; Details</span>
                  </h3>
                  <div className="p-3.5 sm:p-4 rounded-2xl bg-brand-bg border border-brand-border/60">
                    <p
                      className={`text-sm text-brand-charcoal leading-relaxed whitespace-pre-line ${
                        !isExpanded ? 'line-clamp-2' : ''
                      }`}
                    >
                      {product.details}
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsExpanded(!isExpanded)}
                      className="mt-1.5 text-xs font-bold text-lavender-600 hover:text-lavender-800 transition-colors inline-flex items-center gap-1 cursor-pointer"
                    >
                      {isExpanded ? (
                        <>
                          <span>Show less</span>
                          <ChevronUp className="w-3.5 h-3.5" />
                        </>
                      ) : (
                        <>
                          <span>Read more</span>
                          <ChevronDown className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Friendly Store & Stock Notice */}
              <div className="mt-3.5 flex items-start gap-2.5 p-3 rounded-2xl bg-brand-bg/90 border border-brand-border/80 text-brand-subtext text-xs leading-relaxed">
                <Info className="w-4 h-4 text-lavender-600 flex-shrink-0 mt-0.5" />
                <p>Live offers, stock, and final checkout price are updated directly on the official store page.</p>
              </div>
            </div>

            {/* Action Bar */}
            <div className="mt-6 pt-5 border-t border-brand-border flex flex-col gap-3">
              {/* Main CTA */}
              <a
                href={product.link}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-brand-dark hover:bg-lavender-600 text-white font-bold text-base transition-colors duration-150 shadow-soft-md"
              >
                <span>View &amp; Buy on {storeName}</span>
                <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
              </a>

              {/* Secondary Actions: Wishlist & Share */}
              <div className="flex items-center gap-2">
                {onToggleWishlist && (
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product)}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border text-xs font-semibold transition-colors ${
                      isWishlisted
                        ? 'border-coral-500 bg-coral-50 text-coral-600'
                        : 'border-brand-border hover:bg-brand-muted text-brand-dark'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                    <span>{isWishlisted ? 'Saved in Wishlist' : 'Save to Wishlist'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleShare}
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-brand-border hover:bg-brand-muted text-xs font-semibold text-brand-dark transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-mint-600" />
                      <span className="text-mint-600">Link Copied!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4" />
                      <span>Share Find</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
