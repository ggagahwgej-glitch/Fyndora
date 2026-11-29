export const siteConfig = {
  name: 'Fyndora',
  tagline: 'Discover Products Worth Your Money',
  shortDescription:
    'Explore handpicked fashion, gadgets, home essentials and everyday finds curated from Amazon India, Flipkart, Myntra, AJIO and top shopping platforms.',
  url: 'https://fyndora.vercel.app',
  ogImage: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
  
  // Google Sheets Published CSV Endpoint Configuration
  // This can be overridden via NEXT_PUBLIC_GOOGLE_SHEET_CSV_URL environment variable
  googleSheetsCsvUrl:
    process.env.NEXT_PUBLIC_GOOGLE_SHEET_CSV_URL ||
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vT5K7f9f2V6sL_8p8L_8p8L_example_publish_url/pub?output=csv',
  
  // Example working template sheet ID for user cloning
  googleSheetsTemplateUrl:
    'https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit?usp=sharing',

  // Contact Information
  contact: {
    email: 'hello@fyndora.in',
    supportEmail: 'curations@fyndora.in',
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
      id: 'mens-fashion',
      name: "Men's Fashion",
      slug: 'mens-fashion',
      iconName: 'Shirt',
      color: '#0EA5E9',
      accentBg: '#F0F9FF',
      accentBorder: '#BAE6FD',
      description: 'Handpicked shirts, t-shirts, jackets, and smart casuals.',
    },
    {
      id: 'womens-fashion',
      name: "Women's Fashion",
      slug: 'womens-fashion',
      iconName: 'Sparkles',
      color: '#F43F5E',
      accentBg: '#FFF1F2',
      accentBorder: '#FECDD3',
      description: 'Ethnic wear, trendy dresses, kurtis, and everyday chic.',
    },
    {
      id: 'electronics',
      name: 'Electronics',
      slug: 'electronics',
      iconName: 'Smartphone',
      color: '#8B5CF6',
      accentBg: '#F5F3FF',
      accentBorder: '#DDD6FE',
      description: 'True wireless earbuds, smartwatches, power banks & gadgets.',
    },
    {
      id: 'home-living',
      name: 'Home & Living',
      slug: 'home-living',
      iconName: 'Home',
      color: '#10B981',
      accentBg: '#ECFDF5',
      accentBorder: '#A7F3D0',
      description: 'Aesthetic decor, organizers, smart lamps and kitchen tools.',
    },
    {
      id: 'beauty',
      name: 'Beauty',
      slug: 'beauty',
      iconName: 'HeartHandshake',
      color: '#EC4899',
      accentBg: '#FDF2F8',
      accentBorder: '#FBCFE8',
      description: 'Skincare, haircare, fragrances, and daily grooming essentials.',
    },
    {
      id: 'footwear',
      name: 'Footwear',
      slug: 'footwear',
      iconName: 'Footprints',
      color: '#F59E0B',
      accentBg: '#FFFBEB',
      accentBorder: '#FEF3C7',
      description: 'Sneakers, running shoes, sliders, and formal footwear.',
    },
    {
      id: 'accessories',
      name: 'Accessories',
      slug: 'accessories',
      iconName: 'Watch',
      color: '#6366F1',
      accentBg: '#EEF2FF',
      accentBorder: '#C7D2FE',
      description: 'Minimalist watches, leather wallets, sunglasses, and bags.',
    },
    {
      id: 'lifestyle',
      name: 'Lifestyle',
      slug: 'lifestyle',
      iconName: 'Compass',
      color: '#14B8A6',
      accentBg: '#F0FDFA',
      accentBorder: '#99F6E4',
      description: 'Travel gear, water bottles, desk mats, and everyday stationery.',
    },
  ],

  // Curated Discovery Collections
  collections: [
    {
      id: 'under-499',
      title: 'Best Finds Under ₹499',
      slug: 'under-499',
      description: 'Unbeatable value picks tested for high quality and utility.',
      badge: 'Value Picks',
      gradient: 'from-mint-50 to-emerald-100',
    },
    {
      id: 'everyday-essentials',
      title: 'Everyday Essentials',
      slug: 'everyday-essentials',
      description: 'Reliable daily upgrades that make everyday routines smoother.',
      badge: 'Daily Utility',
      gradient: 'from-skyAccent-50 to-blue-100',
    },
    {
      id: 'smart-gadgets',
      title: 'Smart Gadgets & Tech',
      slug: 'smart-gadgets',
      description: 'Innovative audio, desk setups, and portable gear.',
      badge: 'Tech & Audio',
      gradient: 'from-lavender-50 to-purple-100',
    },
    {
      id: 'fashion-picks',
      title: 'Trending Fashion Picks',
      slug: 'fashion-picks',
      description: 'Contemporary styles, comfortable fabrics & elevated casuals.',
      badge: 'Style Spotlight',
      gradient: 'from-coral-50 to-rose-100',
    },
    {
      id: 'home-upgrade',
      title: 'Home Upgrade Ideas',
      slug: 'home-upgrade',
      description: 'Minimalist home additions and smart ambient lighting.',
      badge: 'Aesthetic Living',
      gradient: 'from-amberAccent-50 to-amber-100',
    },
    {
      id: 'gift-ideas',
      title: 'Thoughtful Gift Ideas',
      slug: 'gift-ideas',
      description: 'Memorable, well-packaged gifts for friends, family & partners.',
      badge: 'Gifting Ready',
      gradient: 'from-fuchsia-50 to-pink-100',
    },
  ],

  // Disclaimer notices
  disclaimers: {
    banner:
      'Prices and availability may change. Please check the retailer website for the latest information.',
    affiliateNote:
      'Some links on this website are affiliate links. We may earn a commission when you purchase through these links, at no additional cost to you.',
  },
};
