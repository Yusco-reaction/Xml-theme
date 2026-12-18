export interface SizeOption {
  label: string;
  price?: number;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  productType: 'digital' | 'physical';
  optionLabel: string;
  colorLabel: string;
  careHeading: string;
  categories: string[];
  basePrice: number;
  discountPercent: number;
  sizes: SizeOption[];
  colors: string[];
  images: string[];
  description: string;
  deliveryNotes: string[];
  careInstructions: string[];
  extraDescription: string;
}

export interface CartItem {
  key: string;
  productId: string;
  title: string;
  image: string;
  size: string;
  color: string;
  unitPrice: number;
  originalPrice: number;
  quantity: number;
}

export const STORE_CONFIG = {
  caption: 'Hello!',
  name: 'Official Store',
  profileImage: '/src/assets/images/profile.png',
  shareQrImage: '/src/assets/images/share_qr.jpg',
  paymentQrisImage: '/src/assets/images/payment_qris.jpg',
  emailCoverImage: '/src/assets/images/email_cover.jpg',
  storeUrl: 'https://link-bjm.blogspot.com/',
  whatsappNumber: '+6285886624531',
  currency: 'USD',
  menuLinks: [
    { label: 'Themes', href: '#category-filters' },
    { label: 'Templates', href: '#category-filters' },
    { label: 'Courses', href: '#category-filters' },
    { label: 'Tech Store', href: '#new-product' },
    { label: 'Featured', href: '#featured-products' },
  ],
  contactInfo: {
    address: '993 Temabanua, Tapin, ID 71138,',
    email: 'your@gmail.com',
    phone: 'Ph: +62.831.685.548',
  },
  paymentMethods: [
    {
      id: 'banktransfer',
      title: 'Bank Transfer',
      desc: 'Manual Verification Payment.',
      details: [{ label: 'BCA', account: '1234567890', name: 'Jhone Doe' }],
    },
    {
      id: 'wallet',
      title: 'Wallet',
      desc: 'Pay directly with Wallet.',
      details: [{ label: 'DANA', account: '0858781674321', name: 'Jhone Doe' }],
    },
    {
      id: 'qris',
      title: 'QRIS',
      desc: 'Instant payment with QRIS.',
      details: [],
    },
    {
      id: 'paypal',
      title: 'PayPal',
      desc: 'Secure international payment.',
      details: [{ label: 'PayPal', account: '@temabanua', name: 'Temabanua' }],
    },
    {
      id: 'crypto',
      title: 'Crypto',
      desc: 'Pay with Bitcoin, USDT and more.',
      details: [{ label: 'USDT TRC20', account: 'TXxxxxxxxxxxxxxxxx', name: 'Temabanua' }],
    },
  ],
};

export const COLOR_SWATCH_MAP: Record<string, string> = {
  Black: '#121415',
  White: '#f4f5f6',
  Red: '#f44336',
  Navy: '#2f3548',
  Blue: '#2196f3',
  Green: '#4caf50',
  Grend: '#4caf50',
  Yellow: '#ffeb3b',
  Orange: '#ff9800',
  Purple: '#9c27b0',
  Pink: '#e91e63',
  Brown: '#795548',
  Lemons: '#d1ea2b',
  Gray: '#8a8f92',
  Grey: '#8a8f92',
};

const DIGITAL_DELIVERY_NOTES = [
  'Instant download link sent after payment proof verification.',
  'Use code "TEMABANUA15" for 15% off your first digital bundle.',
  'Lifetime access to minor updates and installation documentation.',
];

const PHYSICAL_DELIVERY_NOTES = [
  'Estimated delivery: 3–5 business days with tracked shipping.',
  'Use code "TEMABANUA15" for 15% off your first order.',
  'Free insured shipping & 14-day returns on orders over $150.',
];

export const PRODUCTS: Product[] = [
  {
    id: 'neon-store-pro-theme',
    title: 'Neon Store Pro Theme',
    slug: 'neon-store-pro-theme',
    productType: 'digital',
    optionLabel: 'License',
    colorLabel: 'Preset',
    careHeading: "What's Included:",
    categories: ['Themes'],
    basePrice: 58,
    discountPercent: 15,
    sizes: [
      { label: 'Single', price: 58 },
      { label: 'Agency', price: 116 },
      { label: 'Extend', price: 175 },
    ],
    colors: ['Lemons', 'Black', 'White'],
    images: [
      '/src/assets/images/digital_neon_theme_1797621596821.jpg',
      '/src/assets/images/digital_template_pack_1797621597304.jpg',
    ],
    description:
      'A blazing-fast dark-mode storefront theme engineered for creators and digital sellers. Features modular product grids, interactive checkout sheets, responsive hero carousels, and clean SEO markup.',
    deliveryNotes: DIGITAL_DELIVERY_NOTES,
    careInstructions: [
      'Complete theme source files with modular color tokens.',
      'Responsive desktop, tablet, and mobile layouts.',
      'Built-in checkout, cart drawer, and proof-upload workflow.',
      'Step-by-step setup guide and free update channel.',
    ],
    extraDescription:
      'Optimized for Core Web Vitals with minimal scripts, high-contrast typography, and ready-to-customize accent presets so your storefront launches in minutes.',
  },
  {
    id: 'dashboard-ui-template-kit',
    title: 'Dashboard UI Template Kit',
    slug: 'dashboard-ui-template-kit',
    productType: 'digital',
    optionLabel: 'Edition',
    colorLabel: 'Theme',
    careHeading: "What's Included:",
    categories: ['Templates'],
    basePrice: 44,
    discountPercent: 10,
    sizes: [
      { label: 'Figma', price: 44 },
      { label: 'React', price: 77 },
      { label: 'Bundle', price: 110 },
    ],
    colors: ['Lemons', 'Gray'],
    images: [
      '/src/assets/images/digital_template_pack_1797621597304.jpg',
      '/src/assets/images/digital_neon_theme_1797621596821.jpg',
    ],
    description:
      'Isometric analytics screens, dark graphite UI cards, tables, modals, and reusable chart components crafted for SaaS products, client portals, and internal dashboards.',
    deliveryNotes: DIGITAL_DELIVERY_NOTES,
    careInstructions: [
      '60+ production-ready dark and neutral interface screens.',
      'Auto-layout Figma components with variable tokens.',
      'Clean TypeScript & Tailwind CSS starter snippets in React/Bundle tiers.',
      'Commercial use license for client and personal projects.',
    ],
    extraDescription:
      'Every card, navigation rail, and data widget shares a unified spacing scale so designers and engineers can ship polished interfaces twice as fast.',
  },
  {
    id: 'creative-masterclass-course',
    title: 'Creative Masterclass Course',
    slug: 'creative-masterclass-course',
    productType: 'digital',
    optionLabel: 'Tier',
    colorLabel: 'Track',
    careHeading: "What's Included:",
    categories: ['Courses'],
    basePrice: 90,
    discountPercent: 12,
    sizes: [
      { label: 'Starter', price: 90 },
      { label: 'Pro', price: 147 },
      { label: 'Team', price: 283 },
    ],
    colors: ['Black', 'Lemons'],
    images: [
      '/src/assets/images/digital_course_bundle_1797621598623.jpg',
      '/src/assets/images/digital_template_pack_1797621597304.jpg',
    ],
    description:
      'A structured video and workbook program covering modern digital product design, brand systems, storefront conversion strategy, and shipping profitable online releases.',
    deliveryNotes: DIGITAL_DELIVERY_NOTES,
    careInstructions: [
      '32 HD video lessons organized into 6 practical modules.',
      'Downloadable project files, launch checklists, and pricing sheets.',
      'Real-world storefront teardown walkthroughs.',
      'Private access portal link unlocked immediately after verification.',
    ],
    extraDescription:
      'Built for independent designers, template authors, and developers turning creative craft into repeatable digital product revenue.',
  },
  {
    id: 'titanium-field-watch-ultra',
    title: 'Titanium Field Watch Ultra',
    slug: 'titanium-field-watch-ultra',
    productType: 'physical',
    optionLabel: 'Case',
    colorLabel: 'Finish',
    careHeading: 'Key Specifications:',
    categories: ['Watches'],
    basePrice: 358,
    discountPercent: 8,
    sizes: [
      { label: '41 mm', price: 358 },
      { label: '45 mm', price: 412 },
      { label: '49 mm', price: 488 },
    ],
    colors: ['Black', 'Gray', 'Lemons'],
    images: [
      '/src/assets/images/tech_smart_watch_1797621599327.jpg',
    ],
    description:
      'Aerospace-grade titanium smartwatch engineered with sapphire crystal glass, precision neon-accented crown, woven performance strap, and multi-day adaptive battery life.',
    deliveryNotes: PHYSICAL_DELIVERY_NOTES,
    careInstructions: [
      'Grade-5 brushed titanium chassis with 100m water resistance.',
      'Always-on high-nit LTPO OLED display with sapphire protection.',
      'Dual-frequency GPS, heart rate, and sleep recovery sensors.',
      'Magnetic fast charger included inside the matte box.',
    ],
    extraDescription:
      'Designed to move effortlessly from studio desk sessions to outdoor endurance workouts without sacrificing weight or readability.',
  },
  {
    id: 'obsidian-pro-phone-16',
    title: 'Obsidian Pro Phone 16',
    slug: 'obsidian-pro-phone-16',
    productType: 'physical',
    optionLabel: 'Storage',
    colorLabel: 'Finish',
    careHeading: 'Key Specifications:',
    categories: ['Phones'],
    basePrice: 1052,
    discountPercent: 5,
    sizes: [
      { label: '256 GB', price: 1052 },
      { label: '512 GB', price: 1210 },
      { label: '1 TB', price: 1420 },
    ],
    colors: ['Black', 'Gray', 'White'],
    images: [
      '/src/assets/images/tech_smartphone_pro_1797621598297.jpg',
    ],
    description:
      'Flagship matte obsidian titanium smartphone featuring a pro triple-lens optical array, 120Hz borderless OLED display, next-gen neural silicon, and all-day studio video endurance.',
    deliveryNotes: PHYSICAL_DELIVERY_NOTES,
    careInstructions: [
      '6.3-inch ProMotion OLED display with anti-reflective ceramic shield.',
      '48MP main, ultra-wide, and 5x optical telephoto camera system.',
      'Factory unlocked for global 5G bands and eSIM dual lines.',
      '1-year official hardware warranty and braided USB-C cable.',
    ],
    extraDescription:
      'Precision-milled matte rear glass resists fingerprints while delivering comfortable one-handed grip for mobile photography and daily creation.',
  },
  {
    id: 'studio-book-ultra-14',
    title: 'Studio Book Ultra 14',
    slug: 'studio-book-ultra-14',
    productType: 'physical',
    optionLabel: 'Storage',
    colorLabel: 'Finish',
    careHeading: 'Key Specifications:',
    categories: ['Laptops'],
    basePrice: 1612,
    discountPercent: 7,
    sizes: [
      { label: '512 GB', price: 1612 },
      { label: '1 TB', price: 1934 },
      { label: '2 TB', price: 2365 },
    ],
    colors: ['Black', 'Gray'],
    images: [
      '/src/assets/images/tech_laptop_ultra_1797621598917.jpg',
    ],
    description:
      'Ultra-thin space-black creator laptop packing desktop-class rendering speed, reference-calibrated mini-LED display, whisper-quiet thermals, and up to 18 hours of unplugged work.',
    deliveryNotes: PHYSICAL_DELIVERY_NOTES,
    careInstructions: [
      '14.2-inch Liquid Mini-LED 120Hz P3 wide-color display.',
      'CNC anodized matte aluminum unibody at just 1.45 kg.',
      'Three Thunderbolt 4 ports, HDMI, SDXC card slot, and MagSafe.',
      'Includes 96W GaN compact adapter and braided charging lead.',
    ],
    extraDescription:
      'Purpose-built for compiling large codebases, editing 4K timelines, designing UI systems, and running creative studio workflows on the move.',
  },
  {
    id: 'pulse-magsafe-charging-dock',
    title: 'Pulse MagSafe Charging Dock',
    slug: 'pulse-magsafe-charging-dock',
    productType: 'physical',
    optionLabel: 'Model',
    colorLabel: 'Finish',
    careHeading: 'Key Specifications:',
    categories: ['Accessories'],
    basePrice: 69,
    discountPercent: 0,
    sizes: [
      { label: 'Standard', price: 69 },
      { label: 'Pro 3in1', price: 119 },
    ],
    colors: ['Black', 'Lemons', 'White'],
    images: [
      '/src/assets/images/tech_accessory.svg',
    ],
    description:
      'Minimalist weighted aluminum 3-in-1 magnetic charging station that powers your phone, smartwatch, and wireless earbuds simultaneously with a subtle neon lime ambient status LED.',
    deliveryNotes: PHYSICAL_DELIVERY_NOTES,
    careInstructions: [
      'Qi2 certified 15W fast magnetic alignment charging puck.',
      'Integrated watch charging arm and recessed earbuds pad.',
      'Weighted anti-slip silicone base with concealed USB-C port.',
      'Includes braided 1.5m power cable (adapter included in Pro 3in1).',
    ],
    extraDescription:
      'Eliminates desk clutter with a sculpted dark studio silhouette that complements both desktop workstations and bedside setups.',
  },
];

export const FEATURED_PRODUCT_ID = 'neon-store-pro-theme';

export const POPULAR_PRODUCT_IDS = [
  'neon-store-pro-theme',
  'titanium-field-watch-ultra',
  'dashboard-ui-template-kit',
  'obsidian-pro-phone-16',
  'creative-masterclass-course',
  'studio-book-ultra-14',
  'pulse-magsafe-charging-dock',
];

export const ALL_CATEGORIES = [
  'All',
  'Themes',
  'Templates',
  'Courses',
  'Watches',
  'Phones',
  'Laptops',
  'Accessories',
];

export function getEffectivePrice(product: Product, sizeLabel?: string): {
  finalPrice: number;
  originalPrice: number;
  hasDiscount: boolean;
} {
  const matched = sizeLabel ? product.sizes.find((s) => s.label === sizeLabel) : undefined;
  const rawPrice = matched?.price ?? product.basePrice;
  if (product.discountPercent > 0) {
    const finalPrice = Math.round(rawPrice * (1 - product.discountPercent / 100));
    return { finalPrice, originalPrice: rawPrice, hasDiscount: true };
  }
  return { finalPrice: rawPrice, originalPrice: rawPrice, hasDiscount: false };
}

export function formatPrice(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}
