import type {
  AppointmentInput,
  BagItem,
  BagTotals,
  CheckoutInput,
  FulfillmentMode,
  JewelleryCategory,
  JewelleryItem,
  MetalPurity,
  PriceBreakdown,
  SortOption,
} from '../types/jewellery';

export const GST_RATE = 0.03;
export const INSURED_DELIVERY_FEE = 450;
export const FREE_DELIVERY_THRESHOLD = 100000;

export function formatInr(amount: number): string {
  const rounded = Math.round(Number.isFinite(amount) ? amount : 0);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(rounded);
}

export function calculatePriceBreakdown(
  netWeightGrams: number,
  ratePerGram: number,
  makingChargePercent: number,
  stoneValueInr = 0,
): PriceBreakdown {
  const safeWeight = Math.max(0, netWeightGrams);
  const safeRate = Math.max(0, ratePerGram);
  const safeMakingPct = Math.max(0, makingChargePercent);
  const safeStone = Math.max(0, stoneValueInr);

  const metalValue = Math.round(safeWeight * safeRate);
  const makingCharge = Math.round((metalValue * safeMakingPct) / 100);
  const subtotal = metalValue + safeStone + makingCharge;
  const gstAmount = Math.round(subtotal * GST_RATE);
  const totalPrice = subtotal + gstAmount;

  return {
    metalValue,
    stoneValue: Math.round(safeStone),
    makingCharge,
    subtotal,
    gstAmount,
    totalPrice,
  };
}

export function getProductBreakdown(
  item: JewelleryItem,
  rateByPurity: Record<MetalPurity, number>,
): PriceBreakdown {
  const rate = rateByPurity[item.purity] ?? 0;
  return calculatePriceBreakdown(
    item.netWeightGrams,
    rate,
    item.makingChargePercent,
    item.stoneValueInr,
  );
}

export function calculateBagTotals(
  bag: BagItem[],
  catalog: JewelleryItem[],
  rateByPurity: Record<MetalPurity, number>,
  fulfillment: FulfillmentMode,
): BagTotals {
  const itemMap = new Map(catalog.map((item) => [item.id, item]));
  let itemCount = 0;
  let subtotal = 0;

  for (const entry of bag) {
    const product = itemMap.get(entry.productId);
    if (!product || entry.quantity <= 0) continue;
    const breakdown = getProductBreakdown(product, rateByPurity);
    itemCount += entry.quantity;
    subtotal += breakdown.subtotal * entry.quantity;
  }

  const deliveryFee =
    itemCount === 0 || fulfillment === 'pickup' || subtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : INSURED_DELIVERY_FEE;

  const gstAmount = Math.round(subtotal * GST_RATE);
  const grandTotal = subtotal + gstAmount + deliveryFee;

  return {
    itemCount,
    subtotal,
    deliveryFee,
    gstAmount,
    grandTotal,
  };
}

export function filterAndSortProducts(
  catalog: JewelleryItem[],
  options: {
    category: JewelleryCategory;
    query: string;
    sort: SortOption;
    wishlistOnly: boolean;
    wishlistIds: string[];
    rateByPurity: Record<MetalPurity, number>;
  },
): JewelleryItem[] {
  const normalizedQuery = options.query.trim().toLowerCase();
  const wishlistSet = new Set(options.wishlistIds);

  const filtered = catalog.filter((item) => {
    if (options.category !== 'All' && item.category !== options.category) {
      return false;
    }
    if (options.wishlistOnly && !wishlistSet.has(item.id)) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = [
        item.name,
        item.collection,
        item.category,
        item.purity,
        item.stoneDetail,
        item.sku,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (options.sort) {
      case 'price-asc':
        return (
          getProductBreakdown(a, options.rateByPurity).totalPrice -
          getProductBreakdown(b, options.rateByPurity).totalPrice
        );
      case 'price-desc':
        return (
          getProductBreakdown(b, options.rateByPurity).totalPrice -
          getProductBreakdown(a, options.rateByPurity).totalPrice
        );
      case 'weight-desc':
        return b.netWeightGrams - a.netWeightGrams;
      case 'featured':
      default:
        return a.featuredOrder - b.featuredOrder;
    }
  });

  return sorted;
}

export function validateBookingForm(input: AppointmentInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const digits = input.phone.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 12) {
    errors.phone = 'Enter a valid phone number (8 to 12 digits).';
  }
  if (!input.date.trim()) {
    errors.date = 'Please select a preferred visit date.';
  }
  if (!input.slot.trim()) {
    errors.slot = 'Please select a time slot.';
  }
  return errors;
}

export function validateCheckoutForm(input: CheckoutInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const digits = input.phone.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 12) {
    errors.phone = 'Enter a valid contact number (8 to 12 digits).';
  }
  if (input.fulfillment === 'delivery') {
    if (!input.address.trim() || input.address.trim().length < 8) {
      errors.address = 'Please enter your full delivery address in or near Sitapur.';
    }
    if (!/^\d{6}$/.test(input.pincode.trim())) {
      errors.pincode = 'Enter a valid 6-digit PIN code (e.g. 261001).';
    }
  }
  return errors;
}

export function generateReferenceId(prefix: string, seed: number): string {
  const suffix = String(Math.abs(Math.floor(seed)) % 9000 + 1000);
  return `${prefix}-${suffix}`;
}
