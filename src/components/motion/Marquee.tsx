import { useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface MarqueeProps {
  children: ReactNode;
  direction?: 'left' | 'right';
  className?: string;
}

export function Marquee({ children, direction = 'left', className }: MarqueeProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div className={cn('flex flex-wrap justify-center gap-4', className)}>{children}</div>
    );
  }

  return (
    <div
      className={cn(
        'sz-marquee-container sz-marquee-mask relative overflow-hidden py-1',
        className,
      )}
    >
      <div
        className={cn(
          'sz-marquee-track gap-4',
          direction === 'left' ? 'sz-marquee-left' : 'sz-marquee-right',
        )}
      >
        <div className="flex shrink-0 items-center gap-4">{children}</div>
        <div aria-hidden="true" className="flex shrink-0 items-center gap-4">
          {children}
        </div>
      </div>
    </div>
  );
}
