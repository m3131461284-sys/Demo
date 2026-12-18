import { m } from 'motion/react';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { formatPrice } from '../../lib/formatPrice';
import { easeSmooth } from '../../lib/motion';
import { useCartStore } from '../../store/cartStore';
import { useStockStore } from '../../store/stockStore';
import type { CartLine as CartLineType, Product } from '../../types';
import { AnimatedNumber } from '../motion/AnimatedNumber';
import { Checkbox } from '../ui/Checkbox';
import { PlaceholderImage } from '../ui/PlaceholderImage';
import { QtyStepper } from '../ui/QtyStepper';

interface CartLineProps {
  line: CartLineType;
  product: Product;
  compact?: boolean;
  onNavigate?: () => void;
}

export function CartLine({ line, product, compact = false, onNavigate }: CartLineProps) {
  const setQty = useCartStore((s) => s.setQty);
  const setInstallation = useCartStore((s) => s.setInstallation);
  const remove = useCartStore((s) => s.remove);
  const availableStock = useStockStore((s) => s.getAvailableStock(product.id, product.stockQty));

  const lineTotal = product.price * line.qty;

  return (
    <m.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -36 }}
      transition={{ duration: 0.22, ease: easeSmooth }}
      className={`flex gap-4 rounded-2xl bg-sz-white p-4 ring-1 ring-sz-mid/10 ${
        compact ? 'items-start' : 'flex-col sm:flex-row sm:items-center sm:justify-between'
      }`}
    >
      <div className="flex flex-1 items-start gap-3.5">
        <Link
          to={`/product/${product.slug}`}
          onClick={onNavigate}
          className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-sz-mist p-1.5"
        >
          <PlaceholderImage
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain"
          />
        </Link>
        <div className="min-w-0 flex-1 space-y-1">
          <Link
            to={`/product/${product.slug}`}
            onClick={onNavigate}
            className="block text-sm font-semibold text-sz-deep no-underline hover:text-sz-mid hover:underline sm:text-base"
          >
            {product.name}
          </Link>
          <p className="m-0 text-xs text-sz-navy/75">
            Unit price:{' '}
            <span className="num font-semibold">{formatPrice(product.price)}</span>{' '}
            <span className="rounded bg-sz-mist px-1.5 py-0.5 text-[10px] font-semibold">
              Sample data
            </span>
          </p>
          <p className="num m-0 text-xs text-sz-navy/70">
            Available stock: {availableStock} (Sample)
          </p>

          {!compact && (
            <div className="pt-1">
              <Checkbox
                id={`cart-install-${product.id}`}
                label="Request installation (scope and charges confirmed by Split Zone)"
                checked={Boolean(line.installationRequested)}
                onChange={(e) => setInstallation(product.id, e.target.checked)}
              />
            </div>
          )}
          {compact && line.installationRequested && (
            <p className="m-0 text-xs font-semibold text-sz-mid">Installation requested</p>
          )}
        </div>
      </div>

      <div
        className={`flex items-center justify-between gap-4 ${
          compact ? 'flex-col items-end' : 'sm:flex-col sm:items-end'
        }`}
      >
        <div className="text-right">
          <p className="m-0 text-base font-semibold text-sz-deep">
            <AnimatedNumber value={lineTotal} format={formatPrice} />
          </p>
          <p className="m-0 text-[11px] text-sz-navy/70">Sample subtotal</p>
        </div>

        <div className="flex items-center gap-2">
          <QtyStepper
            value={Math.min(line.qty, Math.max(1, availableStock))}
            min={1}
            max={Math.max(1, availableStock)}
            onChange={(next) => setQty(product.id, next)}
            label={`Quantity for ${product.name}`}
          />
          <button
            type="button"
            onClick={() => remove(product.id)}
            aria-label={`Remove ${product.name} from cart`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sz-mid/20 text-sz-navy/75 transition-colors hover:border-sz-red hover:bg-sz-mist hover:text-sz-red"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </m.div>
  );
}
