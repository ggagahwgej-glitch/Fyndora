'use client';

import React from 'react';
import Link from 'next/link';
import {
  Shirt,
  Sparkles,
  Smartphone,
  Home,
  HeartHandshake,
  Footprints,
  Watch,
  Compass,
  ArrowRight,
  Layers,
  Activity,
} from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import { Product } from '@/types';
import { slugify } from '@/lib/utils';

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
        return <Shirt className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5" />;
      case 'Home':
        return <Home className="w-5 h-5" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5" />;
      case 'Footprints':
        return <Footprints className="w-5 h-5" />;
      case 'Watch':
        return <Watch className="w-5 h-5" />;
      case 'Activity':
        return <Activity className="w-5 h-5" />;
      case 'Compass':
      default:
        return <Compass className="w-5 h-5" />;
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
    <section className="w-full py-8 sm:py-12 bg-white/60 border-y border-brand-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6 sm:mb-8">
          <div>
            <span className="text-xs font-bold text-lavender-600 uppercase tracking-wider block mb-1">
              Shop by Department
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight">
              Curated Categories
            </h2>
          </div>

          <a
            href="#catalog"
            className="text-xs sm:text-sm font-semibold text-brand-dark hover:text-lavender-600 inline-flex items-center gap-1 transition-colors"
          >
            <span>View All Finds</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {siteConfig.defaultCategories.map((cat) => {
            const count = categoryCounts[cat.name] || 0;
            return (
              <div
                key={cat.id}
                onClick={() => handleCategoryClick(cat.name)}
                className="group relative p-4 sm:p-5 rounded-3xl bg-white border border-brand-border/80 shadow-soft-sm hover:shadow-soft-md hover:border-lavender-300 transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden"
              >
                {/* Background soft color splash on hover */}
                <div
                  className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full opacity-20 group-hover:scale-150 transition-transform duration-500 pointer-events-none"
                  style={{ backgroundColor: cat.color }}
                />

                <div className="flex items-center justify-between mb-3">
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110"
                    style={{ backgroundColor: cat.accentBg, color: cat.color }}
                  >
                    {getIcon(cat.iconName)}
                  </div>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-brand-bg text-brand-subtext">
                    {count === 1 ? '1 find' : `${count} finds`}
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-brand-dark text-sm sm:text-base group-hover:text-lavender-700 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-xs text-brand-subtext line-clamp-1">
                    {cat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
