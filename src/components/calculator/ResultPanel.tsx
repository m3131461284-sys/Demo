import { AnimatePresence, m } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { CalculatorInput } from '../../data/calculator';
import { siteCopy } from '../../data/copy';
import {
  buildCalculatorWhatsappUrl,
  buildCapacityShopUrl,
  buildSurveyContactUrl,
  formatTons,
  type LoadEstimate,
} from '../../lib/calculateLoad';
import { easeSmooth } from '../../lib/motion';
import { AnimatedNumber } from '../motion/AnimatedNumber';
import { buttonClasses } from '../ui/buttonStyles';
import { LoadGauge } from './LoadGauge';

interface ResultPanelProps {
  input: CalculatorInput;
  estimate: LoadEstimate;
  showFooterNote?: boolean;
}

export function ResultPanel({ input, estimate, showFooterNote = false }: ResultPanelProps) {
  const [liveText, setLiveText] = useState(
    `Estimated ${estimate.tonsLabel} Ton, approximately ${estimate.btu.toLocaleString('en-US')} BTU per hour. ${estimate.assumptionText}`,
  );
  const [glowKey, setGlowKey] = useState(0);

  // Debounce screen reader updates by 400ms so dragging doesn't flood aria-live
  useEffect(() => {
    const timer = setTimeout(() => {
      setLiveText(
        `Estimated ${estimate.tonsLabel} Ton, approximately ${estimate.btu.toLocaleString('en-US')} BTU per hour. ${estimate.assumptionText}`,
      );
    }, 400);
    return () => clearTimeout(timer);
  }, [estimate.tonsLabel, estimate.btu, estimate.assumptionText]);

  useEffect(() => {
    setGlowKey((k) => k + 1);
  }, [estimate.tons]);

  const surveyUrl = buildSurveyContactUrl(input, estimate);
  const shopUrl = buildCapacityShopUrl(estimate.tons);
  const waUrl = buildCalculatorWhatsappUrl(input, estimate);

  return (
    <div className="relative flex flex-col justify-between gap-6">
      {/* One brief soft glow pulse when result changes */}
      {glowKey > 1 && (
        <span
          key={glowKey}
          aria-hidden="true"
          className="sz-glow-pulse pointer-events-none absolute -inset-3 rounded-2xl ring-2 ring-sz-sky/50"
        />
      )}

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveText}
      </div>

      <div className="space-y-2">
        <p className="eyebrow m-0">{siteCopy.calculator.resultEyebrow}</p>

        <div className="flex flex-wrap items-center gap-5 pt-1">
          <div className="flex items-baseline gap-2.5">
            <AnimatedNumber
              value={estimate.tons}
              format={(n) => formatTons(Math.round(n * 2) / 2)}
              durationMs={180}
              className="font-display text-6xl leading-none font-extrabold tracking-tight text-sz-deep sm:text-7xl lg:text-[7rem]"
            />
            <span className="font-display text-2xl font-bold text-sz-mid sm:text-3xl">Ton</span>
          </div>
          <LoadGauge fraction={estimate.gaugeFraction} />
        </div>

        <p className="num m-0 text-lg font-medium text-sz-navy/85">
          ≈{' '}
          <AnimatedNumber
            value={estimate.btu}
            format={(n) => Math.round(n).toLocaleString('en-US')}
            durationMs={180}
          />{' '}
          BTU/hr
        </p>
      </div>

      <div className="border-t border-sz-mid/20 pt-5 space-y-3">
        <AnimatePresence mode="wait">
          <m.p
            key={estimate.assumptionText}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: easeSmooth }}
            className="m-0 text-sm text-sz-navy"
          >
            {estimate.assumptionText}
          </m.p>
        </AnimatePresence>

        <p className="m-0 text-sm text-sz-navy/80">
          {estimate.guidance.text}{' '}
          <Link
            to={`/shop/${estimate.guidance.categorySlug}`}
            className="font-semibold text-sz-mid no-underline hover:text-sz-deep hover:underline"
          >
            {estimate.guidance.linkLabel}
          </Link>
        </p>

        {estimate.isOverMax && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-sz-white p-3.5 text-sm text-sz-navy ring-1 ring-sz-mid/20">
            <span>{siteCopy.calculator.overMaxNote}</span>
            <Link to="/contact" className={buttonClasses({ variant: 'outline', size: 'sm' })}>
              {siteCopy.calculator.overMaxCta}
            </Link>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <Link to={surveyUrl} className={buttonClasses({ variant: 'primary', size: 'lg' })}>
            <span>{siteCopy.calculator.primaryCta}</span>
            <ArrowRight className="sz-arrow-shift h-4 w-4" aria-hidden="true" />
          </Link>
          <span className="text-xs font-medium text-sz-navy/75">
            {siteCopy.calculator.ctaNote}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm font-semibold">
          <Link
            to={shopUrl}
            className="group inline-flex min-h-11 items-center gap-1.5 text-sz-deep no-underline hover:text-sz-mid hover:underline"
          >
            <span>See {estimate.tonsLabel} Ton systems</span>
            <ArrowRight className="sz-arrow-shift h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 text-sz-mid no-underline hover:text-sz-deep hover:underline"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{siteCopy.calculator.whatsappLabel}</span>
          </a>
        </div>

        {showFooterNote && (
          <p className="m-0 text-xs text-sz-navy/70">{siteCopy.calculator.footerNote}</p>
        )}
      </div>
    </div>
  );
}
