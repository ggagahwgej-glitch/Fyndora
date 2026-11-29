'use client';

import React from 'react';
import Link from 'next/link';
import {
  FileSpreadsheet,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Sliders,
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

  const isLiveSheet = sheetStatus.source === 'google-sheets' || sheetStatus.source === 'custom-url';

  return (
    <aside
      aria-label="Data source status"
      className="w-full bg-brand-muted/80 border-b border-brand-border/60 py-2 px-4 text-xs"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        {/* Left Status Text */}
        <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
          <span
            className={`flex h-2 w-2 rounded-full ${
              isLiveSheet ? 'bg-mint-500 animate-pulse' : 'bg-lavender-500'
            }`}
          />
          <span className="font-semibold text-brand-dark">
            {isLiveSheet ? 'Google Sheets Live Sync' : 'Verified Curated Catalog'}
          </span>
          <span className="text-gray-300">•</span>
          <span className="text-brand-subtext">
            {sheetStatus.totalActive} active finds
          </span>
          {sheetStatus.error && (
            <span className="inline-flex items-center gap-1 text-coral-600 bg-coral-50 px-2 py-0.5 rounded-md font-medium">
              <AlertCircle className="w-3 h-3" />
              <span>Offline Backup Active</span>
            </span>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="inline-flex items-center gap-1 text-lavender-700 hover:text-lavender-900 font-semibold"
            title="Refresh from Google Sheets"
          >
            <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>{isRefreshing ? 'Syncing...' : 'Sync Data'}</span>
          </button>

          <Link
            href="/guide"
            className="inline-flex items-center gap-1 text-mint-700 hover:text-mint-900 font-semibold"
          >
            <FileSpreadsheet className="w-3 h-3" />
            <span>Connect Sheet</span>
          </Link>
        </div>
      </div>
    </aside>
  );
};
