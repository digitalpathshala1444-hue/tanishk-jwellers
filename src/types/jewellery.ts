export type JewelleryCategory =
  | 'All'
  | 'Bridal'
  | 'Necklaces'
  | 'Bangles'
  | 'Earrings'
  | 'Rings';

export type MetalPurity = '22KT Gold' | '18KT Gold' | '24KT Gold' | '925 Silver';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'weight-desc';

export type FulfillmentMode = 'pickup' | 'delivery';

export interface JewelleryItem {
  id: string;
  sku: string;
  name: string;
  collection: string;
  category: Exclude<JewelleryCategory, 'All'>;
  purity: MetalPurity;
  netWeightGrams: number;
  makingChargePercent: number;
  stoneValueInr: number;
  stoneDetail: string;
  variants: string[];
  imageUrl: string;
  description: string;
  tag?: string;
  featuredOrder: number;
}

export interface GoldRateRow {
  purity: MetalPurity;
  label: string;
  ratePerGramInr: number;
  changeLabel: string;
  trend: 'up' | 'down' | 'flat';
}

export interface PriceBreakdown {
  metalValue: number;
  stoneValue: number;
  makingCharge: number;
  subtotal: number;
  gstAmount: number;
  totalPrice: number;
}

export interface BagItem {
  productId: string;
  variant: string;
  quantity: number;
}

export interface BagTotals {
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  gstAmount: number;
  grandTotal: number;
}

export interface AppointmentInput {
  fullName: string;
  phone: string;
  date: string;
  slot: string;
  interest: string;
  notes: string;
}

export interface AppointmentRecord extends AppointmentInput {
  id: string;
  createdAt: string;
}

export interface CheckoutInput {
  fullName: string;
  phone: string;
  fulfillment: FulfillmentMode;
  address: string;
  pincode: string;
  paymentMethod: 'Showroom Pay' | 'Cash on Delivery';
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  fulfillment: FulfillmentMode;
  address: string;
  pincode: string;
  paymentMethod: 'Showroom Pay' | 'Cash on Delivery';
  items: Array<{
    name: string;
    variant: string;
    quantity: number;
    unitTotal: number;
  }>;
  subtotal: number;
  gstAmount: number;
  deliveryFee: number;
  grandTotal: number;
}
