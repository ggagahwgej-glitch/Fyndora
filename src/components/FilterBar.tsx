'use client';

import React from 'react';
import {
  Search,
  X,
  SlidersHorizontal,
  ArrowUpDown,
  Tag,
  Check,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { FilterState, SortOption } from '@/types';

interface FilterBarProps {
  filters: FilterState;
  onChangeFilters: (updated: Partial<FilterState>) => void;
  onResetFilters: () => void;
  categories: string[];
  retailers: string[];
  totalResults: number;
  totalProducts: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onChangeFilters,
  onResetFilters,
  categories,
  retailers,
  totalResults,
  totalProducts,
}) => {
  const [showAdvanced, setShowAdvanced] = React.useState(false);

  const pricePresets = [
    { label: 'All Prices', min: 0, max: 100000 },
    { label: 'Under ₹1,000', min: 0, max: 999 },
    { label: '₹1,000 - ₹2,499', min: 1000, max: 2499 },
    { label: '₹2,500 - ₹4,999', min: 2500, max: 4999 },
    { label: '₹5,000+', min: 5000, max: 100000 },
  ];

  const hasActiveFilters =
    Boolean(filters.searchQuery) ||
    Boolean(filters.selectedCategory) ||
    Boolean(filters.selectedRetailer) ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < 100000 ||
    filters.onlyFeatured ||
    filters.sortBy !== 'latest' ||
    Boolean(filters.selectedCollection);

  return (
    <div className="w-full bg-white rounded-3xl p-4 sm:p-6 border border-brand-border/80 shadow-soft-sm mb-6 sm:mb-8">
      {/* Top Search & Primary Sort Controls */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-subtext" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={(e) => onChangeFilters({ searchQuery: e.target.value })}
            placeholder="Search by product name, category, or features (e.g. linen shirt, earbuds, lamp)..."
            className="w-full pl-10 pr-10 py-3 rounded-2xl bg-brand-bg border border-brand-border/80 text-sm text-brand-dark placeholder-brand-subtext/70 focus:bg-white focus:border-lavender-500 transition-colors"
          />
          {filters.searchQuery && (
            <button
              onClick={() => onChangeFilters({ searchQuery: '' })}
              type="button"
              aria-label="Clear search"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-gray-200 hover:bg-gray-300 text-brand-dark flex items-center justify-center text-xs"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Sort Dropdown & Filter Toggle */}
        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          {/* Sort By Dropdown */}
          <div className="relative flex-1 sm:flex-initial min-w-[170px]">
            <ArrowUpDown className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-brand-subtext pointer-events-none" />
            <select
              value={filters.sortBy}
              onChange={(e) => onChangeFilters({ sortBy: e.target.value as SortOption })}
              aria-label="Sort products"
              className="w-full pl-9 pr-8 py-3 rounded-2xl bg-brand-bg border border-brand-border/80 text-xs sm:text-sm font-semibold text-brand-dark focus:border-lavender-500 appearance-none cursor-pointer"
            >
              <option value="latest">Latest Updated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>

          {/* Toggle More Filters Button */}
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={`flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl border text-xs sm:text-sm font-semibold transition-colors ${
              showAdvanced || hasActiveFilters
                ? 'bg-lavender-100 border-lavender-300 text-lavender-800'
                : 'bg-brand-bg border-brand-border text-brand-dark hover:bg-gray-100'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-lavender-600 animate-pulse" />
            )}
          </button>
        </div>
      </div>

      {/* Horizontal Category Pill Filter Bar */}
      <div className="mt-4 pt-3 border-t border-brand-border/60">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => onChangeFilters({ selectedCategory: '', selectedCollection: undefined })}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
              !filters.selectedCategory
                ? 'bg-brand-dark text-white shadow-soft-sm'
                : 'bg-brand-bg text-brand-subtext hover:text-brand-dark hover:bg-gray-200'
            }`}
          >
            All Products ({totalProducts})
          </button>

          {categories.map((cat) => {
            const isSelected = filters.selectedCategory.toLowerCase() === cat.toLowerCase();
            return (
              <button
                key={cat}
                type="button"
                onClick={() =>
                  onChangeFilters({
                    selectedCategory: isSelected ? '' : cat,
                    selectedCollection: undefined,
                  })
                }
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-lavender-600 text-white shadow-soft-sm'
                    : 'bg-brand-bg text-brand-subtext hover:text-brand-dark hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Collapsible Advanced Filters (Price Presets, Retailers, Trending only) */}
      {showAdvanced && (
        <div className="mt-4 pt-4 border-t border-brand-border/60 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-slide-up">
          {/* Price Range Presets */}
          <div>
            <label className="block text-xs font-bold text-brand-subtext uppercase tracking-wider mb-2">
              Price Range
            </label>
            <div className="flex flex-wrap gap-1.5">
              {pricePresets.map((preset) => {
                const isActive =
                  filters.priceRange[0] === preset.min && filters.priceRange[1] === preset.max;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => onChangeFilters({ priceRange: [preset.min, preset.max] })}
                    className={`px-3 py-1 rounded-xl text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-mint-600 text-white font-semibold'
                        : 'bg-brand-bg text-brand-charcoal hover:bg-gray-200'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Store / Platform Filter Chips */}
          <div>
            <label className="block text-xs font-bold text-brand-subtext uppercase tracking-wider mb-2">
              Official Store / Platform
            </label>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => onChangeFilters({ selectedRetailer: '' })}
                className={`px-3 py-1 rounded-xl text-xs font-medium transition-colors ${
                  !filters.selectedRetailer
                    ? 'bg-skyAccent-600 text-white font-semibold'
                    : 'bg-brand-bg text-brand-charcoal hover:bg-gray-200'
                }`}
              >
                All Stores
              </button>
              {retailers.map((ret) => {
                const isSelected = filters.selectedRetailer.toLowerCase() === ret.toLowerCase();
                return (
                  <button
                    key={ret}
                    type="button"
                    onClick={() => onChangeFilters({ selectedRetailer: isSelected ? '' : ret })}
                    className={`px-3 py-1 rounded-xl text-xs font-medium transition-colors ${
                      isSelected
                        ? 'bg-skyAccent-600 text-white font-semibold'
                        : 'bg-brand-bg text-brand-charcoal hover:bg-gray-200'
                    }`}
                  >
                    {ret}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured / Trending Toggle & Reset */}
          <div className="flex flex-col justify-between">
            <div>
              <label className="block text-xs font-bold text-brand-subtext uppercase tracking-wider mb-2">
                Special Highlights
              </label>
              <button
                type="button"
                onClick={() => onChangeFilters({ onlyFeatured: !filters.onlyFeatured })}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                  filters.onlyFeatured
                    ? 'bg-coral-500 text-white font-semibold'
                    : 'bg-brand-bg text-brand-charcoal hover:bg-gray-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Trending Finds Only</span>
              </button>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-3 sm:mt-0 inline-flex items-center gap-1 text-xs text-coral-600 hover:text-coral-700 font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All Filters</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Results Count & Active Filter Tags Bar */}
      <div className="mt-3.5 pt-3 border-t border-brand-border/40 flex items-center justify-between text-xs text-brand-subtext">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-brand-dark">
            Showing {totalResults} of {totalProducts} verified finds
          </span>
          {filters.selectedCategory && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-lavender-50 text-lavender-700 font-medium">
              Category: {filters.selectedCategory}
              <button
                type="button"
                onClick={() => onChangeFilters({ selectedCategory: '' })}
                className="hover:text-black ml-0.5"
              >
                ×
              </button>
            </span>
          )}
          {filters.selectedRetailer && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-skyAccent-50 text-skyAccent-700 font-medium">
              Store: {filters.selectedRetailer}
              <button
                type="button"
                onClick={() => onChangeFilters({ selectedRetailer: '' })}
                className="hover:text-black ml-0.5"
              >
                ×
              </button>
            </span>
          )}
          {filters.searchQuery && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-gray-100 text-brand-dark font-medium">
              Keyword: &quot;{filters.searchQuery}&quot;
              <button
                type="button"
                onClick={() => onChangeFilters({ searchQuery: '' })}
                className="hover:text-black ml-0.5"
              >
                ×
              </button>
            </span>
          )}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="text-xs text-lavender-600 hover:text-lavender-800 font-semibold"
          >
            Clear All
          </button>
        )}
      </div>
    </div>
  );
};
