import type { SortOption } from '../../services/catalogueService';

interface SortSelectProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
  id?: string;
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price_asc', label: 'Price: Low to high' },
  { value: 'price_desc', label: 'Price: High to low' },
  { value: 'name_asc', label: 'Name: A to Z' },
];

export function SortSelect({ value, onChange, id = 'shop-sort-select' }: SortSelectProps) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="shrink-0 text-sm font-semibold text-sz-deep">
        Sort by
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="min-h-11 rounded-xl border border-sz-mid/25 bg-sz-white px-3 py-2 text-sm font-semibold text-sz-navy"
      >
        {sortOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
