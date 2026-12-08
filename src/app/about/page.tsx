import React from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, Award, Star, SearchCheck, CheckCircle2, ExternalLink } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { siteConfig } from '@/config/siteConfig';

export const metadata = {
  title: 'About Machiavelli | Quality • Reviews • Value Standards',
  description:
    'Learn how Machiavelli curates and selects carefully reviewed fashion, electronics, home decor, and lifestyle products across India’s leading shopping platforms.',
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
  openGraph: {
    title: 'About Machiavelli | Quality • Reviews • Value Standards',
    description:
      'Learn how Machiavelli curates and selects carefully reviewed products across India’s shopping platforms.',
    url: `${siteConfig.url}/about`,
    siteName: siteConfig.name,
  },
};

export default function AboutPage() {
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
            <span className="text-brand-dark font-semibold">About Machiavelli</span>
          </nav>

          <article className="p-6 sm:p-10 rounded-4xl bg-white border border-brand-border/80 shadow-soft-sm">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-lavender-100 text-lavender-700 mb-3">
              <Award className="w-4 h-4" />
              <span>Independent Product Discovery</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
              Curated Finds Worth Your Time &amp; Money.
            </h1>

            <p className="mt-4 text-base text-brand-charcoal leading-relaxed font-medium">
              E-commerce platforms in India offer millions of choices, making it challenging to filter through noise and find dependable, high-utility items. <strong>Machiavelli</strong> was created to make online product discovery simple, clean, and helpful.
            </p>

            <div className="mt-8 space-y-6 text-sm text-brand-charcoal leading-relaxed">
              <section>
                <h2 className="text-lg font-bold text-brand-dark mb-2">Our Focus: Quality • Reviews • Value</h2>
                <p>
                  We handpick and organize products across India&apos;s verified brand stores and online shopping platforms. We feature carefully selected items that offer solid utility, honest value, and positive buyer reviews.
                </p>
              </section>

              <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8">
                <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border text-center">
                  <div className="w-10 h-10 rounded-xl bg-lavender-100 text-lavender-600 flex items-center justify-center mx-auto mb-2">
                    <SearchCheck className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-brand-dark text-sm">Customer Review Insights</h3>
                  <p className="text-xs text-brand-subtext mt-1">
                    We look at real buyer ratings and feedback to highlight proven picks.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border text-center">
                  <div className="w-10 h-10 rounded-xl bg-mint-100 text-mint-600 flex items-center justify-center mx-auto mb-2">
                    <Award className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-brand-dark text-sm">Build &amp; Utility Focus</h3>
                  <p className="text-xs text-brand-subtext mt-1">
                    Prioritizing comfortable fabrics, practical tech, and durable home goods.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border text-center">
                  <div className="w-10 h-10 rounded-xl bg-coral-100 text-coral-600 flex items-center justify-center mx-auto mb-2">
                    <ExternalLink className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-brand-dark text-sm">Direct Official Stores</h3>
                  <p className="text-xs text-brand-subtext mt-1">
                    Direct redirection to official stores where transactions and delivery are handled.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-lg font-bold text-brand-dark mb-2">How We Choose Products</h2>
                <div className="space-y-3 mt-3">
                  <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-brand-bg border border-brand-border/60">
                    <CheckCircle2 className="w-4 h-4 text-mint-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-brand-dark block text-xs">1. Positive Customer Feedback:</strong>
                      <span className="text-xs text-brand-subtext">We check that the item has positive feedback from real buyers who have used it.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-brand-bg border border-brand-border/60">
                    <CheckCircle2 className="w-4 h-4 text-mint-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-brand-dark block text-xs">2. Honest Value for Money:</strong>
                      <span className="text-xs text-brand-subtext">We prioritize products that deliver practical utility for their listed price point.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-brand-bg border border-brand-border/60">
                    <CheckCircle2 className="w-4 h-4 text-mint-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-brand-dark block text-xs">3. Practical Daily Utility:</strong>
                      <span className="text-xs text-brand-subtext">We highlight items that solve real daily needs or elevate personal comfort.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-brand-bg border border-brand-border/60">
                    <CheckCircle2 className="w-4 h-4 text-mint-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-brand-dark block text-xs">4. Direct Official Store Links:</strong>
                      <span className="text-xs text-brand-subtext">You buy directly on the official merchant site at standard retailer pricing.</span>
                    </div>
                  </div>
                </div>
              </section>

              <section className="p-4 sm:p-5 rounded-3xl bg-lavender-50/60 border border-lavender-100">
                <h3 className="font-bold text-brand-dark text-sm mb-1.5 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-lavender-600" />
                  <span>Affiliate Disclosure &amp; Store Fulfilment</span>
                </h3>
                <p className="text-xs text-brand-charcoal leading-relaxed">
                  Machiavelli is an independent curation platform that features selected products from verified brand stores and marketplaces. Our outbound links are affiliate links, meaning we may earn an affiliate commission when you complete a purchase, at no additional cost to you. All product transactions, live pricing, payment methods, shipping, delivery timelines, pincode serviceability, and returns/replacements are governed directly by the destination official merchant or brand store according to their policies.
                </p>
              </section>

              <section className="pt-4 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-2">
                <p>Machiavelli • Independent Product Curation</p>
                <a href="mailto:machiavelli.in@gmail.com" className="hover:underline text-lavender-600">
                  machiavelli.in@gmail.com
                </a>
              </section>
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
