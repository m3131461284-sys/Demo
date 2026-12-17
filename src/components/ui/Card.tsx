import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('rounded-2xl bg-sz-white p-6 shadow-sm ring-1 ring-sz-mid/10', className)}
      {...props}
    />
  );
}
