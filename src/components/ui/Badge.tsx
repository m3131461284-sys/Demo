import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

export type BadgeTone = 'mist' | 'mid' | 'deep' | 'red' | 'muted';

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const toneMap: Record<BadgeTone, string> = {
  mist: 'bg-sz-mist text-sz-deep',
  mid: 'bg-sz-mid text-sz-white',
  deep: 'bg-sz-deep text-sz-white',
  red: 'bg-sz-red text-sz-white',
  muted: 'bg-sz-navy/15 text-sz-navy/70',
};

export function Badge({ children, tone = 'mist', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold',
        toneMap[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
