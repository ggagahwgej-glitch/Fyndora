'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertCircle, RotateCcw, Home } from 'lucide-react';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Machiavelli Runtime Error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-4xl p-8 sm:p-10 border border-brand-border shadow-soft-sm text-center">
        <div className="w-16 h-16 rounded-3xl bg-coral-100 text-coral-600 flex items-center justify-center mx-auto mb-5">
          <AlertCircle className="w-8 h-8" />
        </div>

        <span className="text-xs font-bold text-coral-600 uppercase tracking-wider block mb-1">
          Temporary Glitch
        </span>

        <h1 className="text-2xl font-extrabold text-brand-dark tracking-tight">
          Something went wrong
        </h1>

        <p className="mt-2 text-xs sm:text-sm text-brand-subtext leading-relaxed">
          We encountered an unexpected issue while loading this view. You can retry or head back to the main catalog.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-brand-dark hover:bg-lavender-600 text-white font-bold text-sm transition-colors duration-150 shadow-soft-sm"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-2xl bg-brand-bg hover:bg-gray-100 text-brand-dark font-semibold text-xs border border-brand-border transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
