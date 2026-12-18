import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ILLUSTRATIVE_EQUIPMENT_CAPTION } from '../../data/categories';
import { siteCopy } from '../../data/copy';
import { categoryImages } from '../../data/media';
import { easeSmooth } from '../../lib/motion';
import { buttonClasses } from '../ui/buttonStyles';
import { PlaceholderImage } from '../ui/PlaceholderImage';

export function Hero() {
  const reducedMotion = useReducedMotion();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [tabHidden, setTabHidden] = useState(false);

  const phrases = siteCopy.hero.rotatingPhrases;
  const words = siteCopy.hero.headline.split(' ');

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = setInterval(() => {
      setPhraseIdx((idx) => (idx + 1) % phrases.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [reducedMotion, phrases.length]);

  return (
    <section
      className={`sz-blue-gradient relative overflow-hidden px-4 py-14 text-sz-white md:px-6 md:py-20 ${
        tabHidden ? 'sz-airflow-paused' : ''
      }`}
    >
      {/* Subtle drifting airflow SVG lines (single continuous loop, pauses when tab hidden) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 420"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M-80 120 C 260 60, 560 180, 1280 90"
          fill="none"
          stroke="var(--sz-white)"
          strokeWidth="1.5"
          className="sz-airflow-line"
        />
        <path
          d="M-80 210 C 320 150, 680 270, 1280 190"
          fill="none"
          stroke="var(--sz-white)"
          strokeWidth="1.25"
          style={{ animationDelay: '-3s' }}
          className="sz-airflow-line"
        />
        <path
          d="M-80 310 C 290 250, 740 370, 1280 295"
          fill="none"
          stroke="var(--sz-white)"
          strokeWidth="1"
          style={{ animationDelay: '-6s' }}
          className="sz-airflow-line"
        />
      </svg>

      {/* Faint white diagonal sweep at bottom right per Style Guide */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-2/3 -rotate-6 bg-sz-white/10"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <m.span
              initial={reducedMotion ? false : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: easeSmooth }}
              className="inline-block rounded-lg bg-sz-red px-3 py-1.5 text-xs font-semibold tracking-wide text-sz-white"
            >
              Domestic &amp; commercial air conditioning
            </m.span>
            <span className="text-xs font-semibold tracking-[0.08em] uppercase text-sz-white/90">
              {siteCopy.hero.eyebrow}
            </span>
          </div>

          <h1 className="m-0 font-display text-sz-white">
            {words.map((word, idx) => (
              <m.span
                key={`${word}-${idx}`}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06, duration: 0.55, ease: easeSmooth }}
                className="mr-3 inline-block"
              >
                {word}
              </m.span>
            ))}
          </h1>

          <div className="flex min-h-8 items-center gap-2 text-lg font-medium text-sz-white/95 md:text-xl">
            <span>{siteCopy.hero.rotatingPrefix}</span>
            <span className="relative inline-flex h-8 min-w-36 overflow-hidden align-middle">
              {reducedMotion ? (
                <span className="font-semibold text-sz-white">{phrases[0]}</span>
              ) : (
                <AnimatePresence mode="wait">
                  <m.span
                    key={phrases[phraseIdx]}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.3, ease: easeSmooth }}
                    className="font-semibold text-sz-white"
                  >
                    {phrases[phraseIdx]}
                  </m.span>
                </AnimatePresence>
              )}
            </span>
          </div>

          <p className="m-0 max-w-2xl text-base text-sz-white/90 md:text-lg">
            {siteCopy.hero.subline}
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#size-calculator"
              className={buttonClasses({
                variant: 'primary',
                size: 'lg',
                className: 'ring-2 ring-sz-white/30',
              })}
            >
              <span>{siteCopy.hero.primaryCta}</span>
              <ArrowRight className="sz-arrow-shift h-4 w-4" aria-hidden="true" />
            </a>
            <Link to="/shop" className={buttonClasses({ variant: 'outlineLight', size: 'lg' })}>
              {siteCopy.hero.secondaryCta}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="sz-float-slow overflow-hidden rounded-2xl bg-sz-white/95 p-4 text-sz-navy shadow-xl">
            <PlaceholderImage
              src={categoryImages.vrf}
              alt={`Multi-zone air-conditioning system — ${ILLUSTRATIVE_EQUIPMENT_CAPTION}`}
              width={912}
              height={474}
              loading="eager"
              className="aspect-[16/10] w-full rounded-xl bg-sz-mist object-contain p-2"
            />
            <p className="mt-2.5 mb-0 text-center text-xs font-semibold text-sz-navy/75">
              {ILLUSTRATIVE_EQUIPMENT_CAPTION}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
