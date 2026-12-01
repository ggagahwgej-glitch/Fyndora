'use client';

import React from 'react';
import {
  ArrowRight,
  Tag,
  ShoppingBag,
  Award,
  Star,
  ExternalLink,
} from 'lucide-react';

interface HeroProps {
  totalProducts?: number;
  onExploreClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ totalProducts = 1, onExploreClick }) => {
  return (
    <section className="relative w-full pt-8 sm:pt-14 pb-10 sm:pb-14 overflow-hidden">
      {/* Lightweight, Pure CSS & SVG Stylish Backdrop (Zero Lag, Zero Layout Shift) */}
      <div 
        aria-hidden="true" 
        className="absolute inset-0 pointer-events-none -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(139,92,246,0.12),rgba(250,250,248,0))]" 
      />
      
      {/* Subtle Vector Accents (Left & Right) */}
      <div 
        aria-hidden="true" 
        className="absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none"
      >
        {/* Left Subtle Geometric Grid Dots */}
        <svg 
          className="absolute -top-6 left-1 sm:left-8 w-40 sm:w-56 h-40 sm:h-56 opacity-25 text-lavender-400" 
          fill="currentColor" 
          viewBox="0 0 100 100"
        >
          <pattern id="hero-dot-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" />
          </pattern>
          <rect width="100" height="100" fill="url(#hero-dot-pattern)" />
        </svg>

        {/* Right Subtle Vector Starburst Arc */}
        <svg 
          className="absolute top-2 right-2 sm:right-10 w-44 sm:w-64 h-44 sm:h-64 opacity-20 text-skyAccent-500" 
          fill="none" 
          viewBox="0 0 200 200"
        >
          <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
          <circle cx="100" cy="100" r="40" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" />
          <path d="M100 10 L100 30 M100 170 L100 190 M10 100 L30 100 M170 100 L190 100" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Curated Quality Status Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white border border-brand-border/80 shadow-soft-sm text-xs sm:text-sm font-semibold text-brand-dark mb-6">
          <span className="flex h-2 w-2 rounded-full bg-mint-500 animate-pulse" />
          <span className="text-lavender-700 font-bold">QUALITY • REVIEWS • VALUE</span>
          <span className="text-gray-300">•</span>
          <span className="text-brand-subtext font-normal">Official Brand Stores &amp; Marketplaces</span>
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
          Discover handpicked finds, curated shopping picks, and carefully selected products across India&apos;s leading shopping platforms.
        </p>

        {/* Primary CTA Button */}
        <div className="mt-8 flex items-center justify-center w-full sm:w-auto">
          <a
            href="#catalog"
            onClick={(e) => {
              if (onExploreClick) {
                e.preventDefault();
                onExploreClick();
              }
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-brand-dark hover:bg-lavender-600 active:scale-95 text-white font-bold text-sm sm:text-base transition-colors duration-200 shadow-soft-md"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Explore Handpicked Finds</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 4 Stylish Visual Highlight Cards */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 w-full max-w-4xl">
          {/* Card 1: Handpicked Finds */}
          <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 bg-gradient-to-br from-purple-50/90 via-lavender-50/40 to-white border border-purple-100/90 shadow-soft-sm hover:-translate-y-0.5 transition-transform duration-200 flex items-center gap-3 text-left">
            <div className="absolute -right-3 -top-3 w-16 h-16 rounded-full bg-purple-200/30 pointer-events-none" />
            
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
              <Award className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="relative z-10 min-w-0">
              <span className="block text-xs sm:text-sm font-bold text-brand-dark truncate">Handpicked Finds</span>
              <span className="text-[11px] sm:text-xs text-brand-subtext truncate block">Curated shopping picks</span>
            </div>
          </div>

          {/* Card 2: Carefully Selected */}
          <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 bg-gradient-to-br from-emerald-50/90 via-mint-50/40 to-white border border-emerald-100/90 shadow-soft-sm hover:-translate-y-0.5 transition-transform duration-200 flex items-center gap-3 text-left">
            <div className="absolute -right-3 -top-3 w-16 h-16 rounded-full bg-emerald-200/30 pointer-events-none" />
            
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
            </div>
            <div className="relative z-10 min-w-0">
              <span className="block text-xs sm:text-sm font-bold text-brand-dark truncate">Carefully Selected</span>
              <span className="text-[11px] sm:text-xs text-brand-subtext truncate block">Value-checked quality</span>
            </div>
          </div>

          {/* Card 3: Honest Value */}
          <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 bg-gradient-to-br from-sky-50/90 via-skyAccent-50/40 to-white border border-sky-100/90 shadow-soft-sm hover:-translate-y-0.5 transition-transform duration-200 flex items-center gap-3 text-left">
            <div className="absolute -right-3 -top-3 w-16 h-16 rounded-full bg-sky-200/30 pointer-events-none" />
            
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-gradient-to-br from-sky-600 to-blue-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
              <Tag className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="relative z-10 min-w-0">
              <span className="block text-xs sm:text-sm font-bold text-brand-dark truncate">Honest Value</span>
              <span className="text-[11px] sm:text-xs text-brand-subtext truncate block">Direct store prices</span>
            </div>
          </div>

          {/* Card 4: Official Stores */}
          <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 bg-gradient-to-br from-rose-50/90 via-coral-50/40 to-white border border-rose-100/90 shadow-soft-sm hover:-translate-y-0.5 transition-transform duration-200 flex items-center gap-3 text-left">
            <div className="absolute -right-3 -top-3 w-16 h-16 rounded-full bg-rose-200/30 pointer-events-none" />
            
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-gradient-to-br from-rose-600 to-coral-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
              <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="relative z-10 min-w-0">
              <span className="block text-xs sm:text-sm font-bold text-brand-dark truncate">Official Stores</span>
              <span className="text-[11px] sm:text-xs text-brand-subtext truncate block">Direct retailer links</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
