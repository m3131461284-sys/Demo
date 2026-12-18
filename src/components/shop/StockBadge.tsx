import { Check } from 'lucide-react';
import { siteCopy } from '../../data/copy';
import { stockStatus } from '../../lib/stockStatus';
import { Badge } from '../ui/Badge';

interface StockBadgeProps {
  qty: number;
  compact?: boolean;
  showSampleNote?: boolean;
}

export function StockBadge({ qty, compact = false, showSampleNote = false }: StockBadgeProps) {
  const status = stockStatus(qty);

  const label =
    compact && status === 'in_stock'
      ? 'In stock'
      : status === 'low_stock'
        ? siteCopy.microcopy.lowStock(qty)
        : status === 'out_of_stock'
          ? 'Out of stock'
          : siteCopy.microcopy.inStock(qty);

  const tone =
    status === 'low_stock' ? 'red' : status === 'out_of_stock' ? 'muted' : 'mist';

  return (
    <div className="inline-flex flex-wrap items-center gap-1.5">
      <Badge tone={tone} className="num">
        {status === 'in_stock' && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
        {status === 'low_stock' && (
          <span
            aria-hidden="true"
            className="sz-low-stock-dot inline-block h-2 w-2 rounded-full bg-sz-white"
          />
        )}
        <span>{label}</span>
      </Badge>
      {showSampleNote && (
        <span className="text-[11px] font-semibold text-sz-navy/70">(Sample data)</span>
      )}
    </div>
  );
}
