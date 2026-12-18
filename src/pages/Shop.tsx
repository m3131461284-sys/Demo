import { AnimatePresence, m } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { FilterPanel } from '../components/shop/FilterPanel';
import { ProductGrid } from '../components/shop/ProductGrid';
import { QuoteRequestModal } from '../components/shop/QuoteRequestModal';
import { SearchBox } from '../components/shop/SearchBox';
import { SortSelect } from '../components/shop/SortSelect';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { Drawer } from '../components/ui/Drawer';
import { SeoHead } from '../components/ui/SeoHead';
import { brands } from '../data/brands';
import { categories } from '../data/categories';
import { formatTons } from '../lib/calculateLoad';
import { formatPrice } from '../lib/formatPrice';
import {
  getAvailableCapacities,
  getPriceBounds,
  getProducts,
  type ProductListResult,
  type SortOption,
} from '../services/catalogueService';
import { useStockStore } from '../store/stockStore';
import type { Product } from '../types';

const PAGE_SIZE = 12;

export default function Shop() {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const stockOverrides = useStockStore((s) => s.overrides);

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quoteProduct, setQuoteProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<ProductListResult>({
    items: [],
    total: 0,
    page: 1,
    pageSize: PAGE_SIZE,
    totalPages: 1,
    priceBounds: getPriceBounds(),
  });

  const availableCapacities = useMemo(() => getAvailableCapacities(), []);

  // Read filters from URL
  const selectedCategory = categorySlug || searchParams.get('category') || undefined;
  const selectedBrands = useMemo(() => {
    const raw = searchParams.get('brands');
    return raw ? raw.split(',').filter(Boolean) : [];
  }, [searchParams]);
  const minPriceParam = searchParams.get('minPrice');
  const maxPriceParam = searchParams.get('maxPrice');
  const capacityParam = searchParams.get('capacity');
  const minPrice = minPriceParam !== null && minPriceParam !== '' ? Number(minPriceParam) : undefined;
  const maxPrice = maxPriceParam !== null && maxPriceParam !== '' ? Number(maxPriceParam) : undefined;
  const capacity = capacityParam !== null && capacityParam !== '' ? Number(capacityParam) : undefined;
  const inStockOnly = searchParams.get('inStock') === '1';
  const query = searchParams.get('q') ?? '';
  const sort = (searchParams.get('sort') as SortOption) || 'featured';
  const page = Math.max(1, Number(searchParams.get('page') ?? '1') || 1);

  const [searchInput, setSearchInput] = useState(query);
  useEffect(() => {
    setSearchInput(query);
  }, [query]);

  useEffect(() => {
    const handle = setTimeout(() => {
      if (searchInput === query) return;
      const next = new URLSearchParams(searchParams);
      if (searchInput.trim()) {
        next.set('q', searchInput.trim());
      } else {
        next.delete('q');
      }
      next.delete('page');
      setSearchParams(next, { replace: true });
    }, 220);
    return () => clearTimeout(handle);
  }, [searchInput, query, searchParams, setSearchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getProducts({
      category: selectedCategory,
      brands: selectedBrands,
      minPrice,
      maxPrice,
      capacity,
      inStockOnly,
      query,
      sort,
      page,
      pageSize: PAGE_SIZE,
    }).then((res) => {
      if (!active) return;
      setResult(res);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [selectedCategory, selectedBrands, minPrice, maxPrice, capacity, inStockOnly, query, sort, page, stockOverrides]);

  const updateParams = (mutate: (next: URLSearchParams) => void, targetCategory?: string | null) => {
    const next = new URLSearchParams(searchParams);
    mutate(next);
    next.delete('page');
    if (targetCategory === null) {
      next.delete('category');
      const qs = next.toString();
      navigate(qs ? `/shop?${qs}` : '/shop');
      return;
    }
    if (typeof targetCategory === 'string') {
      next.delete('category');
      const qs = next.toString();
      navigate(qs ? `/shop/${targetCategory}?${qs}` : `/shop/${targetCategory}`);
      return;
    }
    setSearchParams(next);
  };

  const handleCategoryChange = (slug: string | undefined) => {
    updateParams(() => {}, slug ?? null);
  };

  const handleBrandToggle = (brandId: string) => {
    updateParams((next) => {
      const current = new Set(selectedBrands);
      if (current.has(brandId)) {
        current.delete(brandId);
      } else {
        current.add(brandId);
      }
      if (current.size > 0) {
        next.set('brands', Array.from(current).join(','));
      } else {
        next.delete('brands');
      }
    });
  };

  const handleMinPrice = (val: number | undefined) => {
    updateParams((next) => {
      if (val !== undefined && !Number.isNaN(val)) next.set('minPrice', String(val));
      else next.delete('minPrice');
    });
  };

  const handleMaxPrice = (val: number | undefined) => {
    updateParams((next) => {
      if (val !== undefined && !Number.isNaN(val)) next.set('maxPrice', String(val));
      else next.delete('maxPrice');
    });
  };

  const handleCapacityChange = (val: number | undefined) => {
    updateParams((next) => {
      if (val !== undefined && !Number.isNaN(val)) next.set('capacity', formatTons(val));
      else next.delete('capacity');
    });
  };

  const handleInStock = (val: boolean) => {
    updateParams((next) => {
      if (val) next.set('inStock', '1');
      else next.delete('inStock');
    });
  };

  const handleSortChange = (nextSort: SortOption) => {
    const next = new URLSearchParams(searchParams);
    if (nextSort === 'featured') next.delete('sort');
    else next.set('sort', nextSort);
    next.delete('page');
    setSearchParams(next);
  };

  const handlePageChange = (nextPage: number) => {
    const next = new URLSearchParams(searchParams);
    if (nextPage <= 1) next.delete('page');
    else next.set('page', String(nextPage));
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearAll = () => {
    setSearchInput('');
    navigate('/shop');
  };

  const activeCategoryObj = categories.find((c) => c.slug === selectedCategory);

  const activeChips: { key: string; label: string; onRemove: () => void }[] = [];
  if (activeCategoryObj) {
    activeChips.push({
      key: `cat-${activeCategoryObj.slug}`,
      label: `Category: ${activeCategoryObj.name}`,
      onRemove: () => handleCategoryChange(undefined),
    });
  }
  if (capacity !== undefined && !Number.isNaN(capacity)) {
    activeChips.push({
      key: `capacity-${capacity}`,
      label: `Capacity: ${formatTons(capacity)} Ton (Sample)`,
      onRemove: () => handleCapacityChange(undefined),
    });
  }
  for (const bId of selectedBrands) {
    const bName = brands.find((b) => b.id === bId)?.name ?? bId;
    activeChips.push({
      key: `brand-${bId}`,
      label: `Brand: ${bName}`,
      onRemove: () => handleBrandToggle(bId),
    });
  }
  if (minPrice !== undefined) {
    activeChips.push({
      key: 'min-price',
      label: `Min: ${formatPrice(minPrice)}`,
      onRemove: () => handleMinPrice(undefined),
    });
  }
  if (maxPrice !== undefined) {
    activeChips.push({
      key: 'max-price',
      label: `Max: ${formatPrice(maxPrice)}`,
      onRemove: () => handleMaxPrice(undefined),
    });
  }
  if (inStockOnly) {
    activeChips.push({
      key: 'in-stock',
      label: 'In stock only',
      onRemove: () => handleInStock(false),
    });
  }
  if (query.trim()) {
    activeChips.push({
      key: 'query',
      label: `Search: "${query.trim()}"`,
      onRemove: () => {
        setSearchInput('');
        updateParams((next) => next.delete('q'));
      },
    });
  }

  return (
    <>
      <SeoHead
        title={activeCategoryObj ? `${activeCategoryObj.name} | Shop` : 'Shop Air Conditioners'}
        description="Browse sample air-conditioning equipment across six categories and nine leading brands from Split Zone."
      />

      <section className="border-b border-sz-mid/15 bg-sz-white">
        <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
          <Breadcrumbs
            items={
              activeCategoryObj
                ? [
                    { label: 'Home', to: '/' },
                    { label: 'Shop', to: '/shop' },
                    { label: activeCategoryObj.name },
                  ]
                : [{ label: 'Home', to: '/' }, { label: 'Shop' }]
            }
          />
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-lg bg-sz-red px-2.5 py-1 text-xs font-semibold text-sz-white">
                Sample catalogue · Demo mode
              </span>
              <h1 className="mt-2 mb-0 text-sz-deep">
                {activeCategoryObj ? activeCategoryObj.name : 'Air-conditioning systems'}
              </h1>
              <p className="mt-2 mb-0 max-w-2xl text-base text-sz-navy/85">
                {activeCategoryObj
                  ? `${activeCategoryObj.tagline} ${activeCategoryObj.description}`
                  : 'Compare sample systems across six categories and nine brands. Prices and stock quantities shown are sample placeholders.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <div className="lg:grid lg:grid-cols-[270px_1fr] lg:gap-8">
          <aside className="hidden lg:block" aria-label="Product filters">
            <div className="sticky top-24 rounded-2xl bg-sz-white p-5 shadow-sm ring-1 ring-sz-mid/10">
              <FilterPanel
                category={selectedCategory}
                selectedBrands={selectedBrands}
                minPrice={minPrice}
                maxPrice={maxPrice}
                capacity={capacity}
                availableCapacities={availableCapacities}
                priceBounds={result.priceBounds}
                inStockOnly={inStockOnly}
                onCategoryChange={handleCategoryChange}
                onBrandToggle={handleBrandToggle}
                onMinPriceChange={handleMinPrice}
                onMaxPriceChange={handleMaxPrice}
                onCapacityChange={handleCapacityChange}
                onInStockChange={handleInStock}
                onClearAll={handleClearAll}
              />
            </div>
          </aside>

          <div className="space-y-6">
            <div className="flex flex-col gap-3 rounded-2xl bg-sz-white p-4 shadow-sm ring-1 ring-sz-mid/10 sm:flex-row sm:items-center sm:justify-between">
              <SearchBox value={searchInput} onChange={setSearchInput} className="flex-1" />
              <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                <p className="num m-0 text-sm font-semibold text-sz-navy/80" aria-live="polite">
                  {loading
                    ? 'Loading...'
                    : `${result.total} ${result.total === 1 ? 'product' : 'products'}`}
                </p>
                <SortSelect value={sort} onChange={handleSortChange} />
              </div>
            </div>

            {activeChips.length > 0 && (
              <div className="flex flex-wrap items-center gap-2" aria-label="Active filters">
                <AnimatePresence>
                  {activeChips.map((chip) => (
                    <m.button
                      key={chip.key}
                      type="button"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.16 }}
                      onClick={chip.onRemove}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-sz-white px-3 py-1 text-xs font-semibold text-sz-deep shadow-sm ring-1 ring-sz-mid/25 hover:bg-sz-mist"
                    >
                      <span>{chip.label}</span>
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </m.button>
                  ))}
                </AnimatePresence>
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="min-h-9 px-2 text-xs font-semibold text-sz-mid hover:text-sz-deep hover:underline"
                >
                  Clear all
                </button>
              </div>
            )}

            <ProductGrid
              products={result.items}
              loading={loading}
              capacityFilter={capacity}
              onClearFilters={handleClearAll}
              onRequestQuote={(p) => setQuoteProduct(p)}
            />

            {!loading && result.totalPages > 1 && (
              <nav
                aria-label="Catalogue pagination"
                className="flex flex-wrap items-center justify-center gap-2 pt-4"
              >
                <Button
                  variant="outline"
                  size="sm"
                  disabled={result.page <= 1}
                  onClick={() => handlePageChange(result.page - 1)}
                >
                  Previous
                </Button>
                {Array.from({ length: result.totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <Button
                    key={pageNum}
                    variant={pageNum === result.page ? 'secondary' : 'outline'}
                    size="sm"
                    className="num"
                    aria-current={pageNum === result.page ? 'page' : undefined}
                    onClick={() => handlePageChange(pageNum)}
                  >
                    {pageNum}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  disabled={result.page >= result.totalPages}
                  onClick={() => handlePageChange(result.page + 1)}
                >
                  Next
                </Button>
              </nav>
            )}
          </div>
        </div>
      </div>

      {/* Mobile sticky Filters & Sort bar */}
      <div className="sticky bottom-0 z-20 flex items-center gap-3 border-t border-sz-mid/20 bg-sz-white px-4 py-3 shadow-lg lg:hidden">
        <Button
          variant="secondary"
          className="flex-1"
          onClick={() => setMobileFiltersOpen(true)}
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          <span>Filters{activeChips.length > 0 ? ` (${activeChips.length})` : ''}</span>
        </Button>
        <div className="flex-1">
          <SortSelect value={sort} onChange={handleSortChange} id="mobile-shop-sort" />
        </div>
      </div>

      <Drawer
        open={mobileFiltersOpen}
        onOpenChange={setMobileFiltersOpen}
        side="bottom"
        title="Filter products"
        footer={
          <Button className="w-full" onClick={() => setMobileFiltersOpen(false)}>
            View {result.total} results
          </Button>
        }
      >
        <FilterPanel
          category={selectedCategory}
          selectedBrands={selectedBrands}
          minPrice={minPrice}
          maxPrice={maxPrice}
          capacity={capacity}
          availableCapacities={availableCapacities}
          priceBounds={result.priceBounds}
          inStockOnly={inStockOnly}
          onCategoryChange={handleCategoryChange}
          onBrandToggle={handleBrandToggle}
          onMinPriceChange={handleMinPrice}
          onMaxPriceChange={handleMaxPrice}
          onCapacityChange={handleCapacityChange}
          onInStockChange={handleInStock}
          onClearAll={handleClearAll}
        />
      </Drawer>

      <QuoteRequestModal
        product={quoteProduct}
        open={Boolean(quoteProduct)}
        onOpenChange={(open) => {
          if (!open) setQuoteProduct(null);
        }}
      />
    </>
  );
}
