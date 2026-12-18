import { m } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AddToCart } from '../components/shop/AddToCart';
import { PriceTag } from '../components/shop/PriceTag';
import { ProductCard } from '../components/shop/ProductCard';
import { ProductGallery } from '../components/shop/ProductGallery';
import { QuoteRequestModal } from '../components/shop/QuoteRequestModal';
import { StockBadge } from '../components/shop/StockBadge';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { buttonClasses } from '../components/ui/buttonStyles';
import { SeoHead } from '../components/ui/SeoHead';
import { Skeleton } from '../components/ui/Skeleton';
import { Tabs } from '../components/ui/Tabs';
import { companyContent } from '../data/content';
import { siteCopy } from '../data/copy';
import { easeSmooth } from '../lib/motion';
import { buildProductJsonLd } from '../lib/seo';
import {
  getBrandById,
  getCategoryBySlug,
  getProduct,
  getRelated,
} from '../services/catalogueService';
import { useCartStore } from '../store/cartStore';
import { useStockStore } from '../store/stockStore';
import { useUiStore } from '../store/uiStore';
import type { Product } from '../types';

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const stockOverrides = useStockStore((s) => s.overrides);
  const add = useCartStore((s) => s.add);
  const pushToast = useUiStore((s) => s.pushToast);
  const setMiniCartOpen = useUiStore((s) => s.setMiniCartOpen);
  const bumpCart = useUiStore((s) => s.bumpCart);

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    let active = true;
    if (!slug) {
      setLoading(false);
      return;
    }
    setLoading(true);
    getProduct(slug).then(async (found) => {
      if (!active) return;
      setProduct(found);
      if (found) {
        const rel = await getRelated(found.id, 4);
        if (!active) return;
        setRelated(rel);
      } else {
        setRelated([]);
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [slug, stockOverrides]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6" aria-busy="true">
        <p className="mb-4 text-sm font-medium text-sz-navy/75">{siteCopy.microcopy.loading}</p>
        <Skeleton className="h-5 w-64" />
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <Skeleton className="aspect-[4/3] w-full" />
          <div className="space-y-4">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-8 w-44" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <>
        <SeoHead title="Product Not Found" />
        <div className="mx-auto max-w-3xl px-4 py-16 text-center md:px-6">
          <div className="rounded-2xl bg-sz-white p-10 shadow-sm">
            <h1 className="m-0 text-sz-deep">Product not found</h1>
            <p className="mt-3 text-sz-navy">
              The sample product you requested is not in the current catalogue.
            </p>
            <div className="mt-6">
              <Link to="/shop" className={buttonClasses({ variant: 'primary' })}>
                Return to shop
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  const brand = getBrandById(product.brandId);
  const category = getCategoryBySlug(product.categorySlug);

  const tabs = [
    {
      id: 'overview',
      label: 'Overview',
      content: (
        <div className="space-y-3 text-base">
          <p className="m-0 font-semibold text-sz-deep">{category?.tagline}</p>
          <p className="m-0">{category?.description ?? product.description}</p>
        </div>
      ),
    },
    {
      id: 'applications',
      label: 'Ideal applications & selection considerations',
      content: (
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="m-0 font-body text-base font-semibold text-sz-deep">
              Ideal applications
            </h3>
            <p className="mt-2 mb-0 text-sm text-sz-navy">
              {category?.idealApplications ?? 'Residential and commercial environments.'}
            </p>
          </div>
          <div>
            <h3 className="m-0 font-body text-base font-semibold text-sz-deep">
              Selection considerations
            </h3>
            <p className="mt-2 mb-0 text-sm text-sz-navy">
              {category?.selectionConsiderations ??
                'Discuss room size, mounting layout and electrical requirements with Split Zone.'}
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 'delivery',
      label: 'Delivery and installation',
      content: (
        <p className="m-0 text-base text-sz-navy">{companyContent.deliveryAndInstallationTab}</p>
      ),
    },
  ];

  return (
    <>
      <SeoHead
        title={product.name}
        description={product.summary}
        ogType="product"
        jsonLd={buildProductJsonLd(product, brand?.name, category?.name)}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 pb-24 md:px-6 lg:pb-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Shop', to: '/shop' },
            ...(category
              ? [{ label: category.name, to: `/shop/${category.slug}` }]
              : []),
            { label: product.name },
          ]}
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <ProductGallery
            images={
              product.gallery && product.gallery.length > 0 ? product.gallery : [product.image]
            }
            productName={product.name}
          />

          <div className="space-y-6 rounded-2xl bg-sz-white p-6 shadow-sm ring-1 ring-sz-mid/10 md:p-8">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-semibold text-sz-mid">{brand?.name ?? product.brandId}</span>
                <span className="num text-xs font-semibold text-sz-navy/70">
                  SKU: {product.sku} (Sample)
                </span>
              </div>
              <h1 className="m-0 text-2xl text-sz-deep sm:text-3xl">{product.name}</h1>
              <p className="m-0 text-base text-sz-navy/85">{product.summary}</p>
            </div>

            <m.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: easeSmooth }}
              className="space-y-3 border-y border-sz-mist py-4"
            >
              <PriceTag price={product.price} size="lg" />
              <StockBadge qty={product.stockQty} showSampleNote />
              {product.capacityTon !== undefined && (
                <p className="m-0 text-xs text-sz-navy/80">
                  Indicative capacity:{' '}
                  <span className="num font-semibold">{product.capacityTon} Ton</span>{' '}
                  <span className="rounded bg-sz-mist px-1.5 py-0.5 text-[11px] font-semibold">
                    Sample data
                  </span>
                </p>
              )}
            </m.div>

            <AddToCart product={product} onRequestQuote={() => setQuoteOpen(true)} />
          </div>
        </div>

        <section className="mt-10" aria-label="Product details">
          <Tabs items={tabs} />
        </section>

        {related.length > 0 && (
          <section className="mt-14 space-y-6" aria-labelledby="related-heading">
            <div className="flex items-center justify-between gap-4">
              <h2 id="related-heading" className="m-0 text-sz-deep">
                Related {category?.name ?? ''} systems
              </h2>
              {category && (
                <Link
                  to={`/shop/${category.slug}`}
                  className="text-sm font-semibold text-sz-mid no-underline hover:text-sz-deep hover:underline"
                >
                  View all {category.name}
                </Link>
              )}
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  onRequestQuote={
                    rel.purchaseMode === 'quote' ? () => setQuoteOpen(true) : undefined
                  }
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Sticky mobile bottom CTA bar */}
      <div className="fixed inset-x-0 bottom-0 z-20 flex items-center justify-between gap-3 border-t border-sz-mid/20 bg-sz-white px-4 py-3 shadow-lg lg:hidden">
        <div>
          <PriceTag price={product.price} />
        </div>
        {product.purchaseMode === 'quote' ? (
          <button
            type="button"
            onClick={() => setQuoteOpen(true)}
            className={buttonClasses({ variant: 'secondary', size: 'md' })}
          >
            Request a quote
          </button>
        ) : product.stockQty <= 0 ? (
          <button type="button" disabled className={buttonClasses({ size: 'md' })}>
            Out of stock
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              const res = add(product.id, 1);
              bumpCart();
              pushToast(
                res.addedQty > 0
                  ? siteCopy.microcopy.addedToast
                  : 'Maximum available stock already in cart.',
                res.addedQty > 0 ? 'success' : 'info',
              );
              setMiniCartOpen(true);
            }}
            className={buttonClasses({ variant: 'primary', size: 'md' })}
          >
            {siteCopy.microcopy.addToCartButton}
          </button>
        )}
      </div>

      <QuoteRequestModal
        product={product}
        open={quoteOpen}
        onOpenChange={setQuoteOpen}
      />
    </>
  );
}
