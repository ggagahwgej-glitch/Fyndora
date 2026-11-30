'use client';

import React from 'react';
import {
  ShieldCheck,
  Star,
  Sparkles,
  CreditCard,
  CheckCircle,
  Award,
  Layers,
  SearchCheck,
} from 'lucide-react';

export const TrustBadges: React.FC = () => {
  return (
    <section className="w-full py-12 sm:py-16 bg-white border-t border-brand-border/60 cv-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-bold text-lavender-600 uppercase tracking-wider block mb-1">
            Our Quality Standards
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight">
            How FYNDORA Selects &amp; Verifies
          </h2>
          <p className="mt-2 text-sm text-brand-subtext">
            We are an independent consumer discovery and review brand. We filter out the noise so you
            only spend on products that deliver verified quality and true value for money.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="p-6 rounded-3xl bg-brand-bg border border-brand-border/80 flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-lavender-100 text-lavender-600 flex items-center justify-center mb-4">
              <SearchCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-brand-dark text-base mb-1.5">
              1. Deep Review Research
            </h3>
            <p className="text-xs text-brand-subtext leading-relaxed">
              We analyze verified buyer feedback, eliminating fake ratings to ensure honest satisfaction and lasting durability.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-3xl bg-brand-bg border border-brand-border/80 flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-skyAccent-100 text-skyAccent-600 flex items-center justify-center mb-4">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-brand-dark text-base mb-1.5">
              2. Build &amp; Material Quality
            </h3>
            <p className="text-xs text-brand-subtext leading-relaxed">
              We prioritize organic fabrics, ergonomic construction, robust battery lifespans, and
              reliable warranties.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-3xl bg-brand-bg border border-brand-border/80 flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-mint-100 text-mint-600 flex items-center justify-center mb-4">
              <CreditCard className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-brand-dark text-base mb-1.5">
              3. Honest Value-for-Money
            </h3>
            <p className="text-xs text-brand-subtext leading-relaxed">
              You get direct links to official retailers at standard prices with zero markups or middleman
              fees.
            </p>
          </div>

          {/* Card 4 */}
          <div className="p-6 rounded-3xl bg-brand-bg border border-brand-border/80 flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-coral-100 text-coral-600 flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-brand-dark text-base mb-1.5">
              4. 100% Retailer Protection
            </h3>
            <p className="text-xs text-brand-subtext leading-relaxed">
              All transactions, delivery, and returns are backed directly by official Amazon, Flipkart, or
              Myntra guarantees.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
