import { m } from 'motion/react';
import { PackageSearch } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteCopy } from '../../data/copy';
import { formatTons } from '../../lib/calculateLoad';
import { easeSmooth } from '../../lib/motion';
import type { Product } from '../../types';
import { Button } from '../ui/Button';
import { buttonClasses } from '../ui/buttonStyles';
import { EmptyState } from '../ui/EmptyState';
import { Skeleton } from '../ui/Skeleton';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  loading: boolean;
  capacityFilter?: number;
  onClearFilters?: () => void;
  onRequestQuote?: (product: Product) => void;
}

export function ProductGrid({
  products,
  loading,
  capacityFilter,
  onClearFilters,
  onRequestQuote,
}: ProductGridProps) {
  if (loading) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Loading products">
        <p className="m-0 text-sm font-medium text-sz-navy/75">{siteCopy.microcopy.loading}</p>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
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
      </div>
    );
  }

  if (products.length === 0) {
    const capLabel = capacityFilter !== undefined ? formatTons(capacityFilter) : null;
    return (
      <EmptyState
        icon={<PackageSearch className="h-7 w-7" aria-hidden="true" />}
        title={siteCopy.microcopy.emptySearchTitle}
        description={
          capLabel
            ? `No sample products match ${capLabel} Ton with the current filters. Try clearing filters or ask our team about ${capLabel} Ton options.`
            : 'Try adjusting your category, brand, price range, or search terms to view available sample products.'
        }
        action={
          <div className="flex flex-wrap justify-center gap-3">
            {onClearFilters && (
              <Button onClick={onClearFilters}>Clear all filters</Button>
            )}
            {capLabel && (
              <Link
                to={`/contact?subject=survey&tons=${encodeURIComponent(capLabel)}`}
                className={buttonClasses({ variant: 'outline' })}
              >
                Ask us about {capLabel} Ton options
              </Link>
            )}
          </div>
        }
      />
    );
  }

  return (
    <m.div
      key={products.map((p) => p.id).join('|')}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25, ease: easeSmooth }}
      className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onRequestQuote={onRequestQuote}
        />
      ))}
    </m.div>
  );
}
