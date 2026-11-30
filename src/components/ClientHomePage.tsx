'use client';

import React, { useState, useEffect } from 'react';
import { Product, SheetFetchResult } from '@/types';
import { Header } from './Header';
import { SheetStatusBanner } from './SheetStatusBanner';
import { Hero } from './Hero';
import { CategorySection } from './CategorySection';
import { FeaturedSection } from './FeaturedSection';
import { CollectionsSection } from './CollectionsSection';
import { ProductCatalog } from './ProductCatalog';
import { TrustBadges } from './TrustBadges';
import { Footer } from './Footer';
import { SearchModal } from './SearchModal';
import { WishlistDrawer } from './WishlistDrawer';
import { ProductDetailModal } from './ProductDetailModal';

interface ClientHomePageProps {
  initialProducts: Product[];
  initialCategories: string[];
  initialRetailers: string[];
  initialSheetStatus: SheetFetchResult;
}

export const ClientHomePage: React.FC<ClientHomePageProps> = ({
  initialProducts,
  initialCategories,
  initialRetailers,
  initialSheetStatus,
}) => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [categories, setCategories] = useState<string[]>(initialCategories);
  const [retailers, setRetailers] = useState<string[]>(initialRetailers);
  const [sheetStatus, setSheetStatus] = useState<SheetFetchResult>(initialSheetStatus);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Modals and Drawers
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Wishlist IDs from localStorage
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);

  // Selected filters from Categories/Collections
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('');
  const [selectedCollectionFilter, setSelectedCollectionFilter] = useState<string>('');

  // Key to force Catalog reset on collection/category click
  const [catalogKey, setCatalogKey] = useState(0);

  // Load wishlist on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('fyndora_wishlist');
      if (saved) {
        setWishlistIds(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  // Global Keyboard listener for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(product.id);
      const updated = exists ? prev.filter((id) => id !== product.id) : [...prev, product.id];
      try {
        localStorage.setItem('fyndora_wishlist', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const handleRemoveFromWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const updated = prev.filter((id) => id !== productId);
      try {
        localStorage.setItem('fyndora_wishlist', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const handleClearWishlist = () => {
    setWishlistIds([]);
    try {
      localStorage.removeItem('fyndora_wishlist');
    } catch {
      // ignore
    }
  };

  const handleRefreshSheetData = async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch('/api/products?refresh=true');
      if (res.ok) {
        const data: SheetFetchResult = await res.json();
        if (data && data.products && data.products.length > 0) {
          setProducts(data.products);
          setCategories(data.categories);
          setRetailers(data.retailers);
          setSheetStatus(data);
          setCatalogKey((prev) => prev + 1);
        }
      }
    } catch (err) {
      console.warn('Failed to refresh data from Google Sheets', err);
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleCategorySelect = (categoryName: string) => {
    setSelectedCategoryFilter(categoryName);
    setSelectedCollectionFilter('');
    setCatalogKey((prev) => prev + 1);
  };

  const handleCollectionSelect = (collectionSlug: string) => {
    setSelectedCollectionFilter(collectionSlug);
    setSelectedCategoryFilter('');
    setCatalogKey((prev) => prev + 1);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <Header
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        wishlistCount={wishlistIds.length}
        onRefreshData={() => handleRefreshSheetData()}
        isRefreshing={isRefreshing}
      />

      {/* Verification Status Banner */}
      <SheetStatusBanner
        sheetStatus={sheetStatus}
        onRefresh={() => handleRefreshSheetData()}
        isRefreshing={isRefreshing}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          totalProducts={products.length}
          onExploreClick={() => {
            const el = document.getElementById('catalog');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Dynamic Category Tiles */}
        <CategorySection
          products={products}
          onSelectCategory={handleCategorySelect}
        />

        {/* Trending & Featured Finds */}
        <FeaturedSection
          products={products}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(p) => setSelectedProduct(p)}
        />

        {/* Curated Discovery Collections */}
        <CollectionsSection
          products={products}
          onSelectCollection={handleCollectionSelect}
        />

        {/* Main Interactive Product Catalog with Search, Filters & Sort */}
        <ProductCatalog
          key={catalogKey}
          initialProducts={products}
          initialCategories={categories}
          initialRetailers={retailers}
          initialCategoryFilter={selectedCategoryFilter}
          initialCollectionFilter={selectedCollectionFilter}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(p) => setSelectedProduct(p)}
        />

        {/* Trust & Quality Evaluation Section */}
        <TrustBadges />
      </main>

      {/* Footer */}
      <Footer />

      {/* Spotlight Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={products}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        products={products}
        wishlistIds={wishlistIds}
        onRemoveFromWishlist={handleRemoveFromWishlist}
        onClearWishlist={handleClearWishlist}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      {/* Quick View Product Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
      />
    </div>
  );
};
