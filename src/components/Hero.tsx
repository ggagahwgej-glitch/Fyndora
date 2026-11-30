'use client';

import React from 'react';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Tag,
  ShoppingBag,
  Award,
  Star,
} from 'lucide-react';

interface HeroProps {
  totalProducts?: number;
  onExploreClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ totalProducts = 1, onExploreClick }) => {
  return (
    <section className="relative w-full pt-8 sm:pt-14 pb-12 sm:pb-16 overflow-hidden">
      {/* Background Smooth Gradient (Hardware Friendly, No Blur Filters) */}
      <div 
        aria-hidden="true" 
        className="absolute inset-0 pointer-events-none -z-10 bg-gradient-to-b from-lavender-50/60 via-brand-bg to-brand-bg" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Curated Quality Status Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white border border-brand-border/80 shadow-soft-sm text-xs sm:text-sm font-semibold text-brand-dark mb-6">
          <span className="flex h-2 w-2 rounded-full bg-mint-500 animate-pulse" />
          <span className="text-lavender-700 font-bold">QUALITY • REVIEWS • VALUE</span>
          <span className="text-gray-300">•</span>
          <span className="text-brand-subtext font-normal">Amazon, Flipkart, Myntra, AJIO</span>
        </div>

        {/* Hero Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-brand-dark tracking-tight leading-[1.12] max-w-4xl">
          Discover Products <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-lavender-600 via-coral-500 to-skyAccent-600 bg-clip-text text-transparent">
            Worth Your Money.
          </span>
        </h1>

        {/* Supporting Subtitle */}
        <p className="mt-4 sm:mt-6 text-sm sm:text-lg text-brand-subtext max-w-2xl leading-relaxed">
          We research, test, and filter products to showcase only <strong>carefully selected &amp; value-checked finds</strong>, durable build quality, and unmatched utility across India&apos;s leading shopping platforms.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
          <a
            href="#catalog"
            onClick={(e) => {
              if (onExploreClick) {
                e.preventDefault();
                onExploreClick();
              }
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-brand-dark hover:bg-lavender-600 active:scale-95 text-white font-bold text-sm sm:text-base transition-colors duration-200 shadow-soft-md"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Explore Vetted Finds</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#collections"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-brand-muted text-brand-dark font-semibold text-sm sm:text-base border border-brand-border transition-colors duration-200 shadow-soft-sm"
          >
            <Sparkles className="w-4 h-4 text-lavender-600" />
            <span>Browse Curated Collections</span>
          </a>
        </div>

        {/* Trust & Quality Badges Strip */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl">
          <div className="p-3 sm:p-4 rounded-2xl bg-white border border-brand-border/80 shadow-soft-sm flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-lavender-100 flex items-center justify-center text-lavender-600 flex-shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block text-xs font-bold text-brand-dark">Top 1% Curated</span>
              <span className="text-[11px] text-brand-subtext">Strict quality criteria</span>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-white border border-brand-border/80 shadow-soft-sm flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-mint-100 flex items-center justify-center text-mint-600 flex-shrink-0">
              <Star className="w-4 h-4 fill-current" />
            </div>
            <div className="text-left">
              <span className="block text-xs font-bold text-brand-dark">Carefully Selected</span>
              <span className="text-[11px] text-brand-subtext">Value-checked finds</span>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-white border border-brand-border/80 shadow-soft-sm flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-skyAccent-100 flex items-center justify-center text-skyAccent-600 flex-shrink-0">
              <Tag className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block text-xs font-bold text-brand-dark">Honest Value</span>
              <span className="text-[11px] text-brand-subtext">Direct store price</span>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-white border border-brand-border/80 shadow-soft-sm flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-coral-100 flex items-center justify-center text-coral-600 flex-shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block text-xs font-bold text-brand-dark">Official Stores</span>
              <span className="text-[11px] text-brand-subtext">100% genuine buyer safety</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
