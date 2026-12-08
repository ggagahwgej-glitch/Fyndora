import React from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

import { siteConfig } from '@/config/siteConfig';

export const metadata = {
  title: 'Privacy Policy | Machiavelli',
  description: 'Machiavelli’s privacy policy regarding data protection, affiliate links disclosure, and consumer safety.',
  alternates: {
    canonical: `${siteConfig.url}/privacy`,
  },
  openGraph: {
    title: 'Privacy Policy | Machiavelli',
    description: 'Machiavelli’s privacy policy regarding data protection, affiliate links disclosure, and consumer safety.',
    url: `${siteConfig.url}/privacy`,
    siteName: siteConfig.name,
  },
};

export default function PrivacyPage() {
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
            <span className="text-brand-dark font-semibold">Privacy Policy</span>
          </nav>

          <article className="p-6 sm:p-10 rounded-4xl bg-white border border-brand-border/80 shadow-soft-sm text-sm text-brand-charcoal space-y-6 leading-relaxed">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-mint-100 text-mint-700 mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Consumer Data Protection &amp; Transparency</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-xs text-gray-400">Effective Date: November 29, 2026</p>

            <section>
              <h2 className="text-base font-bold text-brand-dark mb-1.5">1. Information We Do NOT Collect</h2>
              <p>
                Machiavelli operates as a 100% online product curation and discovery platform. We do not require
                user account registration, logins, or passwords. We never store, process, or have access
                to your credit cards, debit cards, UPI IDs, net banking details, or financial data. All
                payments and checkout operations take place securely on the destination official brand store
                or authorized marketplace.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-brand-dark mb-1.5">2. Affiliate Links &amp; Commission Disclosure</h2>
              <p>
                Machiavelli participates in affiliate partner programs. The outbound product links available on our
                platform are affiliate links. When you click on these links and purchase a product on the destination
                merchant or official store, Machiavelli may earn an affiliate commission at absolutely no additional cost
                to you. You pay the standard, official price offered directly by the seller.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-brand-dark mb-1.5">3. External Store Transactions, Shipping &amp; Returns</h2>
              <p>
                When you click a &quot;View &amp; Buy&quot; button, you are redirected to the respective official brand
                store or marketplace. All order placements, payments, invoices, shipping costs, delivery timelines,
                pincode availability, customer support, and return/refund policies are executed and governed
                exclusively by the destination merchant in accordance with their independent privacy policies and terms.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-brand-dark mb-1.5">4. Local Browser Storage</h2>
              <p>
                Your saved wishlist items are stored locally on your device&apos;s web browser using HTML5
                LocalStorage. This information remains completely on your device and is not transmitted to or stored
                on our servers.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-brand-dark mb-1.5">5. Contact Us</h2>
              <p>
                If you have questions, feedback, or inquiries regarding this Privacy Policy or our curation
                practices, please contact us directly at{' '}
                <a href="mailto:machiavelli.in@gmail.com" className="font-semibold text-lavender-700 hover:underline">
                  machiavelli.in@gmail.com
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
