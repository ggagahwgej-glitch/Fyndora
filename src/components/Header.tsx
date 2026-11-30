'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Search,
  Heart,
  Menu,
  X,
  Sparkles,
  RefreshCw,
  ShoppingBag,
  Award,
} from 'lucide-react';
import { Logo } from '@/components/Logo';

interface HeaderProps {
  onOpenSearch?: () => void;
  onOpenWishlist?: () => void;
  wishlistCount?: number;
  onRefreshData?: () => void;
  isRefreshing?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSearch,
  onOpenWishlist,
  wishlistCount = 0,
  onRefreshData,
  isRefreshing = false,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isScrolled = window.scrollY > 20;
          if (isScrolled !== scrolledRef.current) {
            scrolledRef.current = isScrolled;
            setScrolled(isScrolled);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white shadow-soft-sm border-b border-brand-border/90'
          : 'bg-[#FAFAF8] border-b border-brand-border/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          {/* Left: Brand Logo & Tagline */}
          <div className="flex items-center gap-3">
            <Logo size="md" />
          </div>

          {/* Center Search Bar Trigger (Desktop) */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
            <button
              type="button"
              onClick={onOpenSearch}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-2xl bg-white border border-brand-border text-brand-subtext hover:border-lavender-400 hover:text-brand-dark transition-colors shadow-soft-sm group"
            >
              <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                <Search className="w-4 h-4 text-brand-subtext group-hover:text-lavender-600 transition-colors" />
                <span>Search top-rated fashion, gadgets, home decor...</span>
              </div>
              <kbd className="hidden lg:inline-flex items-center gap-0.5 px-2 py-0.5 rounded-lg bg-brand-muted text-[10px] font-semibold text-gray-400">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Right Navigation & Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Direct Nav Links */}
            <nav className="hidden lg:flex items-center gap-1 mr-2 text-xs font-bold text-brand-dark">
              <Link
                href="/#catalog"
                className="px-3 py-2 rounded-xl hover:bg-brand-muted hover:text-lavender-700 transition-colors"
              >
                Catalog
              </Link>
              <Link
                href="/#collections"
                className="px-3 py-2 rounded-xl hover:bg-brand-muted hover:text-lavender-700 transition-colors"
              >
                Curated Collections
              </Link>
              <Link
                href="/about"
                className="px-3 py-2 rounded-xl hover:bg-brand-muted hover:text-lavender-700 transition-colors"
              >
                About Standards
              </Link>
              <Link
                href="/contact"
                className="px-3 py-2 rounded-xl hover:bg-brand-muted hover:text-lavender-700 transition-colors"
              >
                Contact
              </Link>
            </nav>

            {/* Mobile Search Button */}
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Open search modal"
              className="md:hidden w-9 h-9 rounded-2xl bg-white border border-brand-border text-brand-dark flex items-center justify-center shadow-soft-sm active:bg-gray-100"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Refresh Sheet Data Button (Subtle sync) */}
            {onRefreshData && (
              <button
                type="button"
                onClick={onRefreshData}
                disabled={isRefreshing}
                aria-label="Refresh latest verified prices"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-white hover:bg-brand-muted border border-brand-border text-brand-dark flex items-center justify-center shadow-soft-sm transition-colors"
                title="Sync latest verified picks and prices"
              >
                <RefreshCw
                  className={`w-4 h-4 text-lavender-600 ${isRefreshing ? 'animate-spin' : ''}`}
                />
              </button>
            )}

            {/* Wishlist Button */}
            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Wishlist with ${wishlistCount} items`}
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-white hover:bg-brand-muted border border-brand-border text-brand-dark flex items-center justify-center shadow-soft-sm transition-colors"
            >
              <Heart className="w-4 h-4 text-coral-500" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-coral-500 text-white text-[11px] font-bold flex items-center justify-center shadow-soft-sm animate-scale">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
              className="md:hidden w-9 h-9 rounded-2xl bg-white border border-brand-border text-brand-dark flex items-center justify-center shadow-soft-sm"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-out Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-brand-border p-4 animate-slide-up shadow-lg">
          <nav className="flex flex-col gap-2">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-2xl text-sm font-semibold text-brand-dark hover:bg-brand-muted flex items-center justify-between"
            >
              <span>Explore Verified Discoveries</span>
              <ShoppingBag className="w-4 h-4 text-lavender-600" />
            </Link>

            <Link
              href="/#collections"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-2xl text-sm font-semibold text-brand-dark hover:bg-brand-muted flex items-center justify-between"
            >
              <span>Best Value Collections</span>
              <Sparkles className="w-4 h-4 text-coral-500" />
            </Link>

            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-2xl text-sm font-semibold text-brand-dark hover:bg-brand-muted flex items-center justify-between"
            >
              <span>About Our Quality Standards</span>
              <Award className="w-4 h-4 text-mint-600" />
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-2xl text-sm font-semibold text-brand-dark hover:bg-brand-muted"
            >
              Contact Editorial Team
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
