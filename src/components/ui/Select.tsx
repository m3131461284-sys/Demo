import { forwardRef, type SelectHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: SelectOption[];
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ id, label, options, error, className, required, ...props }, ref) => {
    const selectId = id ?? label.toLowerCase().replace(/\s+/g, '-');
    const errorId = error ? `${selectId}-error` : undefined;

    return (
      <div className="space-y-1.5">
        <label htmlFor={selectId} className="block text-sm font-semibold text-sz-deep">
          {label}
          {required && <span className="ml-1 text-sz-red">*</span>}
        </label>
        <select
          ref={ref}
          id={selectId}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          required={required}
          className={cn(
            'min-h-11 w-full rounded-xl border bg-sz-white px-3.5 py-2 text-base text-sz-navy',
            error ? 'border-sz-red' : 'border-sz-mid/30 focus:border-sz-mid',
            className,
          )}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && (
          <p id={errorId} role="alert" className="m-0 text-xs font-semibold text-sz-red">
            {error}
          </p>
        )}
      </div>
    );
  },
);

Select.displayName = 'Select';
