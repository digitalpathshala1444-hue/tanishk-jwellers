import { useEffect, useMemo, useRef, useState } from 'react';
import { BagDrawer } from './components/BagDrawer';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { GoldRateSection } from './components/GoldRateSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductModal } from './components/ProductModal';
import { ShowroomSection } from './components/ShowroomSection';
import { JEWELLERY_CATALOG, RATE_BY_PURITY, SHOWROOM_INFO } from './data/catalog';
import type {
  AppointmentRecord,
  BagItem,
  JewelleryCategory,
  JewelleryItem,
  OrderRecord,
  SortOption,
} from './types/jewellery';
import { filterAndSortProducts } from './utils/jewellery';

const STORAGE_KEYS = {
  bag: 'tanishq_sitapur_bag_v1',
  wishlist: 'tanishq_sitapur_wishlist_v1',
  appointments: 'tanishq_sitapur_appointments_v1',
  order: 'tanishq_sitapur_last_order_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<JewelleryCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [wishlistOnly, setWishlistOnly] = useState(false);

  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, []),
  );
  const [bag, setBag] = useState<BagItem[]>(() => readStorage<BagItem[]>(STORAGE_KEYS.bag, []));
  const [appointments, setAppointments] = useState<AppointmentRecord[]>(() =>
    readStorage<AppointmentRecord[]>(STORAGE_KEYS.appointments, []),
  );
  const [recentOrder, setRecentOrder] = useState<OrderRecord | null>(() =>
    readStorage<OrderRecord | null>(STORAGE_KEYS.order, null),
  );

  const [activeProduct, setActiveProduct] = useState<JewelleryItem | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [preselectedInterest, setPreselectedInterest] = useState('Bridal Trousseau Consultation');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(bag));
  }, [bag]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.appointments, JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    if (recentOrder) {
      window.localStorage.setItem(STORAGE_KEYS.order, JSON.stringify(recentOrder));
    } else {
      window.localStorage.removeItem(STORAGE_KEYS.order);
    }
  }, [recentOrder]);

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(JEWELLERY_CATALOG, {
        category: selectedCategory,
        query: searchQuery,
        sort: sortOption,
        wishlistOnly,
        wishlistIds,
        rateByPurity: RATE_BY_PURITY,
      }),
    [selectedCategory, searchQuery, sortOption, wishlistOnly, wishlistIds],
  );

  const bagCount = useMemo(() => bag.reduce((sum, item) => sum + item.quantity, 0), [bag]);

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Removed from saved list' : 'Saved to your wishlist');
      return next;
    });
  };

  const handleAddToBag = (product: JewelleryItem, variant: string) => {
    setBag((prev) => {
      const index = prev.findIndex(
        (entry) => entry.productId === product.id && entry.variant === variant,
      );
      if (index >= 0) {
        const next = [...prev];
        next[index] = { ...next[index], quantity: next[index].quantity + 1 };
        return next;
      }
      return [...prev, { productId: product.id, variant, quantity: 1 }];
    });
    showToast(`Added ${product.name} to bag`);
  };

  const handleUpdateQuantity = (productId: string, variant: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((entry) =>
          entry.productId === productId && entry.variant === variant
            ? { ...entry, quantity: entry.quantity + delta }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  };

  const handleRemoveItem = (productId: string, variant: string) => {
    setBag((prev) =>
      prev.filter((entry) => !(entry.productId === productId && entry.variant === variant)),
    );
    showToast('Item removed from bag');
  };

  const handleCompleteOrder = (order: OrderRecord) => {
    setRecentOrder(order);
    setBag([]);
    showToast(`Order ${order.id} confirmed`);
  };

  const handleExploreBridal = () => {
    setSelectedCategory('Bridal');
    setWishlistOnly(false);
    document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookTryOn = (product: JewelleryItem) => {
    setPreselectedInterest(
      product.category === 'Bridal' ? 'Bridal Trousseau Consultation' : '22KT Gold Jewellery',
    );
    document.getElementById('book-visit')?.scrollIntoView({ behavior: 'smooth' });
    showToast(`Ready to reserve ${product.name} for try-on`);
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(SHOWROOM_INFO.phoneDisplay);
      showToast(`Copied ${SHOWROOM_INFO.phoneDisplay}`);
    } catch {
      showToast(`Call ${SHOWROOM_INFO.phoneDisplay}`);
    }
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortOption('featured');
    setWishlistOnly(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1E1816]">
      <Header bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />

      <main className="flex-1">
        <Hero onExploreBridal={handleExploreBridal} />

        <CatalogSection
          products={filteredProducts}
          totalCount={JEWELLERY_CATALOG.length}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          sortOption={sortOption}
          wishlistOnly={wishlistOnly}
          wishlistIds={wishlistIds}
          onCategoryChange={setSelectedCategory}
          onSearchChange={setSearchQuery}
          onSortChange={setSortOption}
          onToggleWishlistOnly={() => setWishlistOnly((prev) => !prev)}
          onToggleWishlist={handleToggleWishlist}
          onOpenProduct={setActiveProduct}
          onQuickAdd={(product) => handleAddToBag(product, product.variants[0] ?? 'Standard')}
          onResetFilters={handleResetFilters}
        />

        <GoldRateSection />

        <ShowroomSection
          appointments={appointments}
          preselectedInterest={preselectedInterest}
          onAddAppointment={(record) => {
            setAppointments((prev) => [record, ...prev]);
            showToast(`Visit confirmed (${record.id})`);
          }}
          onCopyPhone={handleCopyPhone}
        />
      </main>

      <Footer />

      <ProductModal
        product={activeProduct}
        isSaved={activeProduct ? wishlistIds.includes(activeProduct.id) : false}
        onClose={() => setActiveProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={handleAddToBag}
        onBookTryOn={handleBookTryOn}
      />

      <BagDrawer
        open={bagOpen}
        bag={bag}
        recentOrder={recentOrder}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCompleteOrder={handleCompleteOrder}
        onClearReceipt={() => setRecentOrder(null)}
      />

      {/* Non-blocking status toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-5 py-3 bg-[#1E1816] text-[#FAF9F6] text-[13px] font-medium border border-[#B08D57]/60 rounded-sm shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
