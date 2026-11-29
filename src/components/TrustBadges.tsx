'use client';

import React from 'react';
import {
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  CreditCard,
  CheckCircle,
} from 'lucide-react';

export const TrustBadges: React.FC = () => {
  return (
    <section className="w-full py-12 sm:py-16 bg-white border-t border-brand-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-bold text-lavender-600 uppercase tracking-wider block mb-1">
            How Fyndora Works
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight">
            Curated Discovery with Zero Markups
          </h2>
          <p className="mt-2 text-sm text-brand-subtext">
            We are not a store. We are your personal shopping curators who discover products worth
            buying across India&apos;s leading e-commerce platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="p-6 rounded-3xl bg-brand-bg border border-brand-border/80 flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-lavender-100 text-lavender-600 flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-brand-dark text-base mb-1.5">
              1. Handpicked Curation
            </h3>
            <p className="text-xs text-brand-subtext leading-relaxed">
              Every item is selected for high ratings, genuine utility, aesthetic appeal, and fair
              pricing.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-3xl bg-brand-bg border border-brand-border/80 flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-skyAccent-100 text-skyAccent-600 flex items-center justify-center mb-4">
              <CreditCard className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-brand-dark text-base mb-1.5">
              2. Zero Extra Fees
            </h3>
            <p className="text-xs text-brand-subtext leading-relaxed">
              You pay the exact original price on Amazon, Flipkart, Myntra, or AJIO. Never any markup.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-3xl bg-brand-bg border border-brand-border/80 flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-mint-100 text-mint-600 flex items-center justify-center mb-4">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-brand-dark text-base mb-1.5">
              3. Pan-India Delivery
            </h3>
            <p className="text-xs text-brand-subtext leading-relaxed">
              Orders are packaged and shipped directly by the official retailer with their standard fast
              shipping.
            </p>
          </div>

          {/* Card 4 */}
          <div className="p-6 rounded-3xl bg-brand-bg border border-brand-border/80 flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-coral-100 text-coral-600 flex items-center justify-center mb-4">
              <RotateCcw className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-brand-dark text-base mb-1.5">
              4. Safe Returns &amp; Refunds
            </h3>
            <p className="text-xs text-brand-subtext leading-relaxed">
              Enjoy 100% retailer buyer protection, return policies, and customer support on all orders.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
