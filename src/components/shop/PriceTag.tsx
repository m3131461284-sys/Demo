import { formatPrice } from '../../lib/formatPrice';
import { cn } from '../../lib/cn';

interface PriceTagProps {
  price: number;
  className?: string;
  size?: 'sm' | 'lg';
}

export function PriceTag({ price, className, size = 'sm' }: PriceTagProps) {
  return (
    <div className={cn('flex flex-wrap items-baseline gap-2', className)}>
      <span
        className={cn(
          'num font-semibold text-sz-deep',
          size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-lg',
        )}
      >
        {formatPrice(price)}
      </span>
      <span className="rounded-md bg-sz-mist px-2 py-0.5 text-[11px] font-semibold text-sz-navy/75">
        Sample data
      </span>
    </div>
  );
}
