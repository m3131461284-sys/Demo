import { useEffect, useMemo, useState } from 'react';
import {
  buildingTypeOptions,
  defaultCalculatorInput,
  sunExposureOptions,
  type CalculatorInput,
} from '../../data/calculator';
import { siteCopy } from '../../data/copy';
import { calculateLoad } from '../../lib/calculateLoad';
import { Reveal } from '../motion/Reveal';
import { AreaSlider } from './AreaSlider';
import { ChoiceChips } from './ChoiceChips';
import { ResultPanel } from './ResultPanel';

const SESSION_KEY = 'sz_calc_v1';

function loadSavedInput(): CalculatorInput {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      const raw = window.sessionStorage.getItem(SESSION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CalculatorInput>;
        const area =
          typeof parsed.area === 'number' && Number.isFinite(parsed.area)
            ? parsed.area
            : defaultCalculatorInput.area;
        const type =
          parsed.type === 'home' || parsed.type === 'office' || parsed.type === 'shop'
            ? parsed.type
            : defaultCalculatorInput.type;
        const exposure =
          parsed.exposure === 'shaded' || parsed.exposure === 'direct'
            ? parsed.exposure
            : defaultCalculatorInput.exposure;
        return { area, type, exposure };
      }
    }
  } catch {
    // Fallback to default if sessionStorage is unavailable
  }
  return defaultCalculatorInput;
}

interface SizeCalculatorProps {
  id?: string;
  showFooterNote?: boolean;
  asHeading?: 'h1' | 'h2';
}

export function SizeCalculator({
  id = 'size-calculator',
  showFooterNote = false,
  asHeading = 'h2',
}: SizeCalculatorProps) {
  const [input, setInput] = useState<CalculatorInput>(() => loadSavedInput());

  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(input));
      }
    } catch {
      // Ignore storage failures
    }
  }, [input]);

  const estimate = useMemo(() => calculateLoad(input), [input]);
  const HeadingTag = asHeading;

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
      <Reveal>
        <div className="rounded-[24px] bg-sz-mist p-6 shadow-sm ring-1 ring-sz-mid/15 md:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col justify-between gap-7 lg:border-r lg:border-sz-mid/20 lg:pr-12">
              <div className="space-y-3">
                <p className="eyebrow m-0">{siteCopy.calculator.eyebrow}</p>
                <HeadingTag id={`${id}-heading`} className="m-0 text-sz-deep">
                  {siteCopy.calculator.heading}
                </HeadingTag>
                <p className="m-0 text-base text-sz-navy/85">{siteCopy.calculator.helper}</p>
              </div>

              <div className="space-y-6">
                <AreaSlider
                  value={input.area}
                  onChange={(area) => setInput((prev) => ({ ...prev, area }))}
                />

                <ChoiceChips
                  id="building-type"
                  label="Building type"
                  options={buildingTypeOptions}
                  value={input.type}
                  onChange={(type) => setInput((prev) => ({ ...prev, type }))}
                />

                <ChoiceChips
                  id="sun-exposure"
                  label="Sun exposure"
                  options={sunExposureOptions.map((o) => ({ value: o.value, label: o.label }))}
                  value={input.exposure}
                  onChange={(exposure) => setInput((prev) => ({ ...prev, exposure }))}
                />
              </div>
            </div>

            <div className="flex items-center">
              <ResultPanel
                input={input}
                estimate={estimate}
                showFooterNote={showFooterNote}
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
