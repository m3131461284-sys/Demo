import { m } from 'motion/react';
import { companyContent } from '../../data/content';
import { siteCopy } from '../../data/copy';
import { defaultViewport, easeSmooth } from '../../lib/motion';
import { Reveal } from '../motion/Reveal';

export function ProcessSteps() {
  return (
    <section aria-labelledby="home-process-heading" className="bg-sz-white py-14">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal>
          <h2 id="home-process-heading" className="m-0 text-sz-deep">
            {siteCopy.process.heading}
          </h2>
          <p className="mt-2 mb-0 text-base text-sz-navy/85">{siteCopy.process.subline}</p>
        </Reveal>

        <div className="relative mt-10">
          {/* Vertical connector line drawing on scroll (mobile/tablet) */}
          <m.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={defaultViewport}
            transition={{ duration: 0.9, ease: easeSmooth }}
            className="absolute top-6 bottom-6 left-5 w-0.5 origin-top bg-sz-mid/40 lg:hidden"
          />

          {/* Horizontal connector line drawing on scroll (desktop) */}
          <m.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={defaultViewport}
            transition={{ duration: 0.9, ease: easeSmooth }}
            className="absolute top-10 right-12 left-12 hidden h-0.5 origin-left bg-sz-mid/40 lg:block"
          />

          <ol className="relative m-0 grid list-none gap-4 p-0 lg:grid-cols-5">
            {companyContent.processSteps.map((step, idx) => (
              <m.li
                key={step.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={defaultViewport}
                transition={{ delay: idx * 0.14, duration: 0.45, ease: easeSmooth }}
                className="relative flex items-start gap-4 rounded-2xl bg-sz-mist p-5 ring-1 ring-sz-mid/10 lg:flex-col"
              >
                <m.span
                  initial={{ backgroundColor: 'var(--sz-white)', color: 'var(--sz-deep)' }}
                  whileInView={{ backgroundColor: 'var(--sz-mid)', color: 'var(--sz-white)' }}
                  viewport={defaultViewport}
                  transition={{ delay: idx * 0.14 + 0.1, duration: 0.35 }}
                  className="num relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-semibold shadow-xs ring-2 ring-sz-white"
                >
                  {step.number}
                </m.span>
                <div>
                  <h3 className="m-0 font-display text-base text-sz-deep lg:mt-2">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 mb-0 text-xs text-sz-navy/85">{step.description}</p>
                </div>
              </m.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
