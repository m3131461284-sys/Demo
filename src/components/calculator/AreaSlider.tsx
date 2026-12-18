import type { CSSProperties } from 'react';
import { calculatorConfig } from '../../data/calculator';
import { AnimatedNumber } from '../motion/AnimatedNumber';

interface AreaSliderProps {
  value: number;
  onChange: (nextArea: number) => void;
}

export function AreaSlider({ value, onChange }: AreaSliderProps) {
  const { min, max, step, unit } = calculatorConfig.area;
  const clampedForSlider = Math.min(max, Math.max(min, value));
  const pct = ((clampedForSlider - min) / (max - min)) * 100;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label htmlFor="calc-area-range" className="text-sm font-semibold text-sz-deep">
          Covered area
        </label>
        <div className="flex items-center gap-2">
          <label htmlFor="calc-area-input" className="sr-only">
            Covered area in square feet
          </label>
          <input
            id="calc-area-input"
            type="number"
            min={min}
            step={step}
            value={Number.isFinite(value) ? value : min}
            onChange={(e) => {
              const raw = Number(e.target.value);
              if (Number.isFinite(raw)) {
                onChange(raw);
              }
            }}
            onBlur={() => {
              if (!Number.isFinite(value) || value < min) {
                onChange(min);
              }
            }}
            className="num min-h-11 w-24 rounded-xl border border-sz-mid/25 bg-sz-white px-3 text-right text-sm font-medium text-sz-deep focus:border-sz-mid"
          />
          <span className="num text-sm font-medium text-sz-navy/80">
            <AnimatedNumber value={Math.min(max, Math.max(min, value))} /> {unit}
          </span>
        </div>
      </div>

      <input
        id="calc-area-range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={clampedForSlider}
        aria-valuetext={`${Math.round(clampedForSlider)} square feet`}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ '--slider-pct': `${pct}%` } as CSSProperties}
        className="sz-range h-11 bg-transparent"
      />

      <div className="num flex items-center justify-between text-xs text-sz-navy/65">
        <span>{min.toLocaleString('en-US')} {unit}</span>
        <span>{max.toLocaleString('en-US')} {unit}</span>
      </div>
    </div>
  );
}
