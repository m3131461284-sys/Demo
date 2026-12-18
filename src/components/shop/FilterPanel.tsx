import { brands } from '../../data/brands';
import { categories } from '../../data/categories';
import { formatTons } from '../../lib/calculateLoad';
import { formatPrice } from '../../lib/formatPrice';
import { Checkbox } from '../ui/Checkbox';

interface FilterPanelProps {
  category?: string;
  selectedBrands: string[];
  minPrice?: number;
  maxPrice?: number;
  capacity?: number;
  availableCapacities: number[];
  priceBounds: { min: number; max: number };
  inStockOnly: boolean;
  onCategoryChange: (slug: string | undefined) => void;
  onBrandToggle: (brandId: string) => void;
  onMinPriceChange: (val: number | undefined) => void;
  onMaxPriceChange: (val: number | undefined) => void;
  onCapacityChange: (val: number | undefined) => void;
  onInStockChange: (val: boolean) => void;
  onClearAll: () => void;
}

export function FilterPanel({
  category,
  selectedBrands,
  minPrice,
  maxPrice,
  capacity,
  availableCapacities,
  priceBounds,
  inStockOnly,
  onCategoryChange,
  onBrandToggle,
  onMinPriceChange,
  onMaxPriceChange,
  onCapacityChange,
  onInStockChange,
  onClearAll,
}: FilterPanelProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-sz-mist pb-3">
        <h2 className="m-0 font-display text-base text-sz-deep">Filters</h2>
        <button
          type="button"
          onClick={onClearAll}
          className="min-h-11 px-2 text-xs font-semibold text-sz-mid hover:text-sz-deep hover:underline"
        >
          Clear all
        </button>
      </div>

      <fieldset className="space-y-2 border-0 p-0">
        <legend className="mb-2 text-sm font-semibold text-sz-deep">Category</legend>
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => onCategoryChange(undefined)}
            className={`min-h-11 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
              !category
                ? 'bg-sz-deep font-semibold text-sz-white'
                : 'text-sz-navy hover:bg-sz-mist'
            }`}
          >
            All categories
          </button>
          {categories.map((cat) => {
            const active = category === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onCategoryChange(active ? undefined : cat.slug)}
                className={`min-h-11 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                  active
                    ? 'bg-sz-deep font-semibold text-sz-white'
                    : 'text-sz-navy hover:bg-sz-mist'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="space-y-2 border-t border-sz-mist pt-5">
        <legend className="mb-2 text-sm font-semibold text-sz-deep">
          Capacity (Ton) <span className="text-xs font-normal text-sz-navy/70">(Sample data)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onCapacityChange(undefined)}
            className={`min-h-10 rounded-xl px-3 text-xs font-semibold transition-colors ${
              capacity === undefined
                ? 'bg-sz-deep text-sz-white'
                : 'border border-sz-mid/25 bg-sz-white text-sz-navy hover:bg-sz-mist'
            }`}
          >
            Any
          </button>
          {availableCapacities.map((ton) => {
            const active = capacity === ton;
            return (
              <button
                key={ton}
                type="button"
                onClick={() => onCapacityChange(active ? undefined : ton)}
                className={`num min-h-10 rounded-xl px-3 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-sz-deep text-sz-white'
                    : 'border border-sz-mid/25 bg-sz-white text-sz-navy hover:bg-sz-mist'
                }`}
              >
                {formatTons(ton)} Ton
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="space-y-1 border-t border-sz-mist pt-5">
        <legend className="mb-2 text-sm font-semibold text-sz-deep">Brands</legend>
        <div className="space-y-0.5">
          {brands.map((brand) => (
            <Checkbox
              key={brand.id}
              id={`filter-brand-${brand.id}`}
              label={brand.name}
              checked={selectedBrands.includes(brand.id)}
              onChange={() => onBrandToggle(brand.id)}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="space-y-3 border-t border-sz-mist pt-5">
        <legend className="text-sm font-semibold text-sz-deep">
          Price range <span className="text-xs font-normal text-sz-navy/70">(Sample PKR)</span>
        </legend>
        <p className="num m-0 text-xs text-sz-navy/75">
          Range: {formatPrice(priceBounds.min)} – {formatPrice(priceBounds.max)}
        </p>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label htmlFor="filter-min-price" className="mb-1 block text-xs font-semibold text-sz-navy">
              Min (PKR)
            </label>
            <input
              id="filter-min-price"
              type="number"
              min={0}
              step={5000}
              value={minPrice ?? ''}
              placeholder={String(priceBounds.min)}
              onChange={(e) => {
                const raw = e.target.value;
                onMinPriceChange(raw === '' ? undefined : Math.max(0, Number(raw)));
              }}
              className="num min-h-11 w-full rounded-xl border border-sz-mid/25 bg-sz-white px-3 text-sm text-sz-navy"
            />
          </div>
          <div>
            <label htmlFor="filter-max-price" className="mb-1 block text-xs font-semibold text-sz-navy">
              Max (PKR)
            </label>
            <input
              id="filter-max-price"
              type="number"
              min={0}
              step={5000}
              value={maxPrice ?? ''}
              placeholder={String(priceBounds.max)}
              onChange={(e) => {
                const raw = e.target.value;
                onMaxPriceChange(raw === '' ? undefined : Math.max(0, Number(raw)));
              }}
              className="num min-h-11 w-full rounded-xl border border-sz-mid/25 bg-sz-white px-3 text-sm text-sz-navy"
            />
          </div>
        </div>
      </fieldset>

      <div className="border-t border-sz-mist pt-4">
        <Checkbox
          id="filter-in-stock"
          label="In stock only"
          checked={inStockOnly}
          onChange={(e) => onInStockChange(e.target.checked)}
        />
      </div>
    </div>
  );
}
