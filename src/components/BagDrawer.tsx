import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { JEWELLERY_CATALOG, RATE_BY_PURITY, SHOWROOM_INFO } from '../data/catalog';
import type { BagItem, CheckoutInput, FulfillmentMode, OrderRecord } from '../types/jewellery';
import {
  calculateBagTotals,
  formatInr,
  generateReferenceId,
  getProductBreakdown,
  validateCheckoutForm,
} from '../utils/jewellery';
import { SafeImage } from './SafeImage';

interface BagDrawerProps {
  open: boolean;
  bag: BagItem[];
  recentOrder: OrderRecord | null;
  onClose: () => void;
  onUpdateQuantity: (productId: string, variant: string, delta: number) => void;
  onRemoveItem: (productId: string, variant: string) => void;
  onCompleteOrder: (order: OrderRecord) => void;
  onClearReceipt: () => void;
}

export function BagDrawer({
  open,
  bag,
  recentOrder,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCompleteOrder,
  onClearReceipt,
}: BagDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'receipt'>('bag');
  const [fulfillment, setFulfillment] = useState<FulfillmentMode>('pickup');
  const [checkout, setCheckout] = useState<CheckoutInput>({
    fullName: '',
    phone: '',
    fulfillment: 'pickup',
    address: '',
    pincode: '',
    paymentMethod: 'Showroom Pay',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    if (recentOrder && bag.length === 0) {
      setStep('receipt');
    } else if (bag.length > 0 && step === 'receipt') {
      setStep('bag');
    }
  }, [open, bag.length, recentOrder, step]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const catalogMap = new Map(JEWELLERY_CATALOG.map((item) => [item.id, item]));
  const totals = calculateBagTotals(bag, JEWELLERY_CATALOG, RATE_BY_PURITY, fulfillment);

  const handleFulfillmentChange = (mode: FulfillmentMode) => {
    setFulfillment(mode);
    setCheckout((prev) => ({
      ...prev,
      fulfillment: mode,
      paymentMethod: mode === 'pickup' ? 'Showroom Pay' : 'Cash on Delivery',
    }));
  };

  const handleCheckoutSubmit = (event: FormEvent) => {
    event.preventDefault();
    const payload: CheckoutInput = { ...checkout, fulfillment };
    const validationErrors = validateCheckoutForm(payload);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const orderItems = bag
      .map((entry) => {
        const product = catalogMap.get(entry.productId);
        if (!product) return null;
        const unitTotal = getProductBreakdown(product, RATE_BY_PURITY).totalPrice;
        return {
          name: product.name,
          variant: entry.variant,
          quantity: entry.quantity,
          unitTotal,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    const record: OrderRecord = {
      id: generateReferenceId('TSQ', Date.now() % 100000),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      customerName: payload.fullName.trim(),
      phone: payload.phone.trim(),
      fulfillment,
      address: payload.address.trim(),
      pincode: payload.pincode.trim(),
      paymentMethod: payload.paymentMethod,
      items: orderItems,
      subtotal: totals.subtotal,
      gstAmount: totals.gstAmount,
      deliveryFee: totals.deliveryFee,
      grandTotal: totals.grandTotal,
    };

    onCompleteOrder(record);
    setErrors({});
    setStep('receipt');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1E1816]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[460px] h-full bg-[#FAF9F6] border-l border-[#E2DBD0] flex flex-col">
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#E5DFD5] flex items-center justify-between">
          <div>
            <h2 className="font-display text-[26px] font-semibold text-[#1E1816] leading-none">
              {step === 'checkout'
                ? 'Reserve / Checkout'
                : step === 'receipt'
                  ? 'Order Confirmed'
                  : `Your Bag (${totals.itemCount})`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-10 h-10 flex items-center justify-center text-[#1E1816] hover:text-[#6B1424] rounded-sm cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'receipt' && recentOrder ? (
            <div className="space-y-5">
              <div className="p-5 bg-[#F3F0EA] border border-[#B08D57]">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-6 w-6 text-[#6B1424] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[12px] font-medium text-[#6B1424]">Demo Order Receipt</p>
                    <h3 className="font-display text-[24px] font-semibold text-[#1E1816] tabular-nums">
                      {recentOrder.id}
                    </h3>
                    <p className="text-[13px] text-[#5E544F] mt-1">
                      Thank you, {recentOrder.customerName}. Your request is saved for{' '}
                      {recentOrder.fulfillment === 'pickup'
                        ? `pickup at ${SHOWROOM_INFO.addressLine1}, Sitapur`
                        : `insured delivery to PIN ${recentOrder.pincode}`}
                      .
                    </p>
                  </div>
                </div>
              </div>

              <ul className="divide-y divide-[#E5DFD5] text-[14px]">
                {recentOrder.items.map((item, index) => (
                  <li key={`${item.name}-${index}`} className="py-3 flex justify-between gap-4">
                    <div>
                      <p className="font-medium text-[#1E1816]">{item.name}</p>
                      <p className="text-[12px] text-[#5E544F] tabular-nums">
                        {item.variant} · Qty {item.quantity}
                      </p>
                    </div>
                    <p className="font-medium text-[#1E1816] tabular-nums whitespace-nowrap">
                      {formatInr(item.unitTotal * item.quantity)}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-[#E5DFD5] flex justify-between items-baseline">
                <span className="text-[14px] font-medium text-[#1E1816]">Total ({recentOrder.paymentMethod})</span>
                <span className="font-display text-[26px] font-semibold text-[#6B1424] tabular-nums">
                  {formatInr(recentOrder.grandTotal)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClearReceipt();
                  setStep('bag');
                  onClose();
                }}
                className="w-full py-3 text-[14px] font-medium text-[#FAF9F6] bg-[#6B1424] hover:bg-[#4F0E1A] rounded-sm transition-colors cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          ) : bag.length === 0 ? (
            <div className="py-20 text-center">
              <ShoppingBag
                className="h-10 w-10 text-[#B08D57] mx-auto mb-3 stroke-[1.25]"
                aria-hidden="true"
              />
              <p className="font-display text-[24px] font-semibold text-[#1E1816]">
                Your bag is empty
              </p>
              <p className="mt-2 text-[14px] text-[#5E544F] max-w-[28ch] mx-auto">
                Add pieces from our Sitapur showroom collection to reserve for try-on or order.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-5 py-2.5 text-[13px] font-medium text-[#FAF9F6] bg-[#6B1424] hover:bg-[#4F0E1A] rounded-sm transition-colors cursor-pointer"
              >
                Browse Collections
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-2 gap-2 p-1 bg-[#F3F0EA] rounded-sm">
                <button
                  type="button"
                  onClick={() => handleFulfillmentChange('pickup')}
                  className={`py-2 text-[13px] font-medium rounded-sm transition-colors cursor-pointer ${
                    fulfillment === 'pickup'
                      ? 'bg-[#FAF9F6] text-[#6B1424]'
                      : 'text-[#5E544F] hover:text-[#1E1816]'
                  }`}
                >
                  Showroom Pickup
                </button>
                <button
                  type="button"
                  onClick={() => handleFulfillmentChange('delivery')}
                  className={`py-2 text-[13px] font-medium rounded-sm transition-colors cursor-pointer ${
                    fulfillment === 'delivery'
                      ? 'bg-[#FAF9F6] text-[#6B1424]'
                      : 'text-[#5E544F] hover:text-[#1E1816]'
                  }`}
                >
                  Home Delivery
                </button>
              </div>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-[13px] font-medium text-[#1E1816] mb-1"
                >
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={checkout.fullName}
                  onChange={(e) => setCheckout((prev) => ({ ...prev, fullName: e.target.value }))}
                  placeholder="Enter your full name"
                  className="w-full h-11 px-3 text-[14px] bg-white border border-[#DED7CC] rounded-sm focus:border-[#6B1424] focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1 text-[12px] text-[#9A1B2F]">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-[13px] font-medium text-[#1E1816] mb-1"
                >
                  Contact Phone Number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={checkout.phone}
                  onChange={(e) => setCheckout((prev) => ({ ...prev, phone: e.target.value }))}
                  placeholder="e.g. 91344 144"
                  className="w-full h-11 px-3 text-[14px] bg-white border border-[#DED7CC] rounded-sm focus:border-[#6B1424] focus:outline-none tabular-nums"
                />
                {errors.phone && (
                  <p className="mt-1 text-[12px] text-[#9A1B2F]">{errors.phone}</p>
                )}
              </div>

              {fulfillment === 'delivery' ? (
                <>
                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-[13px] font-medium text-[#1E1816] mb-1"
                    >
                      Delivery Address
                    </label>
                    <textarea
                      id="checkout-address"
                      rows={2}
                      value={checkout.address}
                      onChange={(e) =>
                        setCheckout((prev) => ({ ...prev, address: e.target.value }))
                      }
                      placeholder="House / street, Vijaylakshmi Nagar, Sitapur"
                      className="w-full px-3 py-2 text-[14px] bg-white border border-[#DED7CC] rounded-sm focus:border-[#6B1424] focus:outline-none resize-none"
                    />
                    {errors.address && (
                      <p className="mt-1 text-[12px] text-[#9A1B2F]">{errors.address}</p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-pincode"
                      className="block text-[13px] font-medium text-[#1E1816] mb-1"
                    >
                      PIN Code
                    </label>
                    <input
                      id="checkout-pincode"
                      type="text"
                      maxLength={6}
                      value={checkout.pincode}
                      onChange={(e) =>
                        setCheckout((prev) => ({
                          ...prev,
                          pincode: e.target.value.replace(/\D/g, ''),
                        }))
                      }
                      placeholder="261001"
                      className="w-full h-11 px-3 text-[14px] bg-white border border-[#DED7CC] rounded-sm focus:border-[#6B1424] focus:outline-none tabular-nums"
                    />
                    {errors.pincode && (
                      <p className="mt-1 text-[12px] text-[#9A1B2F]">{errors.pincode}</p>
                    )}
                  </div>
                </>
              ) : (
                <div className="p-3.5 bg-[#F3F0EA] text-[13px] text-[#5E544F] leading-relaxed">
                  Collect and pay in person at <strong className="text-[#1E1816]">Tanishq Jewellery</strong>,{' '}
                  {SHOWROOM_INFO.addressLine1}, Sitapur. Questions? Call{' '}
                  <span className="tabular-nums font-medium text-[#1E1816]">
                    {SHOWROOM_INFO.phoneDisplay}
                  </span>
                  .
                </div>
              )}
            </form>
          ) : (
            <ul className="divide-y divide-[#E5DFD5]">
              {bag.map((entry) => {
                const product = catalogMap.get(entry.productId);
                if (!product) return null;
                const breakdown = getProductBreakdown(product, RATE_BY_PURITY);

                return (
                  <li key={`${entry.productId}-${entry.variant}`} className="py-4 flex gap-4">
                    <div className="w-20 h-20 bg-[#F3F0EA] shrink-0 overflow-hidden">
                      <SafeImage
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        fallbackLabel={product.name}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-[19px] font-semibold text-[#1E1816] leading-snug truncate">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(entry.productId, entry.variant)}
                          aria-label={`Remove ${product.name} from bag`}
                          className="text-[#7D726C] hover:text-[#6B1424] cursor-pointer p-1"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-[12px] text-[#5E544F]">
                        {entry.variant} · {product.purity}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#D8D0C3] rounded-sm">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(entry.productId, entry.variant, -1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#1E1816] hover:bg-[#F3F0EA] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center text-[13px] font-medium tabular-nums">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(entry.productId, entry.variant, 1)}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#1E1816] hover:bg-[#F3F0EA] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="text-[14px] font-semibold text-[#1E1816] tabular-nums">
                          {formatInr(breakdown.totalPrice * entry.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {bag.length > 0 && step !== 'receipt' && (
          <div className="px-6 py-5 border-t border-[#E5DFD5] bg-[#FAF9F6] space-y-4">
            <dl className="space-y-1.5 text-[13px]">
              <div className="flex justify-between">
                <dt className="text-[#5E544F]">Subtotal (metal, stones &amp; making)</dt>
                <dd className="tabular-nums font-medium text-[#1E1816]">
                  {formatInr(totals.subtotal)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5E544F]">GST (3%)</dt>
                <dd className="tabular-nums font-medium text-[#1E1816]">
                  {formatInr(totals.gstAmount)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5E544F]">
                  {fulfillment === 'pickup' ? 'Showroom Pickup' : 'Insured Delivery'}
                </dt>
                <dd className="tabular-nums font-medium text-[#1E1816]">
                  {totals.deliveryFee === 0 ? 'Free' : formatInr(totals.deliveryFee)}
                </dd>
              </div>
              <div className="pt-2.5 border-t border-[#E5DFD5] flex justify-between items-baseline">
                <dt className="text-[14px] font-semibold text-[#1E1816]">Grand Total</dt>
                <dd
                  data-testid="bag-grand-total"
                  className="font-display text-[26px] font-semibold text-[#6B1424] tabular-nums leading-none"
                >
                  {formatInr(totals.grandTotal)}
                </dd>
              </div>
            </dl>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3.5 text-[14px] font-medium text-[#FAF9F6] bg-[#6B1424] hover:bg-[#4F0E1A] rounded-sm transition-colors cursor-pointer min-h-[44px]"
              >
                Proceed to Reserve / Checkout
              </button>
            ) : (
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-4 py-3.5 text-[13px] font-medium text-[#1E1816] border border-[#D4CCC0] hover:border-[#6B1424] rounded-sm cursor-pointer min-h-[44px]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 py-3.5 text-[14px] font-medium text-[#FAF9F6] bg-[#6B1424] hover:bg-[#4F0E1A] rounded-sm transition-colors cursor-pointer min-h-[44px]"
                >
                  Confirm Demo Order
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
