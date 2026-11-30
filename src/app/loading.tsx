import React from 'react';

export default function Loading() {
  return (
    <div className="min-h-screen bg-brand-bg flex flex-col">
      {/* Header skeleton */}
      <div className="h-16 sm:h-20 bg-white/70 border-b border-brand-border/60 animate-pulse" />

      {/* Main hero skeleton */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 flex-1 flex flex-col items-center">
        <div className="w-48 h-6 bg-brand-muted rounded-full mb-6 animate-pulse" />
        <div className="w-full max-w-xl h-12 bg-brand-muted rounded-2xl mb-4 animate-pulse" />
        <div className="w-full max-w-md h-6 bg-brand-muted rounded-xl mb-8 animate-pulse" />

        {/* 4 Cards Skeleton */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="p-4 rounded-3xl bg-white border border-brand-border/60 shadow-soft-sm space-y-3 animate-pulse"
            >
              <div className="aspect-square w-full rounded-2xl bg-brand-muted" />
              <div className="w-2/3 h-4 bg-brand-muted rounded-md" />
              <div className="w-full h-8 bg-brand-muted rounded-xl" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
