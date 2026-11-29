'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ShieldCheck,
  Send,
  Heart,
  ExternalLink,
  Check,
  FileSpreadsheet,
} from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="w-full bg-[#121214] text-white pt-12 sm:pt-16 pb-12 border-t border-brand-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 pb-12 border-b border-gray-800">
          {/* Col 1 & 2: Brand Story & Newsletter */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-flex items-center gap-2.5 mb-4 group">
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-lavender-500 via-coral-500 to-skyAccent-500 flex items-center justify-center text-white shadow-soft-md">
                  <Sparkles className="w-5 h-5 fill-current" />
                </div>
                <span className="text-2xl font-black text-white tracking-tight">
                  {siteConfig.name}
                </span>
              </Link>

              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm">
                India&apos;s modern shopping discovery platform. We scour Amazon India, Flipkart, Myntra,
                and top retailers daily to handpick products genuinely worth your hard-earned money.
              </p>
            </div>

            {/* Newsletter / Deal Alerts Box */}
            <div className="mt-6">
              <span className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                Join 15,000+ Curated Finds Subscribers
              </span>
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  required
                  className="flex-1 px-3.5 py-2.5 rounded-2xl bg-gray-900 border border-gray-800 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-lavender-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-2xl bg-lavender-600 hover:bg-lavender-700 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Join</span>
                </button>
              </form>
              {subscribed && (
                <p className="mt-2 text-xs text-mint-400 flex items-center gap-1 font-medium">
                  <Check className="w-3.5 h-3.5" />
                  <span>You are subscribed to weekly curated drops!</span>
                </p>
              )}
            </div>
          </div>

          {/* Col 3: Popular Categories */}
          <div>
            <h4 className="text-xs font-bold text-gray-200 uppercase tracking-wider mb-4">
              Categories
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <Link href="/#catalog" className="hover:text-white transition-colors">
                  Men&apos;s Fashion
                </Link>
              </li>
              <li>
                <Link href="/#catalog" className="hover:text-white transition-colors">
                  Women&apos;s Fashion
                </Link>
              </li>
              <li>
                <Link href="/#catalog" className="hover:text-white transition-colors">
                  Smart Electronics &amp; Audio
                </Link>
              </li>
              <li>
                <Link href="/#catalog" className="hover:text-white transition-colors">
                  Home &amp; Aesthetic Living
                </Link>
              </li>
              <li>
                <Link href="/#catalog" className="hover:text-white transition-colors">
                  Beauty &amp; Grooming
                </Link>
              </li>
              <li>
                <Link href="/#catalog" className="hover:text-white transition-colors">
                  Comfort Footwear
                </Link>
              </li>
              <li>
                <Link href="/#catalog" className="hover:text-white transition-colors">
                  Everyday Accessories
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Curated Edits & Admin */}
          <div>
            <h4 className="text-xs font-bold text-gray-200 uppercase tracking-wider mb-4">
              Curated Edits
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <Link href="/#collections" className="hover:text-white transition-colors">
                  Best Finds Under ₹499
                </Link>
              </li>
              <li>
                <Link href="/#collections" className="hover:text-white transition-colors">
                  Everyday Tech &amp; Gadgets
                </Link>
              </li>
              <li>
                <Link href="/#collections" className="hover:text-white transition-colors">
                  Minimalist Home Upgrades
                </Link>
              </li>
              <li>
                <Link href="/#collections" className="hover:text-white transition-colors">
                  Thoughtful Gift Ideas
                </Link>
              </li>
              <li className="pt-2">
                <Link
                  href="/guide"
                  className="inline-flex items-center gap-1.5 text-mint-400 hover:text-mint-300 font-semibold transition-colors"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Google Sheets Setup Guide</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Trust, Legal & Social */}
          <div>
            <h4 className="text-xs font-bold text-gray-200 uppercase tracking-wider mb-4">
              Trust &amp; Legal
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <Link href="/affiliate-disclosure" className="hover:text-white transition-colors">
                  Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Fyndora
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Support
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>

            {/* Social Channels */}
            <div className="mt-5">
              <span className="block text-[11px] font-semibold text-gray-400 mb-2 uppercase tracking-wider">
                Follow Deals Channels
              </span>
              <div className="flex items-center gap-2 flex-wrap text-xs text-gray-300">
                <a
                  href={siteConfig.social.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-xl bg-gray-900 hover:bg-gray-800 text-skyAccent-400 font-medium transition-colors"
                >
                  Telegram
                </a>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-xl bg-gray-900 hover:bg-gray-800 text-coral-400 font-medium transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={siteConfig.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-xl bg-gray-900 hover:bg-gray-800 text-mint-400 font-medium transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Affiliate Disclosure Notice Box */}
        <div className="mt-8 p-4 rounded-2xl bg-gray-900/80 border border-gray-800/80 text-xs text-gray-400 leading-relaxed flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-mint-400 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-gray-200 block mb-0.5">
                Affiliate &amp; Price Transparency:
              </span>
              <p>
                {siteConfig.disclaimers.affiliateNote} {siteConfig.disclaimers.banner} All trademarks,
                logos, and brand names belong to their respective retailer owners (Amazon India,
                Flipkart, Myntra, AJIO, etc.).
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Location */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-2">
          <p>© {new Date().getFullYear()} Fyndora. All rights reserved. Pan-India Curations.</p>
          <p className="flex items-center gap-1">
            <span>Handpicked with</span>
            <Heart className="w-3.5 h-3.5 text-coral-500 fill-current" />
            <span>for Indian Shoppers</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
