'use client';

import React from 'react';
import {
  Tag,
  Star,
  Sparkles,
  CreditCard,
  Award,
  SearchCheck,
  ExternalLink,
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
            How FYNDORA Curates Products
          </h2>
          <p className="mt-2 text-sm text-brand-subtext">
            We are an independent consumer discovery platform. We handpick standout products that offer solid utility, honest value, and positive buyer reviews.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="p-6 rounded-3xl bg-brand-bg border border-brand-border/80 flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-lavender-100 text-lavender-600 flex items-center justify-center mb-4">
              <SearchCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-brand-dark text-base mb-1.5">
              1. Curated Shopping Picks
            </h3>
            <p className="text-xs text-brand-subtext leading-relaxed">
              We look through customer reviews and ratings to highlight products with genuine positive experiences.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-3xl bg-brand-bg border border-brand-border/80 flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-skyAccent-100 text-skyAccent-600 flex items-center justify-center mb-4">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-brand-dark text-base mb-1.5">
              2. Build &amp; Utility Focus
            </h3>
            <p className="text-xs text-brand-subtext leading-relaxed">
              We focus on practical design, durable construction, and everyday usability for Indian consumers.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-3xl bg-brand-bg border border-brand-border/80 flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-mint-100 text-mint-600 flex items-center justify-center mb-4">
              <CreditCard className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-brand-dark text-base mb-1.5">
              3. Honest Value
            </h3>
            <p className="text-xs text-brand-subtext leading-relaxed">
              Direct links to official stores at regular retailer prices with zero extra fees or markups.
            </p>
          </div>

          {/* Card 4 */}
          <div className="p-6 rounded-3xl bg-brand-bg border border-brand-border/80 flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-coral-100 text-coral-600 flex items-center justify-center mb-4">
              <ExternalLink className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-brand-dark text-base mb-1.5">
              4. Official Store Links
            </h3>
            <p className="text-xs text-brand-subtext leading-relaxed">
              All purchases, shipping, and customer support are handled directly by the respective official stores.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
