import { PackageSearch } from 'lucide-react';
import type { Product } from '../../types';
import { Button } from '../ui/Button';
import { EmptyState } from '../ui/EmptyState';
import { Skeleton } from '../ui/Skeleton';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  loading: boolean;
  onClearFilters?: () => void;
  onRequestQuote?: (product: Product) => void;
}

export function ProductGrid({
  products,
  loading,
  onClearFilters,
  onRequestQuote,
}: ProductGridProps) {
  if (loading) {
    return (
      <div
        className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        aria-busy="true"
        aria-label="Loading products"
      >
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="rounded-2xl bg-sz-white p-5 shadow-sm ring-1 ring-sz-mid/10">
            <Skeleton className="aspect-[4/3] w-full" />
            <Skeleton className="mt-4 h-4 w-24" />
            <Skeleton className="mt-2 h-5 w-full" />
            <Skeleton className="mt-4 h-6 w-32" />
            <Skeleton className="mt-5 h-11 w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        icon={<PackageSearch className="h-7 w-7" aria-hidden="true" />}
        title="No products match your filters"
        description="Try adjusting your category, brand, price range, or search terms to view available sample products."
        action={
          onClearFilters ? (
            <Button onClick={onClearFilters}>Clear all filters</Button>
          ) : undefined
        }
      />
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onRequestQuote={onRequestQuote}
        />
      ))}
    </div>
  );
}
