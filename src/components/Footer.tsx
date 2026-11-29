'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ShieldCheck,
  Send,
  Heart,
  Check,
  Award,
  Star,
} from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import { Logo } from '@/components/Logo';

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
              <div className="mb-4">
                <Logo variant="white" size="lg" />
              </div>

              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm">
                India&apos;s trusted consumer curation platform. We evaluate customer reviews, build
                materials, and honest value-for-money across top Indian retailers to showcase only the
                very best products.
              </p>
            </div>

            {/* Newsletter / Quality Drops Box */}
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
                  <span>You are subscribed to weekly verified quality drops!</span>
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

          {/* Col 4: Curated Edits */}
          <div>
            <h4 className="text-xs font-bold text-gray-200 uppercase tracking-wider mb-4">
              Curated Edits
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <Link href="/#collections" className="hover:text-white transition-colors">
                  Top Value Under ₹499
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
              <li>
                <Link href="/#collections" className="hover:text-white transition-colors">
                  Trending Fashion Picks
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Trust, Legal & Social */}
          <div>
            <h4 className="text-xs font-bold text-gray-200 uppercase tracking-wider mb-4">
              Trust &amp; Brand
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About FYNDORA Standards
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Editorial Team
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
                Follow Updates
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

        {/* Quality & Value Notice Box */}
        <div className="mt-8 p-4 rounded-2xl bg-gray-900/80 border border-gray-800/80 text-xs text-gray-400 leading-relaxed flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <Award className="w-4 h-4 text-mint-400 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-gray-200 block mb-0.5">
                Quality &amp; Price Transparency:
              </span>
              <p>
                {siteConfig.disclaimers.qualityNote} {siteConfig.disclaimers.banner} All trademarks,
                brand names, and retailer logos (Amazon India, Flipkart, Myntra, AJIO, etc.) belong to
                their respective corporate owners.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Location */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-2">
          <p>© {new Date().getFullYear()} FYNDORA. Quality • Reviews • Value. Pan-India Curations.</p>
          <p className="flex items-center gap-1">
            <span>Researched with</span>
            <Heart className="w-3.5 h-3.5 text-coral-500 fill-current" />
            <span>for Indian Shoppers</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
