'use client';

import React from 'react';
import { siteConfig } from '@/config/siteConfig';
import { Product } from '@/types';
import {
  Sparkles,
  ArrowRight,
  Flame,
  Zap,
  Tag,
  Home,
  Gift,
  Coffee,
  Activity,
} from 'lucide-react';

interface CollectionsSectionProps {
  products: Product[];
  onSelectCollection?: (collectionSlug: string) => void;
}

export const CollectionsSection: React.FC<CollectionsSectionProps> = ({
  products,
  onSelectCollection,
}) => {
  const getCollectionIcon = (slug: string) => {
    switch (slug) {
      case 'wellness-recovery':
        return <Activity className="w-5 h-5 text-mint-600" />;
      case 'everyday-essentials':
        return <Coffee className="w-5 h-5 text-skyAccent-600" />;
      case 'smart-gadgets':
        return <Zap className="w-5 h-5 text-lavender-600" />;
      case 'fashion-picks':
        return <Flame className="w-5 h-5 text-coral-600" />;
      case 'home-upgrade':
        return <Home className="w-5 h-5 text-amber-600" />;
      case 'gift-ideas':
      default:
        return <Gift className="w-5 h-5 text-fuchsia-600" />;
    }
  };

  const getCollectionCount = (slug: string) => {
    return products.filter(
      (p) =>
        p.active &&
        (p.collection === slug ||
          (slug === 'wellness-recovery' && p.category.toLowerCase().includes('wellness')))
    ).length;
  };

  const handleCollectionClick = (slug: string) => {
    if (onSelectCollection) {
      onSelectCollection(slug);
      const catalogEl = document.getElementById('catalog');
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="collections" className="w-full py-8 sm:py-12 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="text-xs font-bold text-lavender-600 uppercase tracking-wider block mb-1">
            Curated Themes &amp; Budgets
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight">
            Discover Curated Collections
          </h2>
          <p className="mt-2 text-sm text-brand-subtext">
            Explore hand-assembled curated collections organized by budget, lifestyle utility, and aesthetic.
          </p>
        </div>

        {/* Collections 3-col Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {siteConfig.collections.map((col) => {
            const count = getCollectionCount(col.slug);
            return (
              <div
                key={col.id}
                onClick={() => handleCollectionClick(col.slug)}
                className="group relative p-5 sm:p-6 rounded-3xl bg-white border border-brand-border/80 shadow-soft-sm hover:shadow-soft-lg hover:border-lavender-300 transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-brand-bg flex items-center justify-center shadow-soft-sm group-hover:scale-110 transition-transform">
                      {getCollectionIcon(col.slug)}
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-muted text-brand-dark">
                      {col.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-brand-dark group-hover:text-lavender-700 transition-colors">
                    {col.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-brand-subtext leading-relaxed">
                    {col.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-brand-border/60 flex items-center justify-between text-xs font-semibold text-brand-dark group-hover:text-lavender-600">
                  <span>{count === 1 ? '1 handpicked find' : count > 1 ? `${count} handpicked finds` : 'Explore collection'}</span>
                  <div className="w-7 h-7 rounded-full bg-brand-bg group-hover:bg-lavender-600 group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
