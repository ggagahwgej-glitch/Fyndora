import React from 'react';
import Link from 'next/link';
import { Compass, ArrowLeft, Home, Search } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const metadata = {
  title: 'Page Not Found | Machiavelli',
  description: 'The requested page or curated product could not be found.',
};

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-bg">
      <Header />

      <main className="flex-1 flex items-center justify-center py-16 px-4">
        <div className="max-w-md w-full bg-white rounded-4xl p-8 sm:p-10 border border-brand-border/80 shadow-soft-sm text-center">
          <div className="w-16 h-16 rounded-3xl bg-lavender-100 text-lavender-600 flex items-center justify-center mx-auto mb-5 shadow-soft-sm">
            <Compass className="w-8 h-8 animate-pulse" />
          </div>

          <span className="text-xs font-bold text-coral-600 uppercase tracking-wider block mb-1">
            404 Error
          </span>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight">
            Discovery Not Found
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-brand-subtext leading-relaxed">
            The page, product find, or category you are looking for might have been moved, updated, or
            is currently unavailable.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <Link
              href="/"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-brand-dark hover:bg-lavender-600 text-white font-bold text-sm transition-colors duration-150 shadow-soft-sm"
            >
              <Home className="w-4 h-4" />
              <span>Back to Homepage</span>
            </Link>

            <Link
              href="/#catalog"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-2xl bg-brand-bg hover:bg-gray-100 text-brand-dark font-semibold text-xs border border-brand-border transition-colors"
            >
              <Search className="w-4 h-4" />
              <span>Explore Active Finds</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
