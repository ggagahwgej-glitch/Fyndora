import React from 'react';
import Link from 'next/link';
import { Sparkles, Heart, ShieldCheck, ShoppingBag, Eye, Award } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { siteConfig } from '@/config/siteConfig';

export const metadata = {
  title: 'About Fyndora | Pan-India Shopping Discovery Platform',
  description:
    'Learn how Fyndora curates the best fashion, gadgets, home decor, and lifestyle finds from India’s top e-commerce retailers.',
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
            <span className="text-brand-dark font-semibold">About Us</span>
          </nav>

          <article className="p-6 sm:p-10 rounded-4xl bg-white border border-brand-border/80 shadow-soft-sm">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-lavender-100 text-lavender-700 mb-3">
              <Sparkles className="w-4 h-4" />
              <span>Our Story &amp; Philosophy</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
              Curated Finds, Handpicked for Indian Shoppers
            </h1>

            <p className="mt-4 text-base text-brand-charcoal leading-relaxed font-medium">
              Shopping on Indian e-commerce sites has become overwhelming. Millions of cloned items,
              fake reviews, and confusing discounts make it difficult to find quality products.
              That&apos;s why we built <strong>Fyndora</strong>.
            </p>

            <div className="mt-8 space-y-6 text-sm text-brand-charcoal leading-relaxed">
              <section>
                <h2 className="text-lg font-bold text-brand-dark mb-2">Our Mission</h2>
                <p>
                  To cut through online noise and present a hand-selected catalog of fashion, tech,
                  home aesthetics, and everyday essentials that offer real quality and genuine value
                  for money.
                </p>
              </section>

              <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8">
                <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border text-center">
                  <div className="w-10 h-10 rounded-xl bg-lavender-100 text-lavender-600 flex items-center justify-center mx-auto mb-2">
                    <Eye className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-brand-dark text-sm">Human Curation</h3>
                  <p className="text-xs text-brand-subtext mt-1">
                    No automated junk. Every item is reviewed by curators.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border text-center">
                  <div className="w-10 h-10 rounded-xl bg-mint-100 text-mint-600 flex items-center justify-center mx-auto mb-2">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-brand-dark text-sm">Verified Links</h3>
                  <p className="text-xs text-brand-subtext mt-1">
                    Direct redirection to official Amazon, Flipkart &amp; Myntra stores.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border text-center">
                  <div className="w-10 h-10 rounded-xl bg-coral-100 text-coral-600 flex items-center justify-center mx-auto mb-2">
                    <Award className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-brand-dark text-sm">Real Value</h3>
                  <p className="text-xs text-brand-subtext mt-1">
                    Curations categorized by realistic budgets like Under ₹499.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-lg font-bold text-brand-dark mb-2">Our Editorial Standards</h2>
                <p>
                  We never promote low-quality knockoffs or fabricate discounts. Our curators
                  prioritize natural fabrics (cotton, linen), ergonomic design, reliable warranties,
                  and verified positive buyer feedback.
                </p>
              </section>

              <section className="pt-4 border-t border-brand-border">
                <p className="text-xs text-gray-500">
                  Fyndora is based out of Guwahati, Assam, and curates products for shoppers across all
                  Indian states and union territories.
                </p>
              </section>
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
