import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { formatPrice } from '../../lib/formatPrice';
import { getProductsByIds } from '../../services/catalogueService';
import { selectCartSubtotal, useCartStore } from '../../store/cartStore';
import { useUiStore } from '../../store/uiStore';
import type { Product } from '../../types';
import { buttonClasses } from '../ui/buttonStyles';
import { Drawer } from '../ui/Drawer';
import { CartLine } from './CartLine';

export function MiniCart() {
  const open = useUiStore((s) => s.miniCartOpen);
  const setOpen = useUiStore((s) => s.setMiniCartOpen);
  const lines = useCartStore((s) => s.lines);
  const [productsById, setProductsById] = useState<Map<string, Product>>(new Map());

  useEffect(() => {
    if (!open || lines.length === 0) return;
    let active = true;
    getProductsByIds(lines.map((l) => l.productId)).then((items) => {
      if (!active) return;
      setProductsById(new Map(items.map((p) => [p.id, p])));
    });
    return () => {
      active = false;
    };
  }, [open, lines]);

  const subtotal = selectCartSubtotal(lines, (id) => productsById.get(id)?.price ?? 0);

  return (
    <Drawer
      open={open}
      onOpenChange={setOpen}
      side="right"
      title="Your cart"
      description="Sample prices shown for demonstration."
      footer={
        lines.length > 0 ? (
          <div className="space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-semibold text-sz-navy">Subtotal (Sample data)</span>
              <span className="font-heading text-xl text-sz-deep">{formatPrice(subtotal)}</span>
            </div>
            <p className="m-0 text-xs text-sz-navy/75">
              Delivery and installation charges are confirmed by Split Zone after you place your
              order.
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to="/cart"
                onClick={() => setOpen(false)}
                className={buttonClasses({ variant: 'outline', size: 'md', className: 'w-full' })}
              >
                View cart
              </Link>
              <Link
                to="/checkout"
                onClick={() => setOpen(false)}
                className={buttonClasses({ variant: 'primary', size: 'md', className: 'w-full' })}
              >
                Checkout
              </Link>
            </div>
          </div>
        ) : undefined
      }
    >
      {lines.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center py-12 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-sz-mist text-sz-mid">
            <ShoppingCart className="h-7 w-7" aria-hidden="true" />
          </div>
          <p className="m-0 font-heading text-lg text-sz-deep">Your cart is empty</p>
          <p className="mt-2 mb-6 text-sm text-sz-navy/75">
            Browse sample air-conditioning units to test the demo shopping flow.
          </p>
          <Link
            to="/shop"
            onClick={() => setOpen(false)}
            className={buttonClasses({ variant: 'primary' })}
          >
            Browse shop
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {lines.map((line) => {
            const product = productsById.get(line.productId);
            if (!product) return null;
            return (
              <CartLine
                key={line.productId}
                line={line}
                product={product}
                compact
                onNavigate={() => setOpen(false)}
              />
            );
          })}
        </div>
      )}
    </Drawer>
  );
}
