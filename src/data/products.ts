import type { Category, Product } from '../types/index';

export const defaultCategories: Category[] = [
  {
    _id: 'category-food',
    _type: 'category',
    name: 'Food Products',
    slug: { _type: 'slug', current: 'food' },
    description: 'Kerala mixtures, everyday snacks, and wholesale biscuit jars from Epso.',
    imageUrl: '/epso-food-products-kerala-mixture-snacks-biscuits.webp',
    displayOrder: 1,
    seo: {
      title: 'Food Products — Kerala Mixtures & Biscuits',
      description:
        'Explore Epso food products including Dal Mixture, Payyoli Mixture, Peanut Mixture, and wholesale biscuit jars from Malappuram, Kerala.',
    },
  },
  {
    _id: 'category-home-care',
    _type: 'category',
    name: 'Home Care',
    slug: { _type: 'slug', current: 'home-care' },
    description: 'Liquid detergents, floor cleaners, and jasmine floor phenol for everyday Indian homes.',
    imageUrl: '/epso-home-care-dishwash-floor-cleaner-products.webp',
    displayOrder: 2,
    seo: {
      title: 'Home Care — Liquid Detergents & Floor Cleaners',
      description:
        'Explore Epso home care essentials including Liquid Detergent Brutt, Floor Cleaners, and Jasmine Floor Phenol for daily household cleaning.',
    },
  },
];

const foodCategory = defaultCategories[0];
const homeCareCategory = defaultCategories[1];

export const defaultProducts: Product[] = [
  // ─── Food Products ──────────────────────────────────────────────────────────
  {
    _id: 'product-epso-dal-mixture',
    _type: 'product',
    name: 'Epso Dal Mixture',
    slug: { _type: 'slug', current: 'epso-dal-mixture' },
    category: foodCategory,
    isPublished: true,
    isFeatured: true,
    imageUrl: '/assets/products/epso-dal-mixture.webp',
    shortDescription:
      'Crispy Kerala-style dal mixture blended with roasted peanuts, boondi, sev, and aromatic curry leaves in a resealable zip pouch.',
    packagingSizes: [{ _key: 'size-250g', size: '250', unit: 'g', description: 'Resealable stand-up zip pouch' }],
    features: [
      { _key: 'f1', feature: 'Less oily preparation for light everyday snacking' },
      { _key: 'f2', feature: 'No trans fat and no added preservatives' },
      { _key: 'f3', feature: '100% vegetarian tea-time namkeen' },
      { _key: 'f4', feature: 'Resealable zip-lock pouch keeps crunch fresh' },
    ],
    ingredients:
      'Gram flour (besan), split bengal gram (chana dal), roasted peanuts, edible vegetable oil, curry leaves, iodized salt, and traditional Indian spices.',
    nutritionalInfo: [
      { label: 'Energy', value: '512 kcal' },
      { label: 'Protein', value: '14.2 g' },
      { label: 'Carbohydrate', value: '48.6 g' },
      { label: 'Total Sugars', value: '2.4 g' },
      { label: 'Total Fat', value: '28.5 g' },
      { label: 'Trans Fat', value: '0 g' },
      { label: 'Sodium', value: '620 mg' },
    ],
    usageInstructions: 'Ready to eat. Reseal the zip pouch tightly after opening and store in a cool, dry place.',
    seo: {
      title: 'Epso Dal Mixture (250 g) — Kerala Tea-Time Snack',
      description:
        'Crispy Epso Dal Mixture in a 250 g resealable pouch. Less oily, no trans fat, and no added preservatives. Ideal for everyday tea-time snacking.',
    },
  },
  {
    _id: 'product-epso-payyoli-mixture',
    _type: 'product',
    name: 'Epso Payyoli Mixture',
    slug: { _type: 'slug', current: 'epso-payyoli-mixture' },
    category: foodCategory,
    isPublished: true,
    isFeatured: true,
    imageUrl: '/assets/products/epso-payyoli-mixture.webp',
    shortDescription:
      'Traditional Malabar-style crunchy Payyoli mixture tossed with roasted peanuts and crisp curry leaves.',
    features: [
      { _key: 'f1', feature: 'Classic thick-sev Malabar Payyoli crunch' },
      { _key: 'f2', feature: 'Less oily, no trans fat, and no added preservatives' },
      { _key: 'f3', feature: '100% vegetarian snack with roasted peanuts and curry leaves' },
      { _key: 'f4', feature: 'Hygienically packed in a resealable zip-lock pouch' },
    ],
    ingredients:
      'Gram flour (besan), rice flour, roasted peanuts, edible vegetable oil, curry leaves, red chilli powder, turmeric, garlic, asafoetida, and iodized salt.',
    nutritionalInfo: [
      { label: 'Energy', value: '506 kcal' },
      { label: 'Protein', value: '12.8 g' },
      { label: 'Carbohydrate', value: '50.2 g' },
      { label: 'Total Sugars', value: '1.8 g' },
      { label: 'Total Fat', value: '27.8 g' },
      { label: 'Trans Fat', value: '0 g' },
      { label: 'Sodium', value: '640 mg' },
    ],
    usageInstructions: 'Ready to eat. Reseal after use and store away from moisture.',
    seo: {
      title: 'Epso Payyoli Mixture — Malabar Style Crunchy Snack',
      description:
        'Enjoy Epso Payyoli Mixture made with crunchy sev, roasted peanuts, and curry leaves. Less oily, no trans fat, and no added preservatives.',
    },
  },
  {
    _id: 'product-epso-peanut-mixture',
    _type: 'product',
    name: 'Epso Peanut Mixture',
    slug: { _type: 'slug', current: 'epso-peanut-mixture' },
    category: foodCategory,
    isPublished: true,
    isFeatured: true,
    imageUrl: '/assets/products/epso-peanut-mixture.webp',
    shortDescription:
      'Savory Kerala mixture packed generously with crunchy roasted peanuts, crisp sev, and fragrant curry leaves.',
    features: [
      { _key: 'f1', feature: 'Rich in crunchy roasted peanuts and fine sev' },
      { _key: 'f2', feature: 'Less oily with no trans fat and no added preservatives' },
      { _key: 'f3', feature: '100% vegetarian everyday family snack' },
      { _key: 'f4', feature: 'Resealable stand-up pouch for lasting freshness' },
    ],
    ingredients:
      'Roasted peanuts, gram flour (besan), edible vegetable oil, curry leaves, iodized salt, red chilli powder, and spices.',
    nutritionalInfo: [
      { label: 'Energy', value: '538 kcal' },
      { label: 'Protein', value: '16.5 g' },
      { label: 'Carbohydrate', value: '42.4 g' },
      { label: 'Total Sugars', value: '2.6 g' },
      { label: 'Total Fat', value: '33.2 g' },
      { label: 'Trans Fat', value: '0 g' },
      { label: 'Sodium', value: '590 mg' },
    ],
    usageInstructions: 'Ready to eat. Keep pouch sealed after opening and store in a cool, dry place.',
    seo: {
      title: 'Epso Peanut Mixture — Crunchy Roasted Peanut Snack',
      description:
        'Epso Peanut Mixture combines crisp sev, roasted peanuts, and curry leaves. Less oily, no trans fat, and no added preservatives in a zip pouch.',
    },
  },
  {
    _id: 'product-dollar-biscuit-jar',
    _type: 'product',
    name: "Pare'ss Dollar Biscuit Jar",
    slug: { _type: 'slug', current: 'dollar-biscuit-jar' },
    category: foodCategory,
    isPublished: true,
    isFeatured: false,
    imageUrl: '/assets/products/epso-dollar-biscuit-jar.webp',
    shortDescription:
      'Bite-sized golden crunchy Dollar biscuits supplied in a convenient wide-mouth wholesale jar for shops and tea stalls.',
    features: [
      { _key: 'f1', feature: 'Crisp bite-sized round biscuits ideal for tea-time' },
      { _key: 'f2', feature: '100% vegetarian bakery snack' },
      { _key: 'f3', feature: 'Clear reusable wide-mouth jar with airtight screw cap' },
      { _key: 'f4', feature: 'Available for retail counters and wholesale supply' },
    ],
    ingredients:
      'Refined wheat flour (maida), sugar, edible vegetable oil, invert syrup, milk solids, raising agents (INS 500(ii), INS 503(ii)), iodized salt, and permitted vanilla flavour.',
    nutritionalInfo: [
      { label: 'Energy', value: '458 kcal' },
      { label: 'Protein', value: '6.8 g' },
      { label: 'Carbohydrate', value: '71.5 g' },
      { label: 'Total Sugars', value: '21.0 g' },
      { label: 'Total Fat', value: '15.8 g' },
      { label: 'Trans Fat', value: '0 g' },
      { label: 'Sodium', value: '310 mg' },
    ],
    usageInstructions: 'Ready to eat. Keep the jar lid tightly closed after each serving to retain crispness.',
    seo: {
      title: "Pare'ss Dollar Biscuit Jar — Wholesale Bakery Biscuits",
      description:
        'Bite-sized crunchy Dollar Biscuits in a transparent wholesale jar supplied by Epso Marketing, Cherukulamba, Malappuram, Kerala.',
    },
  },
  {
    _id: 'product-choco-king-biscuit-jar',
    _type: 'product',
    name: "Pare'ss Choco King Biscuit Jar",
    slug: { _type: 'slug', current: 'choco-king-biscuit-jar' },
    category: foodCategory,
    isPublished: true,
    isFeatured: false,
    imageUrl: '/assets/products/epso-choco-king-biscuit-jar.webp',
    shortDescription:
      'Crunchy chocolate-flavoured ring biscuits packed in a transparent wide-mouth jar for retail and wholesale counters.',
    features: [
      { _key: 'f1', feature: 'Rich cocoa flavour in a crunchy ring shape' },
      { _key: 'f2', feature: '100% vegetarian bakery treat loved by kids and families' },
      { _key: 'f3', feature: 'Sturdy transparent jar with secure red screw lid' },
      { _key: 'f4', feature: 'Supplied in bulk and retail packs across Kerala' },
    ],
    ingredients:
      'Refined wheat flour (maida), sugar, edible vegetable oil, cocoa solids, invert syrup, milk solids, raising agents, iodized salt, and nature-identical chocolate flavour.',
    nutritionalInfo: [
      { label: 'Energy', value: '466 kcal' },
      { label: 'Protein', value: '6.5 g' },
      { label: 'Carbohydrate', value: '69.8 g' },
      { label: 'Total Sugars', value: '25.5 g' },
      { label: 'Total Fat', value: '17.4 g' },
      { label: 'Trans Fat', value: '0 g' },
      { label: 'Sodium', value: '295 mg' },
    ],
    usageInstructions: 'Ready to eat. Close the jar lid firmly after opening and store in a dry place.',
    seo: {
      title: "Pare'ss Choco King Biscuit Jar — Chocolate Ring Biscuits",
      description:
        'Crunchy Choco King chocolate ring biscuits in a transparent wholesale jar, supplied by Epso Marketing in Malappuram, Kerala.',
    },
  },
  {
    _id: 'product-bourbon-cream-biscuits-jar',
    _type: 'product',
    name: "Pare'ss Bourbon Cream Biscuits Jar",
    slug: { _type: 'slug', current: 'bourbon-cream-biscuits-jar' },
    category: foodCategory,
    isPublished: true,
    isFeatured: false,
    imageUrl: '/assets/products/epso-bourbon-cream-biscuits-jar.webp',
    shortDescription:
      'Classic chocolate cream sandwich biscuits sprinkled with sugar crystals, packed in a large retail display jar.',
    features: [
      { _key: 'f1', feature: 'Crisp chocolate biscuits layered with smooth chocolate cream' },
      { _key: 'f2', feature: '100% vegetarian tea-time favourite' },
      { _key: 'f3', feature: 'Airtight transparent counter jar keeps biscuits crisp' },
      { _key: 'f4', feature: 'Suitable for bakeries, grocery stores, and wholesale orders' },
    ],
    ingredients:
      'Refined wheat flour (maida), sugar, edible vegetable oil, cocoa solids, sugar crystals, invert syrup, milk solids, raising agents, emulsifiers (INS 322), iodized salt, and chocolate & vanilla flavours.',
    nutritionalInfo: [
      { label: 'Energy', value: '482 kcal' },
      { label: 'Protein', value: '5.9 g' },
      { label: 'Carbohydrate', value: '68.4 g' },
      { label: 'Total Sugars', value: '31.2 g' },
      { label: 'Total Fat', value: '20.1 g' },
      { label: 'Trans Fat', value: '0 g' },
      { label: 'Sodium', value: '260 mg' },
    ],
    usageInstructions: 'Ready to eat. Keep lid tightly closed and store away from direct sunlight and moisture.',
    seo: {
      title: "Pare'ss Bourbon Cream Biscuits Jar — Wholesale Jar",
      description:
        'Classic chocolate Bourbon Cream Biscuits packed in a transparent retail and wholesale jar, available from Epso Marketing, Kerala.',
    },
  },

  // ─── Home Care Products ─────────────────────────────────────────────────────
  {
    _id: 'product-epso-liquid-detergent-brutt-2kg',
    _type: 'product',
    name: 'Epso Liquid Detergent Brutt (2 kg)',
    slug: { _type: 'slug', current: 'epso-liquid-detergent-brutt-2kg' },
    category: homeCareCategory,
    isPublished: true,
    isFeatured: true,
    imageUrl: '/assets/products/epso-liquid-detergent-brutt-2kg.webp',
    galleryUrls: [
      {
        url: '/assets/products/epso-liquid-detergent-brutt-label.webp',
        alt: 'Epso Liquid Detergent Brutt product label artwork',
      },
    ],
    shortDescription:
      'Everyday laundry liquid detergent with refreshing Brutt fragrance in an easy-pour 2 kg handled bottle.',
    packagingSizes: [{ _key: 'size-2kg', size: '2', unit: 'kg', description: 'Easy-grip handled bottle' }],
    features: [
      { _key: 'f1', feature: 'Dissolves quickly in water for thorough daily washing' },
      { _key: 'f2', feature: 'Leaves clothes clean with a lasting Brutt fragrance' },
      { _key: 'f3', feature: 'Suitable for both bucket wash and washing machines' },
      { _key: 'f4', feature: 'Convenient ergonomic handle for mess-free pouring' },
    ],
    ingredients:
      'Purified aqua, anionic and non-ionic surfactants, foam stabilizers, optical fabric brighteners, soil-release polymers, preservatives, and signature Brutt fragrance.',
    usageInstructions:
      'Add the required capful to a bucket of water or washing machine detergent dispenser. Wash and rinse thoroughly. Keep out of reach of children.',
    seo: {
      title: 'Epso Liquid Detergent Brutt 2 kg — Everyday Laundry Care',
      description:
        'Epso Liquid Detergent Brutt in a 2 kg handled bottle. Dissolves easily for fresh, clean daily laundry in bucket and machine washes.',
    },
  },
  {
    _id: 'product-epso-liquid-detergent-brutt-3kg',
    _type: 'product',
    name: 'Epso Liquid Detergent Brutt (3 kg)',
    slug: { _type: 'slug', current: 'epso-liquid-detergent-brutt-3kg' },
    category: homeCareCategory,
    isPublished: true,
    isFeatured: false,
    imageUrl: '/assets/products/epso-liquid-detergent-brutt-3kg.webp',
    galleryUrls: [
      {
        url: '/assets/products/epso-liquid-detergent-brutt-label.webp',
        alt: 'Epso Liquid Detergent Brutt product label artwork',
      },
    ],
    shortDescription:
      'Family-value 3 kg pack of Epso Liquid Detergent Brutt for clean, fresh-smelling everyday laundry.',
    packagingSizes: [{ _key: 'size-3kg', size: '3', unit: 'kg', description: 'Family value handled jerry can' }],
    features: [
      { _key: 'f1', feature: 'Value 3 kg pack built for regular household laundry' },
      { _key: 'f2', feature: 'Quick-dissolving liquid formula with Brutt fragrance' },
      { _key: 'f3', feature: 'Works well in hand wash and machine wash cycles' },
      { _key: 'f4', feature: 'Sturdy handled jerry bottle with secure screw cap' },
    ],
    ingredients:
      'Purified aqua, anionic and non-ionic surfactants, foam stabilizers, optical fabric brighteners, soil-release polymers, preservatives, and signature Brutt fragrance.',
    usageInstructions:
      'Measure using the cap into a bucket or washing machine tray based on load size. Rinse thoroughly after washing. Keep out of reach of children.',
    seo: {
      title: 'Epso Liquid Detergent Brutt 3 kg — Family Value Pack',
      description:
        'Epso Liquid Detergent Brutt 3 kg family pack keeps daily clothes fresh and clean. Suitable for bucket wash and washing machines.',
    },
  },
  {
    _id: 'product-epso-floor-phenol-jasmine',
    _type: 'product',
    name: 'Epso Floor Phenol – Jasmine',
    slug: { _type: 'slug', current: 'epso-floor-phenol-jasmine' },
    category: homeCareCategory,
    isPublished: true,
    isFeatured: true,
    imageUrl: '/assets/products/epso-floor-phenol-jasmine.webp',
    shortDescription:
      'White floor cleaning phenol infused with a pleasant Jasmine fragrance for daily household floor mopping.',
    features: [
      { _key: 'f1', feature: 'Pleasant Jasmine fragrance keeps rooms smelling fresh' },
      { _key: 'f2', feature: 'Effective for daily mopping of tiled and concrete floors' },
      { _key: 'f3', feature: 'Easy-to-dilute liquid emulsion in a sealed bottle' },
      { _key: 'f4', feature: 'Formulated for everyday Indian homes and workplaces' },
    ],
    ingredients:
      'Purified water, emulsified pine & phenolic cleaning actives, natural-identical jasmine fragrance, and emulsion stabilizers.',
    usageInstructions:
      'Shake well before use. Dilute a small quantity in a bucket of water and mop floors as usual. Keep away from children and eyes.',
    seo: {
      title: 'Epso Floor Phenol Jasmine — Daily Floor Cleaning',
      description:
        'Epso Jasmine Floor Phenol for fresh, clean household floors every day. Easy to dilute for regular mopping across Indian homes.',
    },
  },
  {
    _id: 'product-epso-floor-cleaner-red',
    _type: 'product',
    name: 'Epso Floor Cleaner – Floral Red',
    slug: { _type: 'slug', current: 'epso-floor-cleaner-red' },
    category: homeCareCategory,
    isPublished: true,
    isFeatured: false,
    imageUrl: '/assets/products/epso-floor-cleaner-red.webp',
    shortDescription:
      'Everyday scented liquid floor cleaner for fresh floors and a bright home, available in Jasmine, Lavender, and Brutt notes.',
    features: [
      { _key: 'f1', feature: 'Fresh Floors, Bright Home daily cleaning formula' },
      { _key: 'f2', feature: 'Available in Jasmine, Lavender, and Brutt fragrance variants' },
      { _key: 'f3', feature: 'Suitable for ceramic tiles, marble, granite, and mosaic floors' },
      { _key: 'f4', feature: 'Leaves a clean finish without sticky residue' },
    ],
    ingredients:
      'Purified water, biodegradable non-ionic surfactants, surface-shine agents, floral fragrance oils, preservatives, and permitted colour.',
    usageInstructions:
      'Dilute in a bucket of clean water and mop the floor evenly. For tougher stains, apply gently with a damp cloth and rinse. Keep out of reach of children.',
    seo: {
      title: 'Epso Floor Cleaner Floral Red — Fresh Floors, Bright Home',
      description:
        'Epso Floor Cleaner delivers fresh floors and a bright home with pleasant fragrance variants including Jasmine, Lavender, and Brutt.',
    },
  },
  {
    _id: 'product-epso-floor-cleaner-green',
    _type: 'product',
    name: 'Epso Floor Cleaner – Fresh Green',
    slug: { _type: 'slug', current: 'epso-floor-cleaner-green' },
    category: homeCareCategory,
    isPublished: true,
    isFeatured: false,
    imageUrl: '/assets/products/epso-floor-cleaner-green.webp',
    shortDescription:
      'Refreshing green liquid floor cleaner designed for spotless daily mopping and long-lasting home freshness.',
    features: [
      { _key: 'f1', feature: 'Fresh Floors, Bright Home everyday floor care' },
      { _key: 'f2', feature: 'Leaves a crisp, refreshing fragrance after every mop' },
      { _key: 'f3', feature: 'Gentle on tiles, granite, marble, and everyday household surfaces' },
      { _key: 'f4', feature: 'Value-priced home care essential for Kerala households' },
    ],
    ingredients:
      'Purified water, biodegradable non-ionic surfactants, surface-shine agents, fresh botanical fragrance oils, preservatives, and permitted colour.',
    usageInstructions:
      'Mix with a bucket of water and mop floors cleanly. Store upright in a cool place away from children.',
    seo: {
      title: 'Epso Floor Cleaner Fresh Green — Everyday Floor Care',
      description:
        'Epso Fresh Green Floor Cleaner keeps household floors clean and pleasantly scented every day. Safe for tiles, marble, and granite.',
    },
  },
];

export function getFallbackProductBySlug(slug: string): Product | null {
  const found = defaultProducts.find((p) => {
    const s = typeof p.slug === 'string' ? p.slug : p.slug?.current;
    return s === slug;
  });
  if (!found) return null;

  const relatedProducts = defaultProducts
    .filter((p) => p._id !== found._id && p.category?._id === found.category?._id)
    .slice(0, 4);

  return {
    ...found,
    relatedProducts,
  };
}

