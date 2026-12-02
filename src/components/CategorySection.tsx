'use client';

import React from 'react';
import {
  Shirt,
  Sparkles,
  Headphones,
  Home,
  HeartHandshake,
  Footprints,
  Watch,
  Compass,
  ArrowRight,
  Activity,
} from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import { Product } from '@/types';

interface CategorySectionProps {
  products: Product[];
  onSelectCategory?: (category: string) => void;
}

export const CategorySection: React.FC<CategorySectionProps> = ({
  products,
  onSelectCategory,
}) => {
  // Count products by category
  const categoryCounts: Record<string, number> = {};
  products.forEach((p) => {
    if (p.active) {
      const catKey = p.category.trim();
      categoryCounts[catKey] = (categoryCounts[catKey] || 0) + 1;
    }
  });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shirt':
        return <Shirt className="w-6 h-6 sm:w-7 sm:h-7" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 sm:w-7 sm:h-7" />;
      case 'Headphones':
        return <Headphones className="w-6 h-6 sm:w-7 sm:h-7" />;
      case 'Home':
        return <Home className="w-6 h-6 sm:w-7 sm:h-7" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6 sm:w-7 sm:h-7" />;
      case 'Footprints':
        return <Footprints className="w-6 h-6 sm:w-7 sm:h-7" />;
      case 'Watch':
        return <Watch className="w-6 h-6 sm:w-7 sm:h-7" />;
      case 'Activity':
        return <Activity className="w-6 h-6 sm:w-7 sm:h-7" />;
      case 'Compass':
      default:
        return <Compass className="w-6 h-6 sm:w-7 sm:h-7" />;
    }
  };

  const handleCategoryClick = (categoryName: string) => {
    if (onSelectCategory) {
      onSelectCategory(categoryName);
      const catalogEl = document.getElementById('catalog');
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="w-full py-4 sm:py-6 bg-white/70 border-y border-brand-border/60 cv-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Header */}
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-lavender-500" />
            <h2 className="text-sm sm:text-base font-extrabold text-brand-dark tracking-tight">
              Curated Categories
            </h2>
          </div>

          <a
            href="#catalog"
            className="text-[11px] sm:text-xs font-semibold text-brand-subtext hover:text-lavender-600 inline-flex items-center gap-1 transition-colors"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Compact Horizontal Scrollable Icon Row */}
        <div className="flex items-start gap-3 sm:gap-6 overflow-x-auto no-scrollbar scroll-smooth py-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          {siteConfig.defaultCategories.map((cat) => {
            const count = categoryCounts[cat.name] || 0;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryClick(cat.name)}
                className="group flex flex-col items-center flex-shrink-0 w-[74px] sm:w-[92px] text-center cursor-pointer focus:outline-none rounded-2xl p-1 transition-transform active:scale-95"
                aria-label={`Browse ${cat.name} (${count} picks)`}
              >
                {/* Round/Squircle Icon Badge */}
                <div
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl sm:rounded-3xl flex items-center justify-center shadow-soft-sm border border-brand-border/80 group-hover:border-lavender-300 group-hover:scale-105 transition-transform duration-150 p-3"
                  style={{ backgroundColor: cat.accentBg, color: cat.color }}
                >
                  {getIcon(cat.iconName)}
                </div>

                {/* Short 1-2 Line Title */}
                <span className="mt-1.5 text-[11px] sm:text-xs font-bold text-brand-dark group-hover:text-lavender-700 leading-tight text-center line-clamp-2 transition-colors">
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
