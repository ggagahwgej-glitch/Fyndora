'use client';

import React from 'react';
import {
  Tag,
  Award,
  Star,
  ExternalLink,
} from 'lucide-react';

interface HeroProps {
  totalProducts?: number;
  onExploreClick?: () => void;
}

export const Hero: React.FC<HeroProps> = () => {
  return (
    <section className="relative w-full pt-8 sm:pt-12 pb-6 sm:pb-8 overflow-hidden">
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
        {/* Hero Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-brand-dark tracking-tight leading-[1.12] max-w-4xl">
          Discover Products <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-lavender-600 via-coral-500 to-skyAccent-600 bg-clip-text text-transparent">
            Worth Your Money.
          </span>
        </h1>

        {/* Supporting Subtitle */}
        <p className="mt-3 sm:mt-5 text-sm sm:text-lg text-brand-subtext max-w-2xl leading-relaxed">
          Handpicked finds with solid ratings—worth a closer look before you buy.
        </p>

        {/* 4 Compact Visual Highlight Badges (Single Row, No Truncation/Ellipsis) */}
        <div className="mt-6 sm:mt-7 flex items-center justify-start sm:justify-center gap-2.5 sm:gap-3.5 overflow-x-auto no-scrollbar scroll-smooth w-full max-w-4xl py-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          {/* Badge 1: Handpicked Finds */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl bg-gradient-to-r from-purple-50/90 via-lavender-50/60 to-white border border-purple-200/80 shadow-soft-sm text-left">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
              <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div className="min-w-0 pr-1">
              <span className="block text-xs sm:text-xs font-bold text-brand-dark whitespace-nowrap">Handpicked Finds</span>
              <span className="block text-[10px] sm:text-[11px] text-brand-subtext whitespace-nowrap">Curated picks</span>
            </div>
          </div>

          {/* Badge 2: Carefully Selected */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl bg-gradient-to-r from-emerald-50/90 via-mint-50/60 to-white border border-emerald-200/80 shadow-soft-sm text-left">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
              <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
            </div>
            <div className="min-w-0 pr-1">
              <span className="block text-xs sm:text-xs font-bold text-brand-dark whitespace-nowrap">Carefully Selected</span>
              <span className="block text-[10px] sm:text-[11px] text-brand-subtext whitespace-nowrap">Value-checked</span>
            </div>
          </div>

          {/* Badge 3: Honest Value */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl bg-gradient-to-r from-sky-50/90 via-skyAccent-50/60 to-white border border-sky-200/80 shadow-soft-sm text-left">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-br from-sky-600 to-blue-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
              <Tag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div className="min-w-0 pr-1">
              <span className="block text-xs sm:text-xs font-bold text-brand-dark whitespace-nowrap">Honest Value</span>
              <span className="block text-[10px] sm:text-[11px] text-brand-subtext whitespace-nowrap">Direct store price</span>
            </div>
          </div>

          {/* Badge 4: Official Stores */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl bg-gradient-to-r from-rose-50/90 via-coral-50/60 to-white border border-rose-200/80 shadow-soft-sm text-left">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-br from-rose-600 to-coral-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
              <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div className="min-w-0 pr-1">
              <span className="block text-xs sm:text-xs font-bold text-brand-dark whitespace-nowrap">Official Stores</span>
              <span className="block text-[10px] sm:text-[11px] text-brand-subtext whitespace-nowrap">Direct links</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
