import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  description?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ id, label, description, className, ...props }, ref) => {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-');
    const descId = description ? `${inputId}-desc` : undefined;

    return (
      <label
        htmlFor={inputId}
        className={cn(
          'flex min-h-11 cursor-pointer items-start gap-3 rounded-xl px-1 py-1.5 text-sm text-sz-navy select-none',
          className,
        )}
      >
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          aria-describedby={descId}
          className="mt-0.5 h-5 w-5 shrink-0 rounded border-sz-mid/40 accent-sz-mid"
          {...props}
        />
        <span className="space-y-0.5">
          <span className="block font-semibold text-sz-navy">{label}</span>
          {description && (
            <span id={descId} className="block text-xs text-sz-navy/75">
              {description}
            </span>
          )}
        </span>
      </label>
    );
  },
);

Checkbox.displayName = 'Checkbox';
