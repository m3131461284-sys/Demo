import { Check, MessageCircle, ShoppingCart } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ILLUSTRATIVE_EQUIPMENT_CAPTION } from '../../data/categories';
import { siteCopy } from '../../data/copy';
import { whatsappLink } from '../../lib/whatsappLink';
import { getBrandById, getCategoryBySlug } from '../../services/catalogueService';
import { useCartStore } from '../../store/cartStore';
import { useUiStore } from '../../store/uiStore';
import type { Product } from '../../types';
import { Button } from '../ui/Button';
import { buttonClasses } from '../ui/buttonStyles';
import { PlaceholderImage } from '../ui/PlaceholderImage';
import { PriceTag } from './PriceTag';
import { StockBadge } from './StockBadge';

interface ProductCardProps {
  product: Product;
  onRequestQuote?: (product: Product) => void;
}

export function ProductCard({ product, onRequestQuote }: ProductCardProps) {
  const addToCart = useCartStore((s) => s.add);
  const pushToast = useUiStore((s) => s.pushToast);
  const setMiniCartOpen = useUiStore((s) => s.setMiniCartOpen);
  const bumpCart = useUiStore((s) => s.bumpCart);
  const triggerFlyToCart = useUiStore((s) => s.triggerFlyToCart);
  const [addedState, setAddedState] = useState(false);
  const imgWrapRef = useRef<HTMLAnchorElement>(null);

  const brand = getBrandById(product.brandId);
  const category = getCategoryBySlug(product.categorySlug);
  const isOutOfStock = product.stockQty <= 0;
  const isQuote = product.purchaseMode === 'quote';

  const handleAdd = () => {
    const res = addToCart(product.id, 1);
    bumpCart();
    triggerFlyToCart(product.image, imgWrapRef.current);

    if (res.addedQty > 0) {
      setAddedState(true);
      setTimeout(() => setAddedState(false), 1200);
      pushToast(
        res.clamped
          ? 'Added remaining available stock to your cart.'
          : siteCopy.microcopy.addedToast,
      );
      setTimeout(() => setMiniCartOpen(true), 420);
    } else {
      pushToast('Maximum available stock already in cart.', 'info');
      setMiniCartOpen(true);
    }
  };

  const whatsappHref = whatsappLink(
    `Hello Split Zone, I would like to ask about ${product.name} (SKU: ${product.sku}).`,
  );

  return (
    <article className="group/card flex h-full flex-col overflow-hidden rounded-2xl bg-sz-white shadow-sm ring-1 ring-sz-mid/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link
        ref={imgWrapRef}
        to={`/product/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-sz-mist"
      >
        <PlaceholderImage
          src={product.image}
          alt={`${product.name} — ${ILLUSTRATIVE_EQUIPMENT_CAPTION}`}
          width={494}
          height={477}
          className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover/card:scale-[1.05]"
        />
        <span className="sr-only">{ILLUSTRATIVE_EQUIPMENT_CAPTION}</span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-sz-navy/75">
          <span className="font-semibold text-sz-mid">{brand?.name ?? product.brandId}</span>
          <span>{category?.name ?? product.categorySlug}</span>
        </div>

        <h3 className="mt-2 mb-0 font-body text-base leading-snug font-semibold text-sz-deep">
          <Link
            to={`/product/${product.slug}`}
            className="text-sz-deep no-underline hover:text-sz-mid hover:underline"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-1.5 mb-0 line-clamp-2 text-xs text-sz-navy/80">{product.summary}</p>

        <div className="mt-4 space-y-2">
          <PriceTag price={product.price} />
          <StockBadge qty={product.stockQty} compact showSampleNote />
        </div>

        <div className="mt-auto pt-5">
          {isQuote ? (
            onRequestQuote ? (
              <Button
                variant="secondary"
                className="w-full"
                onClick={() => onRequestQuote(product)}
              >
                Request a quote
              </Button>
            ) : (
              <Link
                to={`/product/${product.slug}`}
                className={buttonClasses({ variant: 'secondary', className: 'w-full' })}
              >
                Request a quote
              </Link>
            )
          ) : isOutOfStock ? (
            <div className="space-y-2">
              <Button disabled className="w-full">
                Out of stock
              </Button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 text-center text-xs font-semibold text-sz-mid no-underline hover:text-sz-deep hover:underline"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{siteCopy.microcopy.outOfStock}</span>
              </a>
            </div>
          ) : (
            <Button onClick={handleAdd} className="w-full">
              {addedState ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>{siteCopy.microcopy.addedButton}</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                  <span>{siteCopy.microcopy.addToCartButton}</span>
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
