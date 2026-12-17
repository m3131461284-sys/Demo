import { stockLabel, stockStatus } from '../../lib/stockStatus';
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
        ? `Low stock · Only ${qty} left`
        : stockLabel(qty);

  const tone =
    status === 'low_stock' ? 'red' : status === 'out_of_stock' ? 'muted' : 'mist';

  return (
    <div className="inline-flex flex-wrap items-center gap-1.5">
      <Badge tone={tone}>{label}</Badge>
      {showSampleNote && (
        <span className="text-[11px] font-semibold text-sz-navy/70">(Sample data)</span>
      )}
    </div>
  );
}
