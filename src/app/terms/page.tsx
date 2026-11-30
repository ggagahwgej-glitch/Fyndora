import React from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

import { siteConfig } from '@/config/siteConfig';

export const metadata = {
  title: 'Terms and Conditions | FYNDORA',
  description: 'FYNDORA’s terms and conditions of use, affiliate disclosure, and consumer agreements.',
  alternates: {
    canonical: `${siteConfig.url}/terms`,
  },
  openGraph: {
    title: 'Terms and Conditions | FYNDORA',
    description: 'FYNDORA’s terms and conditions of use, affiliate disclosure, and consumer agreements.',
    url: `${siteConfig.url}/terms`,
    siteName: siteConfig.name,
  },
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
              <span>User Agreement &amp; Affiliate Disclosure</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
              Terms &amp; Conditions
            </h1>
            <p className="text-xs text-gray-400">Effective Date: November 29, 2026</p>

            <section>
              <h2 className="text-base font-bold text-brand-dark mb-1.5">1. Nature of the Service</h2>
              <p>
                FYNDORA operates strictly as an independent consumer product discovery, evaluation, and
                curation platform. FYNDORA is not a seller, manufacturer, warehouse facility, or direct shipping
                agent. We do not sell items directly to consumers.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-brand-dark mb-1.5">2. Affiliate Relationships &amp; Commission Disclosure</h2>
              <p>
                FYNDORA contains affiliate links. When you click on an outbound product link to visit an official
                store, brand website, or e-commerce marketplace (such as Amazon India, Flipkart, Myntra, AJIO, or
                brand direct stores) and make a purchase, FYNDORA may receive an affiliate referral commission from
                the retailer. This occurs at zero additional cost to you. The price you pay is solely determined by
                the seller.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-brand-dark mb-1.5">3. External Store Transactions &amp; Fulfilment</h2>
              <p>
                All sales contracts, payments, credit card processing, billing, invoicing, shipping rates, delivery
                schedules, pincode serviceability, cash-on-delivery (COD) availability, customer service, manufacturer
                warranties, and return/refund procedures are handled exclusively by the destination external merchant.
                FYNDORA assumes no liability for external merchant transactions or delivery logistics.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-brand-dark mb-1.5">4. Price, Discounts &amp; Stock Availability</h2>
              <p>
                While our curators continuously verify catalog data, live product prices, coupons, discounts, and stock
                levels change dynamically on retailer systems. The final price, shipping charges, and product details
                displayed at the retailer&apos;s checkout page always prevail.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-brand-dark mb-1.5">5. Contact &amp; Questions</h2>
              <p>
                For questions regarding these Terms or our curation policies, please contact us at{' '}
                <a href="mailto:fyndora.in@gmail.com" className="font-semibold text-lavender-700 hover:underline">
                  fyndora.in@gmail.com
                </a>.
              </p>
            </section>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
