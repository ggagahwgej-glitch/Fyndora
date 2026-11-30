'use client';

import React, { useState } from 'react';
import {
  Heart,
  Share2,
  Sparkles,
  Check,
  ArrowUpRight,
  Star,
  Truck,
  CreditCard,
  Store,
} from 'lucide-react';
import { Product } from '@/types';
import { ImageGallery } from './ImageGallery';
import { formatPriceDisplay } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  isWishlisted?: boolean;
  onToggleWishlist?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  isWishlisted = false,
  onToggleWishlist,
}) => {
  const [copied, setCopied] = useState(false);
  const storeName = product.store || product.retailer || 'Official Store';

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const shareUrl = `${window.location.origin}/product/${product.id}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} | Fyndora`,
          text: `Check out this curated find: ${product.name} for ${product.price}`,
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

  const handleCardClick = () => {
    if (onQuickView) {
      onQuickView(product);
    }
  };

  return (
    <article
      onClick={handleCardClick}
      className="group relative flex flex-col justify-between bg-white rounded-3xl p-3 sm:p-4 border border-brand-border/70 shadow-soft-sm hover:shadow-soft-xl hover:border-lavender-200 transition-all duration-300 cursor-pointer"
      aria-label={product.name}
    >
      {/* Top Media & Badges */}
      <div className="relative w-full">
        <ImageGallery
          images={product.images}
          productName={product.name}
          aspectRatio="square"
          onClickImage={handleCardClick}
        />

        {/* Floating Category, Rating & Highlight Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 z-10 pointer-events-none">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/90 text-brand-dark backdrop-blur-md shadow-soft-sm border border-black/5">
            {product.category}
          </span>
          {product.rating && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amberAccent-500 text-brand-dark shadow-soft-sm">
              <Star className="w-3 h-3 fill-current" />
              <span>{product.rating}</span>
            </span>
          )}
          {product.badge && (
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-lavender-500 text-white shadow-soft-sm">
              <Sparkles className="w-3 h-3" />
              {product.badge}
            </span>
          )}
        </div>

        {/* Action Buttons: Wishlist & Share */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5 z-10">
          {onToggleWishlist && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleWishlist(product);
              }}
              aria-label={isWishlisted ? 'Remove from saved' : 'Save to wishlist'}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 shadow-soft-md backdrop-blur-md ${
                isWishlisted
                  ? 'bg-coral-500 text-white scale-110'
                  : 'bg-white/90 text-brand-subtext hover:text-coral-500 hover:bg-white'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${isWishlisted ? 'fill-current' : 'stroke-[2]'}`}
              />
            </button>
          )}

          <button
            type="button"
            onClick={handleShare}
            aria-label="Share product"
            className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-brand-subtext hover:text-lavender-600 flex items-center justify-center transition-all duration-200 shadow-soft-md backdrop-blur-md opacity-80 group-hover:opacity-100"
          >
            {copied ? (
              <Check className="w-4 h-4 text-mint-600" />
            ) : (
              <Share2 className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Product Content */}
      <div className="flex flex-col flex-grow pt-3.5 pb-2 px-1">
        {/* Store Info */}
        <div className="flex items-center justify-between text-[12px] text-brand-subtext mb-1 font-medium">
          <span className="text-lavender-600 font-semibold flex items-center gap-1">
            <Store className="w-3 h-3" />
            <span>{storeName}</span>
          </span>
          <span className="text-gray-400 text-[11px]">Updated {product.updated_at}</span>
        </div>

        {/* Product Title */}
        <h3 className="font-semibold text-brand-dark text-sm sm:text-base leading-snug line-clamp-2 group-hover:text-lavender-700 transition-colors">
          {product.name}
        </h3>

        {/* Short Description */}
        <p className="mt-1.5 text-xs text-brand-subtext line-clamp-2 leading-relaxed">
          {product.details}
        </p>

        {/* Feature Badges: Delivery & Payment */}
        {(product.delivery || product.payment) && (
          <div className="mt-3 flex flex-wrap gap-1.5 pt-1">
            {product.delivery && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-semibold bg-mint-50 text-mint-800 border border-mint-200/70">
                <Truck className="w-3 h-3 text-mint-600" />
                <span>{product.delivery}</span>
              </span>
            )}
            {product.payment && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-semibold bg-skyAccent-50 text-skyAccent-800 border border-skyAccent-200/70">
                <CreditCard className="w-3 h-3 text-skyAccent-600" />
                <span>{product.payment}</span>
              </span>
            )}
          </div>
        )}
      </div>

      {/* Price & Buy CTA Bar */}
      <div className="pt-2.5 border-t border-brand-border/50 flex items-center justify-between gap-2 mt-auto">
        <div className="flex flex-col">
          <span className="text-[11px] font-medium text-brand-subtext uppercase tracking-wider">
            Price
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-base sm:text-lg font-bold text-brand-dark tracking-tight">
              {formatPriceDisplay(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through">
                {product.originalPrice}
              </span>
            )}
          </div>
        </div>

        {/* View & Buy Button - Direct official store redirection */}
        <a
          href={product.link}
          target="_blank"
          rel="nofollow noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center justify-center gap-1 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl bg-brand-dark hover:bg-lavender-600 active:scale-95 text-white text-xs sm:text-sm font-semibold transition-all duration-200 shadow-soft-sm hover:shadow-glow-lavender"
          aria-label={`View & Buy ${product.name} on ${storeName}`}
        >
          <span className="hidden sm:inline">View &amp; Buy on {storeName}</span>
          <span className="sm:hidden">View &amp; Buy</span>
          <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
        </a>
      </div>
    </article>
  );
};
