export const siteConfig = {
  name: 'Machiavelli',
  tagline: 'Discover Products Worth Your Money',
  badgeTagline: 'QUALITY • REVIEWS • VALUE',
  shortDescription:
    'Machiavelli is an independent product discovery platform. We handpick and curate carefully selected fashion, gadgets, home decor, and wellness finds across verified official brand stores and online shopping platforms.',
  url: 'https://machiavelli-in.vercel.app',
  ogImage: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
  
  // Google Sheets Published CSV Endpoint Configuration (Private backend sync)
  googleSheetsCsvUrl:
    process.env.NEXT_PUBLIC_GOOGLE_SHEET_CSV_URL ||
    process.env.GOOGLE_SHEET_CSV_URL ||
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vQnWwdT1G06EtjSUL24RjfVvO4K0lDMtuIN8JIWQYeaZZbWcCwnrpZIQsxWsfRwHYxIaXbdKiVwp3Q3/pub?output=csv',

  // Contact Information
  contact: {
    email: 'machiavelli.in@gmail.com',
    supportEmail: 'machiavelli.in@gmail.com',
    platformType: '100% Online Consumer Discovery Platform',
    workingHours: 'Mon - Sat: 9:00 AM - 7:00 PM IST',
  },

  // Social & Official Links
  social: {
    instagram: 'https://www.instagram.com/vantera_911/',
    website: 'https://ventera-nu.vercel.app/',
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

  // Standard Categories (All 8 intact)
  defaultCategories: [
    {
      id: 'wellness-recovery',
      name: 'Wellness & Recovery',
      slug: 'wellness-recovery',
      iconName: 'Activity',
      color: '#0D9488',
      accentBg: '#F0FDFA',
      accentBorder: '#99F6E4',
      description: 'Compact massage guns, recovery tools, and personal body care essentials.',
    },
    {
      id: 'electronics',
      name: 'Electronics & Tech',
      slug: 'electronics',
      iconName: 'Headphones',
      color: '#8B5CF6',
      accentBg: '#F5F3FF',
      accentBorder: '#DDD6FE',
      description: 'Top-rated audio, smart ambient lights, and home appliances.',
    },
    {
      id: 'mens-fashion',
      name: "Men's Fashion",
      slug: 'mens-fashion',
      iconName: 'Shirt',
      color: '#0EA5E9',
      accentBg: '#F0F9FF',
      accentBorder: '#BAE6FD',
      description: 'Breathable linen shirts, versatile cotton tees, and smart casuals.',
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
      description: 'Aesthetic room decor, organizers, ceramic dinnerware, and ambient lamps.',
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
      id: 'wellness-recovery',
      title: 'Wellness & Body Recovery',
      slug: 'wellness-recovery',
      description: 'Compact massage guns, recovery tools, and personal body care essentials.',
      badge: 'Popular Pick',
      gradient: 'from-mint-50 to-emerald-100',
    },
    {
      id: 'everyday-essentials',
      title: 'Everyday Essentials',
      slug: 'everyday-essentials',
      description: 'Practical, highly rated upgrades designed for effortless daily routines.',
      badge: 'Curator Pick',
      gradient: 'from-skyAccent-50 to-blue-100',
    },
    {
      id: 'smart-gadgets',
      title: 'Smart Gadgets & Tech',
      slug: 'smart-gadgets',
      description: 'Useful audio gear, desk setups, and portable charging accessories.',
      badge: 'Tech Pick',
      gradient: 'from-lavender-50 to-purple-100',
    },
    {
      id: 'fashion-picks',
      title: 'Trending Fashion Picks',
      slug: 'fashion-picks',
      description: 'Comfortable fabrics, contemporary cuts, and versatile daily wear.',
      badge: 'Style Pick',
      gradient: 'from-coral-50 to-rose-100',
    },
    {
      id: 'home-upgrade',
      title: 'Home Upgrade Ideas',
      slug: 'home-upgrade',
      description: 'Minimalist aesthetics, ambient lighting, and artisan-crafted homeware.',
      badge: 'Home Pick',
      gradient: 'from-amberAccent-50 to-amber-100',
    },
    {
      id: 'gift-ideas',
      title: 'Thoughtful Gift Ideas',
      slug: 'gift-ideas',
      description: 'Memorable, well-crafted products with positive buyer feedback.',
      badge: 'Gifting Ready',
      gradient: 'from-fuchsia-50 to-pink-100',
    },
  ],

  // Quality & Transparency notices
  disclaimers: {
    banner:
      'Live offers, stock, and final checkout price are updated directly on the official store page.',
    qualityNote:
      'Products on Machiavelli are curated for utility, positive customer ratings, and honest value for money.',
  },
};
