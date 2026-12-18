import { Check, MessageCircle, ShoppingBag, ShoppingCart } from 'lucide-react';
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { siteCopy } from '../../data/copy';
import { whatsappLink } from '../../lib/whatsappLink';
import { useCartStore } from '../../store/cartStore';
import { useUiStore } from '../../store/uiStore';
import type { Product } from '../../types';
import { Button } from '../ui/Button';
import { Checkbox } from '../ui/Checkbox';
import { QtyStepper } from '../ui/QtyStepper';

interface AddToCartProps {
  product: Product;
  onRequestQuote: () => void;
}

export function AddToCart({ product, onRequestQuote }: AddToCartProps) {
  const [qty, setQty] = useState(1);
  const [installationRequested, setInstallationRequested] = useState(false);
  const [addedState, setAddedState] = useState(false);
  const actionRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();
  const add = useCartStore((s) => s.add);
  const pushToast = useUiStore((s) => s.pushToast);
  const setMiniCartOpen = useUiStore((s) => s.setMiniCartOpen);
  const bumpCart = useUiStore((s) => s.bumpCart);
  const triggerFlyToCart = useUiStore((s) => s.triggerFlyToCart);

  const isQuote = product.purchaseMode === 'quote';
  const isOutOfStock = product.stockQty <= 0;

  const whatsappHref = whatsappLink(
    `Hello Split Zone, I would like to ask about ${product.name} (SKU: ${product.sku}).`,
  );

  const handleAdd = () => {
    const res = add(product.id, qty, installationRequested);
    bumpCart();
    triggerFlyToCart(product.image, actionRef.current);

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

  const handleBuyNow = () => {
    const res = add(product.id, qty, installationRequested);
    if (res.addedQty === 0) {
      pushToast('Maximum available stock already in cart.', 'info');
    }
    navigate('/checkout');
  };

  if (isQuote) {
    return (
      <div className="space-y-4">
        <p className="m-0 rounded-xl bg-sz-mist p-3.5 text-sm text-sz-navy">
          Multi-zone VRF systems are quoted after reviewing site layout and zone loads.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button size="lg" onClick={onRequestQuote} className="flex-1">
            Request a quote
          </Button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-sz-deep px-5 py-3 text-base font-semibold text-sz-deep no-underline hover:bg-sz-mist"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div ref={actionRef} className="space-y-4">
      <Checkbox
        id={`install-${product.id}`}
        label="I would like installation. Split Zone will confirm scope and charges."
        checked={installationRequested}
        onChange={(e) => setInstallationRequested(e.target.checked)}
      />

      {isOutOfStock ? (
        <div className="space-y-3">
          <Button disabled size="lg" className="w-full">
            Out of stock
          </Button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-sz-deep px-5 py-2.5 text-sm font-semibold text-sz-deep no-underline hover:bg-sz-mist"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{siteCopy.microcopy.outOfStock}</span>
          </a>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <QtyStepper
              value={Math.min(qty, product.stockQty)}
              min={1}
              max={product.stockQty}
              onChange={setQty}
              label="Quantity"
            />
            <Button size="lg" onClick={handleAdd} className="flex-1">
              {addedState ? (
                <>
                  <Check className="h-5 w-5" aria-hidden="true" />
                  <span>{siteCopy.microcopy.addedButton}</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="h-5 w-5" aria-hidden="true" />
                  <span>{siteCopy.microcopy.addToCartButton}</span>
                </>
              )}
            </Button>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" size="md" onClick={handleBuyNow} className="flex-1">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Buy now</span>
            </Button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-sz-deep px-4 py-2 text-sm font-semibold text-sz-deep no-underline hover:bg-sz-mist"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
