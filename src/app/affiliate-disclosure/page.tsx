import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Info, CheckCircle2, Store, Sparkles } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { siteConfig } from '@/config/siteConfig';

export const metadata = {
  title: 'Affiliate Disclosure & Transparency Notice | Fyndora',
  description:
    'Read Fyndora’s complete affiliate disclosure, price transparency notice, and retailer attribution policy.',
};

export default function AffiliateDisclosurePage() {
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
            <span className="text-brand-dark font-semibold">Affiliate Disclosure</span>
          </nav>

          <article className="p-6 sm:p-10 rounded-4xl bg-white border border-brand-border/80 shadow-soft-sm">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-lavender-100 text-lavender-700 mb-3">
              <ShieldCheck className="w-4 h-4" />
              <span>Full Consumer Transparency</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
              Affiliate Disclosure &amp; Transparency Policy
            </h1>
            <p className="mt-2 text-xs text-gray-400">Last updated: November 29, 2026</p>

            <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-lavender-50/80 border border-lavender-200 text-sm text-brand-dark leading-relaxed font-medium">
              &quot;Some links on this website are affiliate links. We may earn a commission when you
              purchase through these links, at no additional cost to you.&quot;
            </div>

            <div className="mt-8 space-y-6 text-sm text-brand-charcoal leading-relaxed">
              <section>
                <h2 className="text-lg font-bold text-brand-dark mb-2">
                  1. What is Fyndora?
                </h2>
                <p>
                  Fyndora (<strong>fyndora.in</strong>) is a curated shopping discovery and affiliate
                  recommendation platform. We do not sell any physical products directly, we do not
                  collect payments, and we do not maintain a warehouse or delivery fleet.
                </p>
                <p className="mt-2">
                  When you click a <strong>&quot;BUY NOW&quot;</strong> button on our platform, you are
                  redirected directly to the official retailer website (such as Amazon India, Flipkart,
                  Myntra, AJIO, Nykaa, Tata CLiQ, boAt, etc.) to complete your purchase safely.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-bold text-brand-dark mb-2">
                  2. How Affiliate Links Work
                </h2>
                <p>
                  We participate in approved associate and affiliate partner programs. When you click
                  our referral links and make a qualifying purchase on the retailer&apos;s website, the
                  retailer pays us a small referral commission.
                </p>
                <div className="mt-3 p-4 rounded-2xl bg-brand-bg border border-brand-border space-y-2 text-xs">
                  <div className="flex items-center gap-2 font-semibold text-brand-dark">
                    <CheckCircle2 className="w-4 h-4 text-mint-600 flex-shrink-0" />
                    <span>You pay the EXACT same standard price as you normally would.</span>
                  </div>
                  <div className="flex items-center gap-2 font-semibold text-brand-dark">
                    <CheckCircle2 className="w-4 h-4 text-mint-600 flex-shrink-0" />
                    <span>There are zero hidden charges or extra middleman markups.</span>
                  </div>
                  <div className="flex items-center gap-2 font-semibold text-brand-dark">
                    <CheckCircle2 className="w-4 h-4 text-mint-600 flex-shrink-0" />
                    <span>You receive standard retailer warranties, return policies, and invoices.</span>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-lg font-bold text-brand-dark mb-2">
                  3. Pricing &amp; Stock Availability Notice
                </h2>
                <div className="p-4 rounded-2xl bg-amberAccent-50 border border-amberAccent-100 text-amber-900 text-xs sm:text-sm flex items-start gap-2.5">
                  <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p>
                    {siteConfig.disclaimers.banner} Product prices, discounts, delivery timelines, and
                    stock status fluctuate constantly on external retailer websites. Always verify the
                    final price on the retailer&apos;s checkout page before paying.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-lg font-bold text-brand-dark mb-2">
                  4. Retailer Trademarks &amp; Disclaimers
                </h2>
                <p>
                  Amazon, Flipkart, Myntra, AJIO, Nykaa, Tata CLiQ, boAt, and all other retailer logos,
                  brand names, and trademarks are the registered property of their respective
                  corporations. Fyndora is an independent discovery website and is not owned by or
                  officially affiliated with these retailers other than through their standard approved
                  affiliate referral networks.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-bold text-brand-dark mb-2">
                  5. Contacting Us
                </h2>
                <p>
                  If you have any questions regarding our affiliate disclosures or wish to suggest a
                  curated product, please contact us at{' '}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-lavender-600 font-semibold hover:underline"
                  >
                    {siteConfig.contact.email}
                  </a>
                  .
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
