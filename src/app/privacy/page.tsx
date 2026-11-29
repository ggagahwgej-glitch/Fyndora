import React from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const metadata = {
  title: 'Privacy Policy | Fyndora',
  description: 'Fyndora’s privacy policy regarding data collection, cookies, and affiliate links.',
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
              <span>Data Protection</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-xs text-gray-400">Effective Date: November 29, 2026</p>

            <section>
              <h2 className="text-base font-bold text-brand-dark mb-1.5">1. Information We Do NOT Collect</h2>
              <p>
                Fyndora does not require user registration, accounts, or passwords. We do not store or
                process your credit card, debit card, UPI, or banking information. All payment processing
                takes place securely on third-party retailer websites.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-brand-dark mb-1.5">2. Local Storage</h2>
              <p>
                Your bookmarked wishlist items and custom Google Sheet configuration preferences are
                saved locally on your device&apos;s browser using HTML5 LocalStorage. This data stays on your
                device.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-brand-dark mb-1.5">3. Third-Party Retailer Cookies</h2>
              <p>
                When you click an outbound affiliate link to Amazon India, Flipkart, Myntra, or AJIO, the
                destination retailer may place standard tracking cookies to attribute referral
                commissions.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-brand-dark mb-1.5">4. Contact Us</h2>
              <p>
                If you have questions regarding this Privacy Policy, please email us at hello@fyndora.in.
              </p>
            </section>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
