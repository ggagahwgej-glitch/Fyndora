'use client';

import React from 'react';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Tag,
  ShoppingBag,
  Flame,
  Award,
  Star,
  CheckCircle2,
} from 'lucide-react';

interface HeroProps {
  totalProducts?: number;
  onExploreClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ totalProducts = 24, onExploreClick }) => {
  return (
    <section className="relative w-full pt-8 sm:pt-14 pb-12 sm:pb-16 overflow-hidden">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none -z-10">
        <div className="absolute top-4 left-4 sm:left-12 w-72 h-72 rounded-full bg-lavender-200/40 blur-3xl" />
        <div className="absolute top-12 right-4 sm:right-16 w-80 h-80 rounded-full bg-skyAccent-200/40 blur-3xl" />
        <div className="absolute bottom-4 left-1/3 w-64 h-64 rounded-full bg-coral-100/40 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Curated Quality Status Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white border border-brand-border/80 shadow-soft-sm text-xs sm:text-sm font-semibold text-brand-dark mb-6 animate-fade-in">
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
          We research, test, and filter thousands of products to showcase only the top-tier finds
          vetted for <strong>verified 4.5★+ reviews</strong>, durable build quality, and unmatched
          value across India&apos;s leading shopping platforms.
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
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-brand-dark hover:bg-lavender-600 active:scale-95 text-white font-bold text-sm sm:text-base transition-all duration-200 shadow-soft-md hover:shadow-glow-lavender"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Explore Vetted Finds</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#collections"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-brand-muted text-brand-dark font-semibold text-sm sm:text-base border border-brand-border/80 transition-all duration-200 shadow-soft-sm"
          >
            <Flame className="w-4 h-4 text-coral-500" />
            <span>Top Value Under ₹499</span>
          </a>
        </div>

        {/* Trust & Quality Badges Strip */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl">
          <div className="p-3 sm:p-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-brand-border/60 shadow-soft-sm flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-lavender-100 flex items-center justify-center text-lavender-600 flex-shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block text-xs font-bold text-brand-dark">Top 1% Curated</span>
              <span className="text-[11px] text-brand-subtext">Strict quality criteria</span>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-brand-border/60 shadow-soft-sm flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-mint-100 flex items-center justify-center text-mint-600 flex-shrink-0">
              <Star className="w-4 h-4 fill-current" />
            </div>
            <div className="text-left">
              <span className="block text-xs font-bold text-brand-dark">4.5★+ Ratings</span>
              <span className="text-[11px] text-brand-subtext">Verified buyer reviews</span>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-brand-border/60 shadow-soft-sm flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-skyAccent-100 flex items-center justify-center text-skyAccent-600 flex-shrink-0">
              <Tag className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block text-xs font-bold text-brand-dark">Honest Value</span>
              <span className="text-[11px] text-brand-subtext">Direct retailer price</span>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-brand-border/60 shadow-soft-sm flex items-center gap-2.5">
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
