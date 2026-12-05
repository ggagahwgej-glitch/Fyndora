import { Product } from '@/types';

// Complete Sub-Type Keyword Map
export const CATEGORY_SUBTYPE_MAP: Record<string, Record<string, string[]>> = {
  'Wellness & Recovery': {
    'Pain & Ortho Relief': [
      'massage', 'massager', 'massage gun', 'heating', 'heat belt', 'warm', 'warmer',
      'knee', 'brace', 'support', 'lumbar', 'back belt', 'cervical', 'pillow',
      'posture', 'pain', 'relief', 'orthopedic', 'acupressure', 'foot care'
    ],
    'Health Monitors': [
      'bp', 'blood pressure', 'monitor', 'oximeter', 'pulse', 'thermometer',
      'glucometer', 'sugar', 'heart', 'health monitor'
    ],
    'Protein & Nutrition': [
      'whey', 'protein', 'creatine', 'gainer', 'bcaa', 'eaa', 'electrolyte',
      'hydration', 'vitamin', 'omega', 'supplement', 'nutrition'
    ]
  },
  "Men's Fashion": {
    'Shirts': [
      'shirt', 'formal shirt', 'casual shirt', 'linen shirt', 'denim shirt',
      'overshirt', 'checked shirt', 'striped shirt'
    ],
    'T-Shirts & Polos': [
      't-shirt', 'tshirt', 'tee', 'polo', 'henley', 'tank', 'vest', 'gym tee', 'oversized tee'
    ],
    'Jeans & Trousers': [
      'jeans', 'denim', 'trouser', 'trousers', 'pant', 'pants', 'chino', 'chinos',
      'jogger', 'joggers', 'track pant', 'cargo', 'shorts'
    ],
    'Winter & Outer Layer': [
      'hoodie', 'sweatshirt', 'jacket', 'sweater', 'cardigan', 'blazer', 'coat', 'shacket'
    ],
    'Ethnic & Festive': [
      'kurta', 'kurti', 'sherwani', 'nehru', 'dhoti', 'ethnic'
    ]
  },
  "Women's Fashion": {
    'Tops, Tees & Shirts': [
      'top', 'tops', 't-shirt', 'tshirt', 'tee', 'shirt', 'blouse', 'crop top', 'tunic', 'camisole'
    ],
    'Dresses & Co-ords': [
      'dress', 'maxi', 'midi', 'mini dress', 'gown', 'jumpsuit', 'romper', 'co-ord', 'coord', 'set'
    ],
    'Jeans, Trousers & Skirts': [
      'jeans', 'denim', 'trouser', 'pant', 'pants', 'palazzo', 'legging', 'leggings',
      'skirt', 'skirting', 'jogger', 'shorts'
    ],
    'Ethnic Wear': [
      'kurta', 'kurti', 'kurta set', 'suit', 'salwar', 'lehenga', 'saree', 'sari', 'dupatta', 'ethnic'
    ],
    'Winter & Outer Layer': [
      'hoodie', 'sweatshirt', 'jacket', 'sweater', 'cardigan', 'shrug', 'coat'
    ]
  },
  'Beauty & Grooming': {
    'Face Care': [
      'face wash', 'cleanser', 'serum', 'moisturizer', 'cream', 'gel', 'toner',
      'sunscreen', 'spf', 'face mask', 'scrub', 'lip balm', 'lip scrub'
    ],
    'Body & Bath': [
      'body wash', 'shower gel', 'body lotion', 'body butter', 'body scrub',
      'soap', 'talc', 'deodorant', 'roll on'
    ],
    'Hair Care': [
      'shampoo', 'conditioner', 'hair oil', 'hair serum', 'hair mask', 'hair spray', 'beard', 'trimmer'
    ],
    'Fragrance & Makeup': [
      'perfume', 'eau de parfum', 'edp', 'edt', 'mist', 'fragrance', 'lipstick',
      'lip gloss', 'kajal', 'eyeliner', 'mascara', 'foundation', 'compact', 'blush', 'nail'
    ]
  },
  'Electronics & Tech': {
    'Audio': [
      'earbuds', 'tws', 'headphone', 'headphones', 'earphone', 'earphones',
      'neckband', 'speaker', 'soundbar', 'mic', 'microphone'
    ],
    'Wearables & Smart': [
      'smartwatch', 'smart watch', 'watch', 'band', 'fitness band', 'tracker'
    ],
    'Chargers, Cables & Power': [
      'charger', 'adapter', 'cable', 'usb', 'type-c', 'power bank',
      'extension', 'surge protector', 'holder', 'stand'
    ],
    'Computer & Accessories': [
      'mouse', 'keyboard', 'webcam', 'hub', 'ssd', 'pendrive',
      'laptop sleeve', 'laptop stand', 'pad'
    ]
  },
  'Footwear': {
    'Sneakers & Casual Shoes': [
      'sneaker', 'sneakers', 'casual shoe', 'casual shoes', 'loafers',
      'slip on', 'canvas', 'espadrille'
    ],
    'Sports & Running Shoes': [
      'running', 'sports shoe', 'sports shoes', 'training shoe', 'walking shoe', 'gym shoe'
    ],
    'Sandals, Slides & Flip-Flops': [
      'sandal', 'sandals', 'slide', 'slides', 'flip flop', 'flip flops',
      'slipper', 'slippers', 'clog', 'clogs'
    ],
    'Formal & Boots': [
      'formal shoe', 'formal shoes', 'derby', 'oxford', 'boot', 'boots', 'chelsea'
    ]
  },
  'Accessories': {
    'Bags & Backpacks': [
      'bag', 'bags', 'backpack', 'duffle', 'tote', 'sling bag', 'crossbody',
      'messenger', 'wallet', 'card holder', 'pouch'
    ],
    'Eyewear & Watches': [
      'sunglasses', 'eyewear', 'glasses', 'frame', 'watch', 'watches', 'strap', 'watch band'
    ],
    'Belts, Caps & Small Accessories': [
      'belt', 'cap', 'caps', 'hat', 'beanie', 'sock', 'socks', 'tie',
      'keychain', 'scarf', 'stole', 'glove', 'gloves'
    ],
    'Jewellery': [
      'necklace', 'chain', 'pendant', 'ring', 'bracelet', 'bangle',
      'earring', 'earrings', 'jewellery', 'jewelry'
    ]
  },
  'Home & Living': {
    'Bedding & Bath': [
      'bedsheet', 'bed sheet', 'pillow cover', 'blanket', 'comforter', 'duvet',
      'towel', 'bath mat', 'curtain', 'curtains', 'cushion'
    ],
    'Kitchen & Dining': [
      'bottle', 'flask', 'tumbler', 'mug', 'cup', 'container', 'jar',
      'lunch box', 'tiffin', 'pan', 'cookware', 'kettle', 'chopper', 'mixer'
    ],
    'Home Decor & Lighting': [
      'lamp', 'light', 'bulb', 'led', 'wall art', 'poster', 'clock',
      'vase', 'plant', 'planter', 'candle', 'incense', 'diffuser', 'rug', 'carpet'
    ],
    'Storage & Utility': [
      'organizer', 'organiser', 'rack', 'hanger', 'bin', 'box', 'basket', 'hook', 'stand'
    ]
  }
};

/**
 * Checks if a search text matches a keyword case-insensitively.
 * Multi-word or special-character keywords use substring containment.
 * Single-word keywords use word-boundary regex for exact word matching.
 */
function keywordMatchesText(text: string, keyword: string): boolean {
  const kw = keyword.trim().toLowerCase();
  if (!kw) return false;

  if (kw.includes(' ') || kw.includes('-') || kw.includes('&') || kw.includes('/')) {
    return text.includes(kw);
  }

  // Word boundary regex
  try {
    const regex = new RegExp(`\\b${kw}\\b`, 'i');
    return regex.test(text);
  } catch {
    return text.includes(kw);
  }
}

/**
 * Normalizes a category string for mapping lookup.
 */
function normalizeCategoryKey(category: string): string | null {
  const trimmed = category.trim().toLowerCase();
  for (const key of Object.keys(CATEGORY_SUBTYPE_MAP)) {
    if (key.toLowerCase() === trimmed) {
      return key;
    }
  }
  return null;
}

/**
 * Detects all matching sub-types for a given product based on its name and details.
 */
export function detectProductSubTypes(product: { category: string; name: string; details?: string }): string[] {
  const catKey = normalizeCategoryKey(product.category);
  if (!catKey) return [];

  const subTypeMap = CATEGORY_SUBTYPE_MAP[catKey];
  if (!subTypeMap) return [];

  const searchText = `${product.name} ${product.details || ''}`.toLowerCase();
  const matchedSubTypes: string[] = [];

  for (const [subType, keywords] of Object.entries(subTypeMap)) {
    const hasMatch = keywords.some((kw) => keywordMatchesText(searchText, kw));
    if (hasMatch) {
      matchedSubTypes.push(subType);
    }
  }

  return matchedSubTypes;
}

/**
 * Returns list of available sub-types that have at least 1 matching product in the category,
 * along with their matching counts.
 */
export function getAvailableSubTypesForCategory(
  products: Product[],
  category: string
): { name: string; count: number }[] {
  const catKey = normalizeCategoryKey(category);
  if (!catKey) return [];

  const subTypeMap = CATEGORY_SUBTYPE_MAP[catKey];
  if (!subTypeMap) return [];

  // Filter products belonging to this category
  const categoryProducts = products.filter(
    (p) => p.active && p.category.trim().toLowerCase() === category.trim().toLowerCase()
  );

  const results: { name: string; count: number }[] = [];

  for (const subType of Object.keys(subTypeMap)) {
    const matchingCount = categoryProducts.filter((p) => {
      const subTypes = detectProductSubTypes(p);
      return subTypes.includes(subType);
    }).length;

    if (matchingCount > 0) {
      results.push({ name: subType, count: matchingCount });
    }
  }

  return results;
}
