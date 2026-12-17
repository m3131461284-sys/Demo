import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, ShoppingCart } from 'lucide-react';
import { CartLine } from '../components/shop/CartLine';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { buttonClasses } from '../components/ui/buttonStyles';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { Skeleton } from '../components/ui/Skeleton';
import { company, DEMO_MODE } from '../config/company';
import { formatPrice } from '../lib/formatPrice';
import { getProductsByIds } from '../services/catalogueService';
import { selectCartSubtotal, useCartStore } from '../store/cartStore';
import { useStockStore } from '../store/stockStore';
import type { Product } from '../types';

export default function Cart() {
  const lines = useCartStore((s) => s.lines);
  const clampAllToStock = useCartStore((s) => s.clampAllToStock);
  const stockOverrides = useStockStore((s) => s.overrides);

  const [productsById, setProductsById] = useState<Map<string, Product>>(new Map());
  const [loading, setLoading] = useState(true);
  const [clampedNotice, setClampedNotice] = useState(false);

  useEffect(() => {
    const adjusted = clampAllToStock();
    if (adjusted.length > 0) {
      setClampedNotice(true);
    }
  }, [clampAllToStock, stockOverrides]);

  useEffect(() => {
    if (lines.length === 0) {
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    getProductsByIds(lines.map((l) => l.productId)).then((items) => {
      if (!active) return;
      setProductsById(new Map(items.map((p) => [p.id, p])));
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [lines]);

  const subtotal = selectCartSubtotal(lines, (id) => productsById.get(id)?.price ?? 0);

  return (
    <>
      <Helmet>
        <title>Shopping Cart | {company.name}</title>
        {DEMO_MODE && <meta name="robots" content="noindex" />}
      </Helmet>

      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Cart' }]} />
        <h1 className="mt-2 mb-6 text-sz-deep">Shopping cart</h1>

        {clampedNotice && (
          <div
            role="status"
            className="mb-6 flex items-start gap-3 rounded-2xl bg-sz-white p-4 text-sm text-sz-navy shadow-sm ring-1 ring-sz-mid/25"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-sz-mid" aria-hidden="true" />
            <p className="m-0">
              One or more item quantities were adjusted to match current available sample stock.
            </p>
          </div>
        )}

        {loading ? (
          <div className="space-y-4">
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
          </div>
        ) : lines.length === 0 ? (
          <EmptyState
            icon={<ShoppingCart className="h-7 w-7" aria-hidden="true" />}
            title="Your cart is empty"
            description="Explore our sample catalogue of residential and commercial air conditioners."
            action={
              <Link to="/shop" className={buttonClasses({ variant: 'primary' })}>
                Continue shopping
              </Link>
            }
          />
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="space-y-4">
              {lines.map((line) => {
                const product = productsById.get(line.productId);
                if (!product) return null;
                return <CartLine key={line.productId} line={line} product={product} />;
              })}
            </div>

            <aside aria-label="Cart summary">
              <Card className="sticky top-24 space-y-5">
                <h2 className="m-0 font-heading text-xl text-sz-deep">Order summary</h2>
                <div className="space-y-2 border-y border-sz-mist py-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm font-semibold text-sz-navy">Subtotal</span>
                    <span className="font-heading text-2xl text-sz-deep">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <p className="m-0 text-xs font-semibold text-sz-navy/70">
                    Sample data · PKR
                  </p>
                </div>

                <p className="m-0 rounded-xl bg-sz-mist p-3.5 text-xs text-sz-navy">
                  Delivery and installation charges are confirmed by Split Zone after you place your
                  order.
                </p>

                <div className="space-y-3">
                  <Link
                    to="/checkout"
                    className={buttonClasses({ variant: 'primary', size: 'lg', className: 'w-full' })}
                  >
                    <span>Proceed to checkout</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/shop"
                    className={buttonClasses({ variant: 'outline', size: 'md', className: 'w-full' })}
                  >
                    Continue shopping
                  </Link>
                </div>
              </Card>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
