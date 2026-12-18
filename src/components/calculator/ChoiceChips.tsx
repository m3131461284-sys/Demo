import { m } from 'motion/react';
import { KeyboardEvent, useRef } from 'react';
import { cn } from '../../lib/cn';
import { springSnappy } from '../../lib/motion';

export interface ChoiceOption<T extends string> {
  value: T;
  label: string;
}

interface ChoiceChipsProps<T extends string> {
  id: string;
  label: string;
  options: ChoiceOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

export function ChoiceChips<T extends string>({
  id,
  label,
  options,
  value,
  onChange,
}: ChoiceChipsProps<T>) {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % options.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + options.length) % options.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = options.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextOption = options[nextIndex];
      if (nextOption) {
        onChange(nextOption.value);
        buttonRefs.current[nextIndex]?.focus();
      }
    }
  };

  return (
    <div className="space-y-2.5">
      <p id={`${id}-label`} className="m-0 text-sm font-semibold text-sz-deep">
        {label}
      </p>
      <div
        role="radiogroup"
        aria-labelledby={`${id}-label`}
        className="flex flex-wrap gap-2.5"
      >
        {options.map((opt, idx) => {
          const selected = opt.value === value;
          return (
            <m.button
              key={opt.value}
              ref={(el) => {
                buttonRefs.current[idx] = el;
              }}
              type="button"
              role="radio"
              aria-checked={selected}
              tabIndex={selected ? 0 : -1}
              whileTap={{ scale: 0.96 }}
              onClick={() => onChange(opt.value)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={cn(
                'relative inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors',
                selected
                  ? 'text-sz-white'
                  : 'border border-sz-mid/25 bg-sz-white text-sz-navy hover:border-sz-mid hover:text-sz-deep',
              )}
            >
              {selected && (
                <m.span
                  layoutId={`calc-chip-${id}`}
                  transition={springSnappy}
                  className="absolute inset-0 rounded-xl bg-sz-navy shadow-sm"
                />
              )}
              <span className="relative z-10">{opt.label}</span>
            </m.button>
          );
        })}
      </div>
    </div>
  );
}
