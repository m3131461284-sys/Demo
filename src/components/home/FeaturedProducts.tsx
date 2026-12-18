import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { siteCopy } from '../../data/copy';
import { getFeaturedProducts } from '../../services/catalogueService';
import { useStockStore } from '../../store/stockStore';
import type { Product } from '../../types';
import { Reveal } from '../motion/Reveal';
import { Stagger, StaggerItem } from '../motion/Stagger';
import { ProductCard } from '../shop/ProductCard';
import { QuoteRequestModal } from '../shop/QuoteRequestModal';
import { buttonClasses } from '../ui/buttonStyles';
import { Skeleton } from '../ui/Skeleton';

export function FeaturedProducts() {
  const stockOverrides = useStockStore((s) => s.overrides);
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quoteProduct, setQuoteProduct] = useState<Product | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getFeaturedProducts(8).then((res) => {
      if (!active) return;
      setItems(res);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [stockOverrides]);

  return (
    <section aria-labelledby="home-featured-heading" className="bg-sz-white py-14">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="home-featured-heading" className="m-0 text-sz-deep">
              {siteCopy.featured.heading}
            </h2>
            <p className="mt-2 mb-0 text-base text-sz-navy/85">{siteCopy.featured.subline}</p>
          </div>
          <Link to="/shop" className={buttonClasses({ variant: 'primary' })}>
            <span>{siteCopy.featured.cta}</span>
            <ArrowRight className="sz-arrow-shift h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        {loading ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <Skeleton key={idx} className="h-80 w-full" />
            ))}
          </div>
        ) : (
          <Stagger className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard
                  product={product}
                  onRequestQuote={(p) => setQuoteProduct(p)}
                />
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>

      <QuoteRequestModal
        product={quoteProduct}
        open={Boolean(quoteProduct)}
        onOpenChange={(open) => {
          if (!open) setQuoteProduct(null);
        }}
      />
    </section>
  );
}
