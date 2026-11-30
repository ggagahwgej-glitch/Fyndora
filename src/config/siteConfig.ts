export const siteConfig = {
  name: 'FYNDORA',
  tagline: 'Discover Products Worth Your Money',
  badgeTagline: 'QUALITY • REVIEWS • VALUE',
  shortDescription:
    'India’s trusted consumer curation platform. We evaluate, test, and select only the highest-rated products across Amazon India, Flipkart, Myntra, and AJIO based on verified customer reviews and honest value-for-money.',
  url: 'https://fyndora.vercel.app',
  ogImage: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
  
  // Google Sheets Published CSV Endpoint Configuration (Private backend sync)
  googleSheetsCsvUrl:
    process.env.NEXT_PUBLIC_GOOGLE_SHEET_CSV_URL ||
    process.env.GOOGLE_SHEET_CSV_URL ||
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vQnWwdT1G06EtjSUL24RjfVvO4K0lDMtuIN8JIWQYeaZZbWcCwnrpZIQsxWsfRwHYxIaXbdKiVwp3Q3/pub?output=csv',

  // Contact Information
  contact: {
    email: 'hello@fyndora.in',
    supportEmail: 'editorial@fyndora.in',
    phone: '+91 98765 43210',
    address: 'Pan-India Curations, Guwahati, Assam, India',
    workingHours: 'Mon - Sat: 9:00 AM - 7:00 PM IST',
  },

  // Social Links
  social: {
    telegram: 'https://t.me/fyndora_deals',
    instagram: 'https://instagram.com/fyndora.in',
    whatsapp: 'https://whatsapp.com/channel/fyndora',
    twitter: 'https://x.com/fyndora_in',
    youtube: 'https://youtube.com/@fyndora',
    pinterest: 'https://pinterest.com/fyndora',
  },

  // Brand Palette & Accents
  theme: {
    primary: '#121214',
    background: '#FAFAF8',
    cardBg: '#FFFFFF',
    border: '#E8E8E2',
    accentLavender: '#8B5CF6',
    accentSky: '#0EA5E9',
    accentCoral: '#F43F5E',
    accentMint: '#10B981',
    accentAmber: '#F59E0B',
  },

  // Standard Categories
  defaultCategories: [
    {
      id: 'wellness-recovery',
      name: 'Wellness & Recovery',
      slug: 'wellness-recovery',
      iconName: 'Activity',
      color: '#0D9488',
      accentBg: '#F0FDFA',
      accentBorder: '#99F6E4',
      description: 'Tested deep percussion massagers, therapeutic recovery tools & body care.',
    },
    {
      id: 'electronics',
      name: 'Electronics & Tech',
      slug: 'electronics',
      iconName: 'Smartphone',
      color: '#8B5CF6',
      accentBg: '#F5F3FF',
      accentBorder: '#DDD6FE',
      description: 'Top-rated ANC audio, fast power banks, and desk tech accessories.',
    },
    {
      id: 'mens-fashion',
      name: "Men's Fashion",
      slug: 'mens-fashion',
      iconName: 'Shirt',
      color: '#0EA5E9',
      accentBg: '#F0F9FF',
      accentBorder: '#BAE6FD',
      description: 'Tested linen shirts, durable cotton tees, and premium smart casuals.',
    },
    {
      id: 'womens-fashion',
      name: "Women's Fashion",
      slug: 'womens-fashion',
      iconName: 'Sparkles',
      color: '#F43F5E',
      accentBg: '#FFF1F2',
      accentBorder: '#FECDD3',
      description: 'Handpicked breathable kurtas, elegant dresses, and daily chic.',
    },
    {
      id: 'home-living',
      name: 'Home & Living',
      slug: 'home-living',
      iconName: 'Home',
      color: '#10B981',
      accentBg: '#ECFDF5',
      accentBorder: '#A7F3D0',
      description: 'Aesthetic room decor, organizers, ceramic dinnerware, and smart lamps.',
    },
    {
      id: 'beauty',
      name: 'Beauty & Grooming',
      slug: 'beauty',
      iconName: 'HeartHandshake',
      color: '#EC4899',
      accentBg: '#FDF2F8',
      accentBorder: '#FBCFE8',
      description: 'Clean skincare, botanical serums, and high-rating grooming staples.',
    },
    {
      id: 'footwear',
      name: 'Footwear',
      slug: 'footwear',
      iconName: 'Footprints',
      color: '#F59E0B',
      accentBg: '#FFFBEB',
      accentBorder: '#FEF3C7',
      description: 'Memory foam sneakers, cloud comfort slides, and lightweight runners.',
    },
    {
      id: 'accessories',
      name: 'Accessories',
      slug: 'accessories',
      iconName: 'Watch',
      color: '#6366F1',
      accentBg: '#EEF2FF',
      accentBorder: '#C7D2FE',
      description: 'Minimalist chronograph watches, hunter leather wallets, and sunglasses.',
    },
  ],

  // Curated Discovery Collections
  collections: [
    {
      id: 'under-499',
      title: 'Top Value Under ₹499',
      slug: 'under-499',
      description: 'High-utility, durable finds tested for outstanding build and low price.',
      badge: 'Maximum Value',
      gradient: 'from-mint-50 to-emerald-100',
    },
    {
      id: 'everyday-essentials',
      title: 'Everyday Essentials',
      slug: 'everyday-essentials',
      description: 'Reliable, highly rated upgrades designed for effortless daily routines.',
      badge: '4.5★+ Rated',
      gradient: 'from-skyAccent-50 to-blue-100',
    },
    {
      id: 'smart-gadgets',
      title: 'Smart Gadgets & Tech',
      slug: 'smart-gadgets',
      description: 'Innovative audio, desk setups, and portable charging powerhouses.',
      badge: 'Editor Vetted',
      gradient: 'from-lavender-50 to-purple-100',
    },
    {
      id: 'fashion-picks',
      title: 'Trending Fashion Picks',
      slug: 'fashion-picks',
      description: 'Premium organic fabrics, contemporary cuts, and comfortable daily wear.',
      badge: 'Top Fabric & Fit',
      gradient: 'from-coral-50 to-rose-100',
    },
    {
      id: 'home-upgrade',
      title: 'Home Upgrade Ideas',
      slug: 'home-upgrade',
      description: 'Minimalist aesthetics, ambient lighting, and artisan-crafted homeware.',
      badge: 'Aesthetic Living',
      gradient: 'from-amberAccent-50 to-amber-100',
    },
    {
      id: 'gift-ideas',
      title: 'Thoughtful Gift Ideas',
      slug: 'gift-ideas',
      description: 'Memorable, well-crafted products with top-tier buyer satisfaction.',
      badge: 'Gifting Ready',
      gradient: 'from-fuchsia-50 to-pink-100',
    },
  ],

  // Quality & Transparency notices
  disclaimers: {
    banner:
      'Prices and availability may change. Please check the retailer website for the latest information.',
    qualityNote:
      'Every product on FYNDORA is independently vetted for build quality, verified customer reviews, and unmatched value for money.',
  },
};
