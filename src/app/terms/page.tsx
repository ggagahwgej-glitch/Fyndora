import React from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const metadata = {
  title: 'Terms and Conditions | FYNDORA',
  description: 'FYNDORA’s terms and conditions of use for website visitors.',
};

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-bg">
      <Header />

      <main className="flex-1 py-10 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-brand-subtext mb-6">
            <Link href="/" className="hover:text-brand-dark">
              Home
            </Link>
            <span>/</span>
            <span className="text-brand-dark font-semibold">Terms &amp; Conditions</span>
          </nav>

          <article className="p-6 sm:p-10 rounded-4xl bg-white border border-brand-border/80 shadow-soft-sm text-sm text-brand-charcoal space-y-6 leading-relaxed">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-lavender-100 text-lavender-700 mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>User Agreement</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
              Terms &amp; Conditions
            </h1>
            <p className="text-xs text-gray-400">Effective Date: November 29, 2026</p>

            <section>
              <h2 className="text-base font-bold text-brand-dark mb-1.5">1. Website Purpose</h2>
              <p>
                FYNDORA provides independent consumer product research, curation, and verified retailer
                redirection. We do not sell, manufacture, warehouse, or directly ship products.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-brand-dark mb-1.5">2. External Retailer Transactions</h2>
              <p>
                All purchases, payments, shipping, delivery timelines, returns, and refunds are handled
                and guaranteed directly by the destination retailer (Amazon India, Flipkart, Myntra,
                AJIO, etc.) in accordance with their official consumer policies.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-brand-dark mb-1.5">3. Price &amp; Stock Availability</h2>
              <p>
                While we continuously verify and update pricing, live prices and stock availability
                fluctuate on retailer websites. Always verify the final checkout price on the official
                store page before completing payment.
              </p>
            </section>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
