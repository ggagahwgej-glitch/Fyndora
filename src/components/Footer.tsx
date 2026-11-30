'use client';

import React from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import { Logo } from '@/components/Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#121214] text-white pt-12 sm:pt-16 pb-12 border-t border-brand-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 pb-12 border-b border-gray-800">
          {/* Col 1: Brand Story & Socials */}
          <div className="flex flex-col justify-between space-y-5">
            <div>
              <div className="mb-4">
                <Logo variant="white" size="lg" />
              </div>

              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm">
                India&apos;s trusted consumer curation platform. We evaluate customer reviews, build
                materials, and honest value-for-money across top Indian shopping platforms to showcase only
                genuinely worthwhile products.
              </p>
            </div>

            {/* Social Channels */}
            <div>
              <span className="block text-[11px] font-semibold text-gray-400 mb-2 uppercase tracking-wider">
                Follow Verified Updates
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

          {/* Col 2: Popular Categories */}
          <div>
            <h4 className="text-xs font-bold text-gray-200 uppercase tracking-wider mb-4">
              Categories
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <Link href="/#catalog" className="hover:text-white transition-colors">
                  Wellness &amp; Recovery
                </Link>
              </li>
              <li>
                <Link href="/#catalog" className="hover:text-white transition-colors">
                  Smart Electronics &amp; Audio
                </Link>
              </li>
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
                  Everyday Accessories
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Curated Collections */}
          <div>
            <h4 className="text-xs font-bold text-gray-200 uppercase tracking-wider mb-4">
              Curated Collections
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
                  Daily Lifestyle Essentials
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

          {/* Col 4: Trust & Brand */}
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
          </div>
        </div>

        {/* Bottom Copyright & Discreet Compliance Note */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-gray-500 gap-3 text-center md:text-left leading-relaxed">
          <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2.5">
            <p>© {new Date().getFullYear()} FYNDORA. Quality • Reviews • Value.</p>
            <span className="hidden sm:inline text-gray-700">•</span>
            <p className="text-gray-500">
              FYNDORA independently curates products; outbound retailer links may earn a commission at no extra cost to you.
            </p>
          </div>
          <p className="flex items-center gap-1 text-gray-500 flex-shrink-0">
            <span>Researched with</span>
            <Heart className="w-3.5 h-3.5 text-coral-500 fill-current" />
            <span>for Indian Shoppers</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
