import { Search, X } from 'lucide-react';
import { cn } from '../../lib/cn';

interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  id?: string;
}

export function SearchBox({
  value,
  onChange,
  placeholder = 'Search by brand, category, or SKU...',
  className,
  id = 'shop-search-box',
}: SearchBoxProps) {
  return (
    <div className={cn('relative', className)}>
      <label htmlFor={id} className="sr-only">
        Search products
      </label>
      <Search
        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-sz-mid"
        aria-hidden="true"
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-h-11 w-full rounded-xl border border-sz-mid/25 bg-sz-white pr-10 pl-10 text-sm text-sz-navy placeholder:text-sz-navy/55 focus:border-sz-mid"
      />
      {value.length > 0 && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute top-1/2 right-1.5 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-sz-navy/70 hover:bg-sz-mist hover:text-sz-deep"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
