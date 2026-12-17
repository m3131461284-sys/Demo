import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ id, label, error, hint, className, required, ...props }, ref) => {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-');
    const hintId = hint ? `${inputId}-hint` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

    return (
      <div className="space-y-1.5">
        <label htmlFor={inputId} className="block text-sm font-semibold text-sz-deep">
          {label}
          {required && <span className="ml-1 text-sz-red">*</span>}
        </label>
        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          required={required}
          className={cn(
            'min-h-11 w-full rounded-xl border bg-sz-white px-3.5 py-2 text-base text-sz-navy placeholder:text-sz-navy/50',
            error ? 'border-sz-red' : 'border-sz-mid/30 focus:border-sz-mid',
            className,
          )}
          {...props}
        />
        {hint && !error && (
          <p id={hintId} className="m-0 text-xs text-sz-navy/75">
            {hint}
          </p>
        )}
        {error && (
          <p id={errorId} role="alert" className="m-0 text-xs font-semibold text-sz-red">
            {error}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';
