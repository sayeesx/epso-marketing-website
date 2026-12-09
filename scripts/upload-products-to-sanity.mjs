/**
 * Idempotent Sanity CMS uploader for Epso categories, compressed WebP product images, and all 11 products.
 *
 * Usage (PowerShell):
 *   $env:SANITY_API_TOKEN="<your-editor-token>"; node scripts/upload-products-to-sanity.mjs
 *
 * Or add SANITY_API_TOKEN=... to your local .env (never commit .env) and run:
 *   node scripts/upload-products-to-sanity.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@sanity/client';

// Load local .env if present (without extra dependencies)
const envFile = path.resolve(process.cwd(), '.env');
if (fs.existsSync(envFile)) {
  const lines = fs.readFileSync(envFile, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!match) continue;
    const key = match[1];
    const value = match[2].replace(/^['"]|['"]$/g, '');
    if (!process.env[key]) process.env[key] = value;
  }
}

const projectId = process.env.SANITY_PROJECT_ID || 'scsgz7wt';
const dataset = process.env.SANITY_DATASET || 'production';
const token = process.env.SANITY_API_TOKEN;

if (!token) {
  console.error(
    [
      'Error: SANITY_API_TOKEN is required to upload assets and products to Sanity.',
      '1. Visit https://www.sanity.io/manage -> select your Epso project (scsgz7wt) -> API -> Tokens -> Add API token (Editor role).',
      '2. Run in PowerShell:',
      '   $env:SANITY_API_TOKEN="sk..."; node scripts/upload-products-to-sanity.mjs',
    ].join('\n')
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2024-01-01',
  token,
  useCdn: false,
});

const uploadedAssets = new Map();

async function uploadWebp(relativePublicPath, alt) {
  const absPath = path.resolve(process.cwd(), 'public', relativePublicPath.replace(/^\//, ''));
  if (!fs.existsSync(absPath)) {
    throw new Error(`Image file not found: ${absPath}`);
  }

  let assetId = uploadedAssets.get(absPath);
  if (!assetId) {
    const filename = path.basename(absPath);
    const stream = fs.createReadStream(absPath);
    const asset = await client.assets.upload('image', stream, {
      filename,
      contentType: 'image/webp',
    });
    assetId = asset._id;
    uploadedAssets.set(absPath, assetId);
    console.log(`  Uploaded asset: ${filename} -> ${assetId}`);
  }

  return {
    _type: 'image',
    asset: {
      _type: 'reference',
      _ref: assetId,
    },
    alt,
  };
}

function makePortableText(text) {
  return [
    {
      _type: 'block',
      _key: 'desc-1',
      style: 'normal',
      markDefs: [],
      children: [
        {
          _type: 'span',
          _key: 'span-1',
          text,
          marks: [],
        },
      ],
    },
  ];
}

const categoriesData = [
  {
    _id: 'category-food',
    name: 'Food Products',
    slug: 'food',
    description: 'Kerala mixtures, everyday snacks, and wholesale biscuit jars from Epso.',
    imagePath: '/epso-food-products-kerala-mixture-snacks-biscuits.webp',
    imageAlt: 'Epso Food Products including Kerala mixtures, snacks, and biscuit jars',
    displayOrder: 1,
    seo: {
      title: 'Food Products — Kerala Mixtures & Biscuits',
      description:
        'Explore Epso food products including Dal Mixture, Payyoli Mixture, Peanut Mixture, and wholesale biscuit jars from Malappuram, Kerala.',
    },
  },
  {
    _id: 'category-home-care',
    name: 'Home Care',
    slug: 'home-care',
    description: 'Liquid detergents, floor cleaners, and jasmine floor phenol for everyday Indian homes.',
    imagePath: '/epso-home-care-dishwash-floor-cleaner-products.webp',
    imageAlt: 'Epso Home Care liquid detergents, floor cleaners, and household cleaning essentials',
    displayOrder: 2,
    seo: {
      title: 'Home Care — Liquid Detergents & Floor Cleaners',
      description:
        'Explore Epso home care essentials including Liquid Detergent Brutt, Floor Cleaners, and Jasmine Floor Phenol for daily household cleaning.',
    },
  },
];

const productsData = [
  {
    _id: 'product-epso-dal-mixture',
    name: 'Epso Dal Mixture',
    slug: 'epso-dal-mixture',
    categoryId: 'category-food',
    isFeatured: true,
    imagePath: '/assets/products/epso-dal-mixture.webp',
    imageAlt: 'Epso Dal Mixture 250 g resealable stand-up zip pouch',
    shortDescription:
      'Crispy Kerala-style dal mixture blended with roasted peanuts, boondi, sev, and aromatic curry leaves in a resealable zip pouch.',
    packagingSizes: [{ _key: 'size-250g', size: '250', unit: 'g', description: 'Resealable stand-up zip pouch' }],
    features: [
      { _key: 'f1', feature: 'Less oily preparation for light everyday snacking' },
      { _key: 'f2', feature: 'No trans fat and no added preservatives' },
      { _key: 'f3', feature: '100% vegetarian tea-time namkeen' },
      { _key: 'f4', feature: 'Resealable zip-lock pouch keeps crunch fresh' },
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
    name: 'Epso Payyoli Mixture',
    slug: 'epso-payyoli-mixture',
    categoryId: 'category-food',
    isFeatured: true,
    imagePath: '/assets/products/epso-payyoli-mixture.webp',
    imageAlt: 'Epso Payyoli Mixture purple resealable zip pouch',
    shortDescription:
      'Traditional Malabar-style crunchy Payyoli mixture tossed with roasted peanuts and crisp curry leaves.',
    features: [
      { _key: 'f1', feature: 'Classic thick-sev Malabar Payyoli crunch' },
      { _key: 'f2', feature: 'Less oily, no trans fat, and no added preservatives' },
      { _key: 'f3', feature: '100% vegetarian snack with roasted peanuts and curry leaves' },
      { _key: 'f4', feature: 'Hygienically packed in a resealable zip-lock pouch' },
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
    name: 'Epso Peanut Mixture',
    slug: 'epso-peanut-mixture',
    categoryId: 'category-food',
    isFeatured: true,
    imagePath: '/assets/products/epso-peanut-mixture.webp',
    imageAlt: 'Epso Peanut Mixture beige resealable stand-up zip pouch',
    shortDescription:
      'Savory Kerala mixture packed generously with crunchy roasted peanuts, crisp sev, and fragrant curry leaves.',
    features: [
      { _key: 'f1', feature: 'Rich in crunchy roasted peanuts and fine sev' },
      { _key: 'f2', feature: 'Less oily with no trans fat and no added preservatives' },
      { _key: 'f3', feature: '100% vegetarian everyday family snack' },
      { _key: 'f4', feature: 'Resealable stand-up pouch for lasting freshness' },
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
    name: "Pare'ss Dollar Biscuit Jar",
    slug: 'dollar-biscuit-jar',
    categoryId: 'category-food',
    isFeatured: false,
    imagePath: '/assets/products/epso-dollar-biscuit-jar.webp',
    imageAlt: "Pare'ss Dollar Biscuit transparent wide-mouth wholesale jar",
    shortDescription:
      'Bite-sized golden crunchy Dollar biscuits supplied in a convenient wide-mouth wholesale jar for shops and tea stalls.',
    features: [
      { _key: 'f1', feature: 'Crisp bite-sized round biscuits ideal for tea-time' },
      { _key: 'f2', feature: '100% vegetarian bakery snack' },
      { _key: 'f3', feature: 'Clear reusable wide-mouth jar with airtight screw cap' },
      { _key: 'f4', feature: 'Available for retail counters and wholesale supply' },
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
    name: "Pare'ss Choco King Biscuit Jar",
    slug: 'choco-king-biscuit-jar',
    categoryId: 'category-food',
    isFeatured: false,
    imagePath: '/assets/products/epso-choco-king-biscuit-jar.webp',
    imageAlt: "Pare'ss Choco King chocolate ring biscuits wholesale jar",
    shortDescription:
      'Crunchy chocolate-flavoured ring biscuits packed in a transparent wide-mouth jar for retail and wholesale counters.',
    features: [
      { _key: 'f1', feature: 'Rich cocoa flavour in a crunchy ring shape' },
      { _key: 'f2', feature: '100% vegetarian bakery treat loved by kids and families' },
      { _key: 'f3', feature: 'Sturdy transparent jar with secure red screw lid' },
      { _key: 'f4', feature: 'Supplied in bulk and retail packs across Kerala' },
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
    name: "Pare'ss Bourbon Cream Biscuits Jar",
    slug: 'bourbon-cream-biscuits-jar',
    categoryId: 'category-food',
    isFeatured: false,
    imagePath: '/assets/products/epso-bourbon-cream-biscuits-jar.webp',
    imageAlt: "Pare'ss Bourbon Cream Biscuits transparent wholesale jar",
    shortDescription:
      'Classic chocolate cream sandwich biscuits sprinkled with sugar crystals, packed in a large retail display jar.',
    features: [
      { _key: 'f1', feature: 'Crisp chocolate biscuits layered with smooth chocolate cream' },
      { _key: 'f2', feature: '100% vegetarian tea-time favourite' },
      { _key: 'f3', feature: 'Airtight transparent counter jar keeps biscuits crisp' },
      { _key: 'f4', feature: 'Suitable for bakeries, grocery stores, and wholesale orders' },
    ],
    usageInstructions: 'Ready to eat. Keep lid tightly closed and store away from direct sunlight and moisture.',
    seo: {
      title: "Pare'ss Bourbon Cream Biscuits Jar — Wholesale Jar",
      description:
        'Classic chocolate Bourbon Cream Biscuits packed in a transparent retail and wholesale jar, available from Epso Marketing, Kerala.',
    },
  },
  {
    _id: 'product-epso-liquid-detergent-brutt-2kg',
    name: 'Epso Liquid Detergent Brutt (2 kg)',
    slug: 'epso-liquid-detergent-brutt-2kg',
    categoryId: 'category-home-care',
    isFeatured: true,
    imagePath: '/assets/products/epso-liquid-detergent-brutt-2kg.webp',
    imageAlt: 'Epso Liquid Detergent Brutt 2 kg turquoise handled bottle',
    gallery: [
      {
        path: '/assets/products/epso-liquid-detergent-brutt-label.webp',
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
    name: 'Epso Liquid Detergent Brutt (3 kg)',
    slug: 'epso-liquid-detergent-brutt-3kg',
    categoryId: 'category-home-care',
    isFeatured: false,
    imagePath: '/assets/products/epso-liquid-detergent-brutt-3kg.webp',
    imageAlt: 'Epso Liquid Detergent Brutt 3 kg blue handled jerry bottle',
    gallery: [
      {
        path: '/assets/products/epso-liquid-detergent-brutt-label.webp',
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
    name: 'Epso Floor Phenol – Jasmine',
    slug: 'epso-floor-phenol-jasmine',
    categoryId: 'category-home-care',
    isFeatured: true,
    imagePath: '/assets/products/epso-floor-phenol-jasmine.webp',
    imageAlt: 'Epso Floor Phenol Jasmine white emulsion bottle',
    shortDescription:
      'White floor cleaning phenol infused with a pleasant Jasmine fragrance for daily household floor mopping.',
    features: [
      { _key: 'f1', feature: 'Pleasant Jasmine fragrance keeps rooms smelling fresh' },
      { _key: 'f2', feature: 'Effective for daily mopping of tiled and concrete floors' },
      { _key: 'f3', feature: 'Easy-to-dilute liquid emulsion in a sealed bottle' },
      { _key: 'f4', feature: 'Formulated for everyday Indian homes and workplaces' },
    ],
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
    name: 'Epso Floor Cleaner – Floral Red',
    slug: 'epso-floor-cleaner-red',
    categoryId: 'category-home-care',
    isFeatured: false,
    imagePath: '/assets/products/epso-floor-cleaner-red.webp',
    imageAlt: 'Epso Floor Cleaner Floral Red bottle',
    shortDescription:
      'Everyday scented liquid floor cleaner for fresh floors and a bright home, available in Jasmine, Lavender, and Brutt notes.',
    features: [
      { _key: 'f1', feature: 'Fresh Floors, Bright Home daily cleaning formula' },
      { _key: 'f2', feature: 'Available in Jasmine, Lavender, and Brutt fragrance variants' },
      { _key: 'f3', feature: 'Suitable for ceramic tiles, marble, granite, and mosaic floors' },
      { _key: 'f4', feature: 'Leaves a clean finish without sticky residue' },
    ],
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
    name: 'Epso Floor Cleaner – Fresh Green',
    slug: 'epso-floor-cleaner-green',
    categoryId: 'category-home-care',
    isFeatured: false,
    imagePath: '/assets/products/epso-floor-cleaner-green.webp',
    imageAlt: 'Epso Floor Cleaner Fresh Green bottle',
    shortDescription:
      'Refreshing green liquid floor cleaner designed for spotless daily mopping and long-lasting home freshness.',
    features: [
      { _key: 'f1', feature: 'Fresh Floors, Bright Home everyday floor care' },
      { _key: 'f2', feature: 'Leaves a crisp, refreshing fragrance after every mop' },
      { _key: 'f3', feature: 'Gentle on tiles, granite, marble, and everyday household surfaces' },
      { _key: 'f4', feature: 'Value-priced home care essential for Kerala households' },
    ],
    usageInstructions:
      'Mix with a bucket of water and mop floors cleanly. Store upright in a cool place away from children.',
    seo: {
      title: 'Epso Floor Cleaner Fresh Green — Everyday Floor Care',
      description:
        'Epso Fresh Green Floor Cleaner keeps household floors clean and pleasantly scented every day. Safe for tiles, marble, and granite.',
    },
  },
];

async function run() {
  console.log(`Uploading categories and products to Sanity (${projectId}/${dataset})...\n`);

  for (const cat of categoriesData) {
    console.log(`Category: ${cat.name}`);
    const image = await uploadWebp(cat.imagePath, cat.imageAlt);
    await client.createOrReplace({
      _id: cat._id,
      _type: 'category',
      name: cat.name,
      slug: { _type: 'slug', current: cat.slug },
      description: cat.description,
      image,
      displayOrder: cat.displayOrder,
      seo: cat.seo,
    });
    console.log(`  Saved ${cat._id}`);
  }

  console.log('');

  for (const prod of productsData) {
    console.log(`Product: ${prod.name}`);
    const mainImage = await uploadWebp(prod.imagePath, prod.imageAlt);
    const images = [];
    if (prod.gallery) {
      for (let i = 0; i < prod.gallery.length; i++) {
        const gImg = await uploadWebp(prod.gallery[i].path, prod.gallery[i].alt);
        images.push({ ...gImg, _key: `gallery-${i + 1}` });
      }
    }

    await client.createOrReplace({
      _id: prod._id,
      _type: 'product',
      name: prod.name,
      slug: { _type: 'slug', current: prod.slug },
      isPublished: true,
      isFeatured: prod.isFeatured,
      category: {
        _type: 'reference',
        _ref: prod.categoryId,
      },
      mainImage,
      ...(images.length > 0 ? { images } : {}),
      shortDescription: prod.shortDescription,
      description: makePortableText(prod.shortDescription),
      ...(prod.packagingSizes ? { packagingSizes: prod.packagingSizes } : {}),
      features: prod.features,
      usageInstructions: prod.usageInstructions,
      seo: prod.seo,
    });
    console.log(`  Saved ${prod._id}`);
  }

  console.log('\nDone! All 2 categories and 11 products are now live in Sanity.');
}

run().catch((err) => {
  console.error('Upload failed:', err.message);
  process.exit(1);
});

