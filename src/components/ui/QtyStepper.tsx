import { AnimatePresence, m } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { cn } from '../../lib/cn';

interface QtyStepperProps {
  value: number;
  min?: number;
  max: number;
  onChange: (next: number) => void;
  label?: string;
  className?: string;
}

export function QtyStepper({
  value,
  min = 1,
  max,
  onChange,
  label = 'Quantity',
  className,
}: QtyStepperProps) {
  const safeMax = Math.max(min, max);

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-xl border border-sz-mid/25 bg-sz-white',
        className,
      )}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Decrease ${label.toLowerCase()}`}
        className="inline-flex h-11 w-11 items-center justify-center rounded-l-xl text-sz-deep transition-colors hover:bg-sz-mist active:scale-95 disabled:cursor-not-allowed disabled:text-sz-navy/40"
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>
      <span
        aria-live="polite"
        className="num relative inline-flex h-11 min-w-10 items-center justify-center overflow-hidden px-2 text-sm font-semibold text-sz-navy"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <m.span
            key={value}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.14 }}
          >
            {value}
          </m.span>
        </AnimatePresence>
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(safeMax, value + 1))}
        disabled={value >= safeMax}
        aria-label={`Increase ${label.toLowerCase()}`}
        className="inline-flex h-11 w-11 items-center justify-center rounded-r-xl text-sz-deep transition-colors hover:bg-sz-mist active:scale-95 disabled:cursor-not-allowed disabled:text-sz-navy/40"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
