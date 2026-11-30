'use client';

import React from 'react';
import {
  RefreshCw,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { SheetFetchResult } from '@/types';

interface SheetStatusBannerProps {
  sheetStatus: SheetFetchResult | null;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export const SheetStatusBanner: React.FC<SheetStatusBannerProps> = ({
  sheetStatus,
  onRefresh,
  isRefreshing,
}) => {
  if (!sheetStatus) return null;

  return (
    <aside
      aria-label="Quality curation verification status"
      className="w-full bg-brand-muted/80 border-b border-brand-border/60 py-2 px-4 text-xs select-none"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        {/* Left Status Text */}
        <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
          <span className="flex h-2 w-2 rounded-full bg-mint-500 animate-pulse" />
          <span className="font-bold text-brand-dark">
            FYNDORA Verified Daily Catalog
          </span>
          <span className="text-gray-300">•</span>
          <span className="text-brand-subtext font-medium">
            {sheetStatus.totalActive} editor-vetted finds
          </span>
          <span className="text-gray-300">•</span>
          <span className="text-brand-subtext">Live Retailer Prices Checked</span>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="inline-flex items-center gap-1 text-lavender-700 hover:text-lavender-900 font-semibold transition-colors"
            title="Refresh latest verified prices"
          >
            <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>{isRefreshing ? 'Checking...' : 'Check Latest Prices'}</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
