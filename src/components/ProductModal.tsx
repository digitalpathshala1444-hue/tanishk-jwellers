import { useEffect, useState } from 'react';
import { Heart, Phone, ShoppingBag, X } from 'lucide-react';
import { RATE_BY_PURITY, SHOWROOM_INFO } from '../data/catalog';
import type { JewelleryItem } from '../types/jewellery';
import { formatInr, getProductBreakdown } from '../utils/jewellery';
import { SafeImage } from './SafeImage';

interface ProductModalProps {
  product: JewelleryItem | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToBag: (product: JewelleryItem, variant: string) => void;
  onBookTryOn: (product: JewelleryItem) => void;
}

export function ProductModal({
  product,
  isSaved,
  onClose,
  onToggleWishlist,
  onAddToBag,
  onBookTryOn,
}: ProductModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] ?? 'Standard');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const breakdown = getProductBreakdown(product, RATE_BY_PURITY);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1816]/55 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-[920px] max-h-[90vh] overflow-y-auto bg-[#FAF9F6] border border-[#E2DBD0] grid grid-cols-1 md:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 z-10 w-10 h-10 flex items-center justify-center bg-[#FAF9F6]/90 hover:bg-white text-[#1E1816] rounded-full cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Left imagery */}
        <div className="md:col-span-6 bg-[#F3F0EA] flex items-center justify-center p-4 sm:p-6">
          <SafeImage
            src={product.imageUrl}
            alt={`${product.name} detail photograph`}
            className="w-full h-auto max-h-[420px] md:max-h-[520px] object-contain"
            fallbackLabel={product.name}
          />
        </div>

        {/* Right contiguous purchase module */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col">
          <p className="text-[12px] text-[#5E544F] tracking-[0.03em]">
            {product.collection}
            <span aria-hidden="true" className="mx-1.5 text-[#B08D57]">
              ·
            </span>
            SKU {product.sku}
          </p>

          <h2
            id="product-modal-title"
            className="mt-2 font-display text-[30px] font-semibold text-[#1E1816] leading-tight pr-8"
          >
            {product.name}
          </h2>

          <p className="mt-2 font-display text-[28px] font-semibold text-[#6B1424] tabular-nums">
            {formatInr(breakdown.totalPrice)}
            <span className="ml-2 font-sans text-[12px] font-normal text-[#5E544F]">
              incl. 3% GST
            </span>
          </p>

          <p className="mt-3 text-[14px] leading-relaxed text-[#5E544F]">{product.description}</p>

          {/* Specs */}
          <dl className="mt-5 py-4 border-y border-[#E5DFD5] grid grid-cols-2 gap-y-2.5 gap-x-4 text-[13px]">
            <div>
              <dt className="text-[#7D726C]">Metal Purity</dt>
              <dd className="font-medium text-[#1E1816]">{product.purity}</dd>
            </div>
            <div>
              <dt className="text-[#7D726C]">Net Weight</dt>
              <dd className="font-medium text-[#1E1816] tabular-nums">
                {product.netWeightGrams.toFixed(1)} g
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[#7D726C]">Stone &amp; Craftsmanship</dt>
              <dd className="font-medium text-[#1E1816]">{product.stoneDetail}</dd>
            </div>
          </dl>

          {/* Variant selector */}
          <div className="mt-5">
            <p className="text-[13px] font-medium text-[#1E1816] mb-2">Select Size / Variant</p>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((variant) => {
                const active = selectedVariant === variant;
                return (
                  <button
                    key={variant}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-3.5 py-2 text-[13px] font-medium border rounded-sm transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#6B1424] text-[#FAF9F6] border-[#6B1424]'
                        : 'bg-white text-[#1E1816] border-[#D8D0C3] hover:border-[#6B1424]'
                    }`}
                  >
                    {variant}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Transparent Price Breakdown */}
          <dl className="mt-5 bg-[#F3F0EA] p-4 space-y-1.5 text-[13px]">
            <div className="flex justify-between">
              <dt className="text-[#5E544F]">Metal Value</dt>
              <dd className="tabular-nums text-[#1E1816]">{formatInr(breakdown.metalValue)}</dd>
            </div>
            {breakdown.stoneValue > 0 && (
              <div className="flex justify-between">
                <dt className="text-[#5E544F]">Precious Stones / Polki</dt>
                <dd className="tabular-nums text-[#1E1816]">{formatInr(breakdown.stoneValue)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-[#5E544F]">Making Charges ({product.makingChargePercent}%)</dt>
              <dd className="tabular-nums text-[#1E1816]">{formatInr(breakdown.makingCharge)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#5E544F]">GST (3%)</dt>
              <dd className="tabular-nums text-[#1E1816]">{formatInr(breakdown.gstAmount)}</dd>
            </div>
          </dl>

          {/* Actions */}
          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onAddToBag(product, selectedVariant || product.variants[0]);
                onClose();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 text-[14px] font-medium text-[#FAF9F6] bg-[#6B1424] hover:bg-[#4F0E1A] rounded-sm transition-colors cursor-pointer min-h-[44px]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Add to Bag</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-pressed={isSaved}
              aria-label={isSaved ? 'Remove from saved wishlist' : 'Save to wishlist'}
              className="w-12 h-11 flex items-center justify-center border border-[#D4CCC0] hover:border-[#6B1424] rounded-sm transition-colors cursor-pointer"
            >
              <Heart
                className={`h-4 w-4 ${
                  isSaved ? 'fill-[#6B1424] text-[#6B1424]' : 'text-[#1E1816]'
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#5E544F]">
            <button
              type="button"
              onClick={() => {
                onBookTryOn(product);
                onClose();
              }}
              className="underline underline-offset-4 decoration-[#B08D57] hover:text-[#6B1424] cursor-pointer"
            >
              Reserve try-on at Sitapur showroom
            </button>
            <a
              href={SHOWROOM_INFO.phoneHref}
              className="inline-flex items-center gap-1 hover:text-[#6B1424] tabular-nums"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{SHOWROOM_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
