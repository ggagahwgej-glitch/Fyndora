import React from 'react';
import Link from 'next/link';
import { Sparkles, Heart, ShieldCheck, ShoppingBag, Eye, Award, Star, SearchCheck, CheckCircle2 } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { siteConfig } from '@/config/siteConfig';

export const metadata = {
  title: 'About FYNDORA | Quality • Reviews • Value Standards',
  description:
    'Learn how FYNDORA researches, evaluates, and selects only the highest-rated fashion, electronics, home decor, and lifestyle products across India’s leading shopping platforms.',
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
  openGraph: {
    title: 'About FYNDORA | Quality • Reviews • Value Standards',
    description:
      'Learn how FYNDORA researches, evaluates, and selects only the highest-rated products across India’s shopping platforms.',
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
            <span className="text-brand-dark font-semibold">About FYNDORA Standards</span>
          </nav>

          <article className="p-6 sm:p-10 rounded-4xl bg-white border border-brand-border/80 shadow-soft-sm">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-lavender-100 text-lavender-700 mb-3">
              <Award className="w-4 h-4" />
              <span>Independent Consumer Research</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
              Only What&apos;s Truly Worth Your Money.
            </h1>

            <p className="mt-4 text-base text-brand-charcoal leading-relaxed font-medium">
              E-commerce platforms in India are packed with millions of cloned items, sponsored noise,
              and manipulated star ratings. Finding authentic build quality and durable products has
              never been harder. <strong>FYNDORA</strong> was founded to solve this problem.
            </p>

            <div className="mt-8 space-y-6 text-sm text-brand-charcoal leading-relaxed">
              <section>
                <h2 className="text-lg font-bold text-brand-dark mb-2">Our Mission: Quality • Reviews • Value</h2>
                <p>
                  We independently research, test, and filter thousands of products across India&apos;s top
                  e-commerce retailers (Amazon India, Flipkart, Myntra, AJIO, Nykaa, and Tata CLiQ). We
                  feature only the <strong>top 1%</strong> of products that satisfy strict benchmarks for
                  durable construction, genuine customer satisfaction, and optimal price-to-performance
                  ratio.
                </p>
              </section>

              <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8">
                <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border text-center">
                  <div className="w-10 h-10 rounded-xl bg-lavender-100 text-lavender-600 flex items-center justify-center mx-auto mb-2">
                    <SearchCheck className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-brand-dark text-sm">Verified Review Analysis</h3>
                  <p className="text-xs text-brand-subtext mt-1">
                    We eliminate fake reviews and analyze long-term customer satisfaction.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border text-center">
                  <div className="w-10 h-10 rounded-xl bg-mint-100 text-mint-600 flex items-center justify-center mx-auto mb-2">
                    <Award className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-brand-dark text-sm">Build &amp; Material Quality</h3>
                  <p className="text-xs text-brand-subtext mt-1">
                    Focus on organic cotton/linen, reliable electronics, and ergonomic design.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border text-center">
                  <div className="w-10 h-10 rounded-xl bg-coral-100 text-coral-600 flex items-center justify-center mx-auto mb-2">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-brand-dark text-sm">Official Retailer Safety</h3>
                  <p className="text-xs text-brand-subtext mt-1">
                    Direct redirection to official stores with standard buyer return protection.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-lg font-bold text-brand-dark mb-2">The FYNDORA 4-Point Filter</h2>
                <div className="space-y-3 mt-3">
                  <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-brand-bg border border-brand-border/60">
                    <CheckCircle2 className="w-4 h-4 text-mint-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-brand-dark block text-xs">1. Verified Customer Feedback &amp; Approval Threshold:</strong>
                      <span className="text-xs text-brand-subtext">Every item must have a proven track record of genuine buyer satisfaction and real-world durability.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-brand-bg border border-brand-border/60">
                    <CheckCircle2 className="w-4 h-4 text-mint-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-brand-dark block text-xs">2. Real Price-to-Performance Ratio:</strong>
                      <span className="text-xs text-brand-subtext">We ensure the product offers real utility and competitive pricing compared to alternatives.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-brand-bg border border-brand-border/60">
                    <CheckCircle2 className="w-4 h-4 text-mint-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-brand-dark block text-xs">3. Material Integrity &amp; Durability:</strong>
                      <span className="text-xs text-brand-subtext">We prioritize natural materials, certified components, and reputable brand manufacturers.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-brand-bg border border-brand-border/60">
                    <CheckCircle2 className="w-4 h-4 text-mint-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-brand-dark block text-xs">4. Zero Markups &amp; Genuine Retailer Links:</strong>
                      <span className="text-xs text-brand-subtext">You pay the exact official price on the retailer&apos;s site with standard invoice and delivery.</span>
                    </div>
                  </div>
                </div>
              </section>

              <section className="p-4 sm:p-5 rounded-3xl bg-lavender-50/60 border border-lavender-100">
                <h3 className="font-bold text-brand-dark text-sm mb-1.5 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-lavender-600" />
                  <span>Affiliate Disclosure &amp; Store Fulfilment</span>
                </h3>
                <p className="text-xs text-brand-charcoal leading-relaxed">
                  FYNDORA is an independent curation platform that features selected products from verified brand stores and marketplaces. Our outbound links are affiliate links, meaning we may earn an affiliate commission when you complete a purchase, at no additional cost to you. All product transactions, live pricing, payment methods, shipping, delivery timelines, pincode serviceability, and returns/replacements are handled directly by the destination official merchant or brand store as per their official policies.
                </p>
              </section>

              <section className="pt-4 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-2">
                <p>FYNDORA • Independent Consumer Research &amp; Curation</p>
                <a href="mailto:fyndora.in@gmail.com" className="hover:underline text-lavender-600">
                  fyndora.in@gmail.com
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
