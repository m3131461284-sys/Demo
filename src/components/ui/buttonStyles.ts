import { cn } from '../../lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'outlineLight' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export function buttonClasses({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}): string {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-sz-sky disabled:cursor-not-allowed disabled:bg-sz-navy/40 disabled:text-sz-white disabled:border-transparent no-underline';

  const variants: Record<ButtonVariant, string> = {
    primary:
      size === 'sm'
        ? 'bg-sz-deep text-sz-white hover:bg-sz-mid'
        : 'bg-sz-mid text-sz-white hover:bg-sz-deep',
    secondary: 'bg-sz-deep text-sz-white hover:bg-sz-mid',
    outline: 'border border-sz-deep bg-sz-white text-sz-deep hover:bg-sz-mist',
    outlineLight:
      'border-2 border-sz-white bg-transparent text-sz-white hover:bg-sz-white hover:text-sz-deep',
    ghost: 'bg-transparent text-sz-deep hover:bg-sz-mist',
  };

  const sizes: Record<ButtonSize, string> = {
    sm: 'min-h-11 px-3.5 py-2 text-sm',
    md: 'min-h-11 px-5 py-2.5 text-base',
    lg: 'min-h-12 px-6 py-3 text-base',
  };

  return cn(base, variants[variant], sizes[size], className);
}
