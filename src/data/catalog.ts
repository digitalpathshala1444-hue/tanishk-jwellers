import type { GoldRateRow, JewelleryCategory, JewelleryItem } from '../types/jewellery';

export const SHOWROOM_INFO = {
  brandName: 'Tanishq Jewellery',
  shortBrand: 'Tanishq',
  locationShort: 'Sitapur',
  addressLine1: 'Near NCC Chauraha, Vijaylakshmi Nagar',
  addressLine2: 'Sitapur, Uttar Pradesh 261001',
  phoneDisplay: '91344 144',
  phoneHref: 'tel:91344144',
  hoursWeekday: '11:00 AM – 8:30 PM',
  hoursSunday: '11:30 AM – 8:00 PM',
  landmark: 'Adjacent to NCC Chauraha, Vijaylakshmi Nagar Main Road',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=NCC+Chauraha+Vijaylakshmi+Nagar+Sitapur+Uttar+Pradesh',
};

export const CATEGORIES: JewelleryCategory[] = [
  'All',
  'Bridal',
  'Necklaces',
  'Bangles',
  'Earrings',
  'Rings',
];

export const HERO_IMAGE = '/src/assets/images/hero_tanishq_bridal_1798280850736.jpg';

export const GOLD_RATES: GoldRateRow[] = [
  {
    purity: '22KT Gold',
    label: 'BIS 916 Standard',
    ratePerGramInr: 7420,
    changeLabel: '+₹45 today',
    trend: 'up',
  },
  {
    purity: '24KT Gold',
    label: '999 Pure Coin / Bar',
    ratePerGramInr: 8095,
    changeLabel: '+₹50 today',
    trend: 'up',
  },
  {
    purity: '18KT Gold',
    label: 'Diamond Setting Grade',
    ratePerGramInr: 6070,
    changeLabel: '+₹35 today',
    trend: 'up',
  },
  {
    purity: '925 Silver',
    label: 'Sterling Silver',
    ratePerGramInr: 96,
    changeLabel: 'Unchanged',
    trend: 'flat',
  },
];

export const RATE_BY_PURITY: Record<GoldRateRow['purity'], number> = GOLD_RATES.reduce(
  (acc, row) => {
    acc[row.purity] = row.ratePerGramInr;
    return acc;
  },
  {} as Record<GoldRateRow['purity'], number>,
);

export const JEWELLERY_CATALOG: JewelleryItem[] = [
  {
    id: 'rajwada-polki-choker',
    sku: 'TSQ-STP-101',
    name: 'Rajwada Kundan Polki Choker',
    collection: 'Rivaah Bridal',
    category: 'Bridal',
    purity: '22KT Gold',
    netWeightGrams: 46.5,
    makingChargePercent: 18,
    stoneValueInr: 38000,
    stoneDetail: 'Uncut Polki, Ruby Drops & Freshwater Pearls',
    variants: ['15 in Collar', '16 in Standard', 'Adjustable Dori'],
    imageUrl: '/src/assets/images/product_necklace_kundan_1798280851344.jpg',
    description:
      'Hand-set antique Kundan polki choker finished in warm 22KT yellow gold with crimson ruby cabochon drops and hand-knotted pearl fringe.',
    tag: 'Signature Bridal',
    featuredOrder: 1,
  },
  {
    id: 'avadh-bridal-set',
    sku: 'TSQ-STP-102',
    name: 'Avadh Heirloom Bridal Set',
    collection: 'Rivaah Bridal',
    category: 'Bridal',
    purity: '22KT Gold',
    netWeightGrams: 68.0,
    makingChargePercent: 17,
    stoneValueInr: 54000,
    stoneDetail: 'Matching Choker & Chandelier Jhumkas',
    variants: ['Full Set (Necklace + Earrings)', 'Necklace Only'],
    imageUrl: '/src/assets/images/hero_tanishq_bridal_1798280850736.jpg',
    description:
      'Inspired by royal Awadhi silhouettes, this complete bridal ensemble pairs a pearl-trimmed polki collar with finely latticed gold jhumkas.',
    tag: 'Showroom Highlight',
    featuredOrder: 2,
  },
  {
    id: 'kamal-carved-kada',
    sku: 'TSQ-STP-103',
    name: 'Kamal Lotus Antique Kada Pair',
    collection: 'Heritage Gold',
    category: 'Bangles',
    purity: '22KT Gold',
    netWeightGrams: 34.2,
    makingChargePercent: 14,
    stoneValueInr: 0,
    stoneDetail: 'Pure Hand-Carved 22KT Gold Filigree',
    variants: ['Size 2.4', 'Size 2.6', 'Size 2.8'],
    imageUrl: '/src/assets/images/product_bangles_gold_1798280851448.jpg',
    description:
      'A pair of openable temple-style kada bangles sculpted with blooming lotus reliefs, deep antique matte polish, and secure screw clasps.',
    tag: 'In Stock',
    featuredOrder: 3,
  },
  {
    id: 'noor-pearl-jhumka',
    sku: 'TSQ-STP-104',
    name: 'Noor Emerald & Pearl Jhumkas',
    collection: 'Festive Edit',
    category: 'Earrings',
    purity: '22KT Gold',
    netWeightGrams: 16.8,
    makingChargePercent: 16,
    stoneValueInr: 14500,
    stoneDetail: 'Emerald Beads, Natural Pearls & Polki',
    variants: ['Standard Push Back', 'With Support Chain'],
    imageUrl: '/src/assets/images/product_earrings_jhumka_1798280851871.jpg',
    description:
      'Graceful dome jhumkas crowned with floral polki studs, articulated gold side chains, and cascading pearl-emerald drops for weddings and pujas.',
    featuredOrder: 4,
  },
  {
    id: 'celeste-halo-solitaire',
    sku: 'TSQ-STP-105',
    name: 'Celeste Pavé Halo Diamond Ring',
    collection: 'Aarambh Diamonds',
    category: 'Rings',
    purity: '18KT Gold',
    netWeightGrams: 4.8,
    makingChargePercent: 20,
    stoneValueInr: 112000,
    stoneDetail: '0.75 ct Center Solitaire · EF Color · VVS Clarity',
    variants: ['Ring Size 10', 'Ring Size 12', 'Ring Size 14'],
    imageUrl: '/src/assets/images/product_diamond_ring_1798280850306.jpg',
    description:
      'Dual-tone 18KT yellow gold band paired with a rose gold micro-pavé halo cradling a certified natural round brilliant solitaire diamond.',
    tag: 'Certified Diamond',
    featuredOrder: 5,
  },
  {
    id: 'lakshmi-temple-haram',
    sku: 'TSQ-STP-106',
    name: 'Suvarna Temple Coin Haram',
    collection: 'Heritage Gold',
    category: 'Necklaces',
    purity: '22KT Gold',
    netWeightGrams: 54.0,
    makingChargePercent: 16,
    stoneValueInr: 16000,
    stoneDetail: 'Deep Crimson Rubies & Uncut Accents',
    variants: ['22 in Mid Haram', '26 in Long Haram'],
    imageUrl: '/src/assets/images/product_bridal_haram_1798280849405.jpg',
    description:
      'Long Lakshmi kasu-style coin haram adorned with crimson petal-cut rubies and an intricately embossed peacock centerpiece.',
    featuredOrder: 6,
  },
];

export const APPOINTMENT_SLOTS = [
  '11:30 AM',
  '1:00 PM',
  '3:30 PM',
  '5:00 PM',
  '6:30 PM',
];

export const INTEREST_OPTIONS = [
  'Bridal Trousseau Consultation',
  '22KT Gold Jewellery',
  'Diamond & Solitaire Viewing',
  'Old Gold Exchange Valuation',
  'Custom Order / Gift Selection',
];
