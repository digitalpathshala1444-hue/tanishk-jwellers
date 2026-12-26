import test from 'node:test';
import assert from 'node:assert/strict';
import { JEWELLERY_CATALOG, RATE_BY_PURITY } from '../data/catalog';
import {
  calculateBagTotals,
  calculatePriceBreakdown,
  filterAndSortProducts,
  formatInr,
  generateReferenceId,
  validateBookingForm,
  validateCheckoutForm,
} from './jewellery';

test('calculatePriceBreakdown computes metal, making charge, stone, and 3% GST accurately', () => {
  const result = calculatePriceBreakdown(10, 7420, 15, 5000);
  assert.equal(result.metalValue, 74200);
  assert.equal(result.makingCharge, 11130);
  assert.equal(result.stoneValue, 5000);
  assert.equal(result.subtotal, 90330);
  assert.equal(result.gstAmount, Math.round(90330 * 0.03));
  assert.equal(result.totalPrice, 90330 + Math.round(90330 * 0.03));
});

test('calculatePriceBreakdown handles zero and negative guards safely', () => {
  const result = calculatePriceBreakdown(-5, 7000, -10, -200);
  assert.equal(result.metalValue, 0);
  assert.equal(result.makingCharge, 0);
  assert.equal(result.stoneValue, 0);
  assert.equal(result.totalPrice, 0);
});

test('calculateBagTotals gives free pickup and waives delivery fee above threshold', () => {
  const pickupTotals = calculateBagTotals(
    [{ productId: 'noor-pearl-jhumka', variant: 'Standard Push Back', quantity: 1 }],
    JEWELLERY_CATALOG,
    RATE_BY_PURITY,
    'pickup',
  );
  assert.equal(pickupTotals.itemCount, 1);
  assert.equal(pickupTotals.deliveryFee, 0);

  const highValueDelivery = calculateBagTotals(
    [{ productId: 'rajwada-polki-choker', variant: '16 in Standard', quantity: 1 }],
    JEWELLERY_CATALOG,
    RATE_BY_PURITY,
    'delivery',
  );
  assert.equal(highValueDelivery.deliveryFee, 0);
  assert.equal(
    highValueDelivery.grandTotal,
    highValueDelivery.subtotal + highValueDelivery.gstAmount,
  );
});

test('filterAndSortProducts filters by category, search query, and wishlist', () => {
  const bridal = filterAndSortProducts(JEWELLERY_CATALOG, {
    category: 'Bridal',
    query: '',
    sort: 'featured',
    wishlistOnly: false,
    wishlistIds: [],
    rateByPurity: RATE_BY_PURITY,
  });
  assert.equal(bridal.length, 2);

  const searchKundan = filterAndSortProducts(JEWELLERY_CATALOG, {
    category: 'All',
    query: 'kundan',
    sort: 'featured',
    wishlistOnly: false,
    wishlistIds: [],
    rateByPurity: RATE_BY_PURITY,
  });
  assert.equal(searchKundan.length, 1);
  assert.equal(searchKundan[0].id, 'rajwada-polki-choker');

  const wishlistOnly = filterAndSortProducts(JEWELLERY_CATALOG, {
    category: 'All',
    query: '',
    sort: 'price-asc',
    wishlistOnly: true,
    wishlistIds: ['celeste-halo-solitaire', 'noor-pearl-jhumka'],
    rateByPurity: RATE_BY_PURITY,
  });
  assert.equal(wishlistOnly.length, 2);
  assert.equal(wishlistOnly[0].id, 'celeste-halo-solitaire');
});

test('validateBookingForm catches missing fields and accepts valid Sitapur booking', () => {
  const invalid = validateBookingForm({
    fullName: 'A',
    phone: '123',
    date: '',
    slot: '',
    interest: 'Bridal',
    notes: '',
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.phone);
  assert.ok(invalid.date);
  assert.ok(invalid.slot);

  const valid = validateBookingForm({
    fullName: 'Priya Verma',
    phone: '91344 144',
    date: '2026-12-28',
    slot: '5:00 PM',
    interest: 'Bridal Trousseau Consultation',
    notes: '',
  });
  assert.equal(Object.keys(valid).length, 0);
});

test('validateCheckoutForm validates address and PIN code only for delivery mode', () => {
  const pickupErrors = validateCheckoutForm({
    fullName: 'Rohan Shukla',
    phone: '91344 144',
    fulfillment: 'pickup',
    address: '',
    pincode: '',
    paymentMethod: 'Showroom Pay',
  });
  assert.equal(Object.keys(pickupErrors).length, 0);

  const deliveryErrors = validateCheckoutForm({
    fullName: 'Rohan Shukla',
    phone: '91344 144',
    fulfillment: 'delivery',
    address: 'Short',
    pincode: '261',
    paymentMethod: 'Cash on Delivery',
  });
  assert.ok(deliveryErrors.address);
  assert.ok(deliveryErrors.pincode);
});

test('formatInr and generateReferenceId output clean Indian currency and IDs', () => {
  assert.equal(formatInr(125000), '₹1,25,000');
  assert.match(generateReferenceId('TSQ', 42), /^TSQ-\d{4}$/);
});
