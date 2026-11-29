'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Search,
  Heart,
  Menu,
  X,
  Sparkles,
  RefreshCw,
  FileSpreadsheet,
  HelpCircle,
  ExternalLink,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';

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

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft-sm border-b border-brand-border/70'
          : 'bg-brand-bg/90 backdrop-blur-sm border-b border-brand-border/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          {/* Left: Brand Logo & Tagline */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500 rounded-xl"
              aria-label="Fyndora Home"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-tr from-lavender-600 via-coral-500 to-skyAccent-500 flex items-center justify-center text-white shadow-soft-md group-hover:scale-105 transition-transform">
                <Sparkles className="w-5 h-5 fill-current" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-xl sm:text-2xl font-black text-brand-dark tracking-tight">
                    {siteConfig.name}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-mint-500 animate-pulse" />
                </div>
                <span className="hidden sm:inline-block text-[10px] font-semibold text-brand-subtext tracking-wider uppercase">
                  Curated Shopping Discovery
                </span>
              </div>
            </Link>
          </div>

          {/* Center Search Bar Trigger (Desktop) */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
            <button
              type="button"
              onClick={onOpenSearch}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-2xl bg-white border border-brand-border/80 text-brand-subtext hover:border-lavender-400 hover:text-brand-dark transition-all shadow-soft-sm group"
            >
              <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                <Search className="w-4 h-4 text-brand-subtext group-hover:text-lavender-600 transition-colors" />
                <span>Search fashion, gadgets, home decor...</span>
              </div>
              <kbd className="hidden lg:inline-flex items-center gap-0.5 px-2 py-0.5 rounded-lg bg-brand-muted text-[10px] font-semibold text-gray-400">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Right Navigation & Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Mobile Search Button */}
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Open search modal"
              className="md:hidden w-9 h-9 rounded-2xl bg-white border border-brand-border text-brand-dark flex items-center justify-center shadow-soft-sm hover:bg-gray-100"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Google Sheets Guide / Admin Link */}
            <Link
              href="/guide"
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white hover:bg-brand-muted border border-brand-border text-xs font-semibold text-brand-dark transition-colors shadow-soft-sm"
              title="Google Sheets Connection Guide & Template"
            >
              <FileSpreadsheet className="w-4 h-4 text-mint-600" />
              <span>Sheet Admin</span>
            </Link>

            {/* Refresh Sheet Data Button */}
            {onRefreshData && (
              <button
                type="button"
                onClick={onRefreshData}
                disabled={isRefreshing}
                aria-label="Refresh product catalog from Google Sheets"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-white hover:bg-brand-muted border border-brand-border text-brand-dark flex items-center justify-center shadow-soft-sm transition-all"
                title="Sync latest products from Google Sheets"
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
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-white hover:bg-brand-muted border border-brand-border text-brand-dark flex items-center justify-center shadow-soft-sm transition-all"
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
              <span>Explore Discoveries</span>
              <ShoppingBag className="w-4 h-4 text-lavender-600" />
            </Link>

            <Link
              href="/#collections"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-2xl text-sm font-semibold text-brand-dark hover:bg-brand-muted flex items-center justify-between"
            >
              <span>Curated Collections</span>
              <Sparkles className="w-4 h-4 text-coral-500" />
            </Link>

            <Link
              href="/guide"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-2xl text-sm font-semibold text-brand-dark hover:bg-brand-muted flex items-center justify-between"
            >
              <span>Google Sheets Admin Guide</span>
              <FileSpreadsheet className="w-4 h-4 text-mint-600" />
            </Link>

            <Link
              href="/affiliate-disclosure"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-2xl text-sm font-semibold text-brand-dark hover:bg-brand-muted flex items-center justify-between"
            >
              <span>Affiliate Disclosure</span>
              <ShieldCheck className="w-4 h-4 text-skyAccent-600" />
            </Link>

            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-2xl text-sm font-semibold text-brand-dark hover:bg-brand-muted"
            >
              About Us
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-2xl text-sm font-semibold text-brand-dark hover:bg-brand-muted"
            >
              Contact &amp; Partnerships
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
