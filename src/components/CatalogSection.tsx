import { Heart, Search, ShoppingBag, X } from 'lucide-react';
import { CATEGORIES, RATE_BY_PURITY } from '../data/catalog';
import type { JewelleryCategory, JewelleryItem, SortOption } from '../types/jewellery';
import { formatInr, getProductBreakdown } from '../utils/jewellery';
import { SafeImage } from './SafeImage';

interface CatalogSectionProps {
  products: JewelleryItem[];
  totalCount: number;
  selectedCategory: JewelleryCategory;
  searchQuery: string;
  sortOption: SortOption;
  wishlistOnly: boolean;
  wishlistIds: string[];
  onCategoryChange: (category: JewelleryCategory) => void;
  onSearchChange: (query: string) => void;
  onSortChange: (sort: SortOption) => void;
  onToggleWishlistOnly: () => void;
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (product: JewelleryItem) => void;
  onQuickAdd: (product: JewelleryItem) => void;
  onResetFilters: () => void;
}

export function CatalogSection({
  products,
  totalCount,
  selectedCategory,
  searchQuery,
  sortOption,
  wishlistOnly,
  wishlistIds,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onToggleWishlistOnly,
  onToggleWishlist,
  onOpenProduct,
  onQuickAdd,
  onResetFilters,
}: CatalogSectionProps) {
  const wishlistSet = new Set(wishlistIds);

  return (
    <section id="collections" className="py-16 lg:py-20 bg-[#FAF9F6] border-b border-[#E5DFD5]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[13px] font-medium text-[#6B1424] tracking-[0.04em] mb-2">
              Curated Showcase
            </p>
            <h2
              className="font-display font-semibold text-[#1E1816] leading-[1.12]"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
            >
              Featured Showroom Collection
            </h2>
          </div>
          <p className="text-[13px] text-[#5E544F] tabular-nums">
            Showing {products.length} of {totalCount} pieces · Prices include making &amp; 3% GST
          </p>
        </div>

        {/* Interactive Filter & Search Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-[#E5DFD5]">
          {/* Segmented category buttons */}
          <div
            role="tablist"
            aria-label="Jewellery categories"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(category)}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                    active
                      ? 'bg-[#6B1424] text-[#FAF9F6]'
                      : 'text-[#5E544F] hover:text-[#1E1816] hover:bg-[#F3F0EA]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search, sort & saved filter */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
            <div className="relative flex-1 sm:w-56">
              <label htmlFor="catalog-search" className="sr-only">
                Search jewellery
              </label>
              <Search
                className="h-4 w-4 text-[#7D726C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search Kundan, jhumka..."
                className="w-full h-10 pl-9 pr-8 text-[13px] bg-white border border-[#DED7CC] rounded-sm text-[#1E1816] placeholder:text-[#8A7F78] focus:border-[#6B1424] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7D726C] hover:text-[#1E1816] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="shrink-0">
              <label htmlFor="catalog-sort" className="sr-only">
                Sort jewellery
              </label>
              <select
                id="catalog-sort"
                value={sortOption}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="h-10 px-3 text-[13px] bg-white border border-[#DED7CC] rounded-sm text-[#1E1816] focus:border-[#6B1424] focus:outline-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="weight-desc">Weight: Heaviest First</option>
              </select>
            </div>

            <button
              type="button"
              onClick={onToggleWishlistOnly}
              aria-pressed={wishlistOnly}
              className={`inline-flex items-center gap-1.5 h-10 px-3.5 text-[13px] font-medium border rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                wishlistOnly
                  ? 'bg-[#6B1424] text-[#FAF9F6] border-[#6B1424]'
                  : 'bg-white text-[#1E1816] border-[#DED7CC] hover:border-[#6B1424]'
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${wishlistOnly ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span className="tabular-nums">Saved ({wishlistIds.length})</span>
            </button>
          </div>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-2xl font-semibold text-[#1E1816]">
              No jewellery pieces match your current filter
            </p>
            <p className="mt-2 text-[14px] text-[#5E544F]">
              Try clearing your search term or switching back to all collections.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 px-5 py-2.5 text-[13px] font-medium text-[#FAF9F6] bg-[#6B1424] hover:bg-[#4F0E1A] rounded-sm transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-11">
            {products.map((product) => {
              const breakdown = getProductBreakdown(product, RATE_BY_PURITY);
              const isSaved = wishlistSet.has(product.id);

              return (
                <article
                  key={product.id}
                  className="group flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* 4:3 Uniform Studio Backdrop */}
                  <div className="relative bg-[#F3F0EA] aspect-[4/3] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="block w-full h-full text-left cursor-pointer focus-visible:outline-offset-[-2px]"
                      aria-label={`View details for ${product.name}`}
                    >
                      <SafeImage
                        src={product.imageUrl}
                        alt={`${product.name} — ${product.purity}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        fallbackLabel={product.name}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-pressed={isSaved}
                      aria-label={
                        isSaved
                          ? `Remove ${product.name} from saved`
                          : `Save ${product.name} to wishlist`
                      }
                      className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center bg-[#FAF9F6]/92 hover:bg-[#FAF9F6] text-[#1E1816] rounded-full transition-colors cursor-pointer"
                    >
                      <Heart
                        className={`h-4 w-4 stroke-[1.75] ${
                          isSaved ? 'fill-[#6B1424] text-[#6B1424]' : 'text-[#1E1816]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Clean unboxed metadata & aligned price row */}
                  <div className="pt-4 flex flex-col flex-1">
                    <p className="text-[12px] text-[#5E544F] tracking-[0.02em]">
                      {product.collection}
                      <span aria-hidden="true" className="mx-1.5 text-[#B08D57]">
                        ·
                      </span>
                      {product.purity}
                      <span aria-hidden="true" className="mx-1.5 text-[#B08D57]">
                        ·
                      </span>
                      <span className="tabular-nums">{product.netWeightGrams.toFixed(1)} g</span>
                    </p>

                    <h3 className="mt-1.5 font-display text-[23px] font-semibold text-[#1E1816] leading-snug">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product)}
                        className="text-left hover:text-[#6B1424] transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </h3>

                    <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-b border-[#E5DFD5] pb-4">
                      <div>
                        <p className="text-[16px] font-semibold text-[#1E1816] tabular-nums">
                          {formatInr(breakdown.totalPrice)}
                        </p>
                        <p className="text-[12px] text-[#6E635D]">
                          {product.tag ? product.tag : 'Estimated incl. GST'}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        aria-label={`Add ${product.name} to bag`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-[#6B1424] border border-[#6B1424]/40 hover:bg-[#6B1424] hover:text-[#FAF9F6] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
