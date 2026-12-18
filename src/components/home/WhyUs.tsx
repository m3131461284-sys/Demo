import { m } from 'motion/react';
import { Award, Compass, Headphones, Layers, MapPin, Wrench } from 'lucide-react';
import { companyContent } from '../../data/content';
import { siteCopy } from '../../data/copy';
import { defaultViewport, easeSmooth } from '../../lib/motion';
import { Reveal } from '../motion/Reveal';
import { Stagger, StaggerItem } from '../motion/Stagger';

const whyIcons = [Layers, Wrench, Award, Compass, MapPin, Headphones];

export function WhyUs() {
  return (
    <section aria-labelledby="home-why-heading" className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <Reveal>
        <h2 id="home-why-heading" className="m-0 text-sz-deep">
          {siteCopy.whyUs.heading}
        </h2>
        <p className="mt-2 mb-0 text-base text-sz-navy/85">{siteCopy.whyUs.subline}</p>
      </Reveal>

      <Stagger className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {companyContent.whySplitZone.map((item, idx) => {
          const Icon = whyIcons[idx] ?? Layers;
          return (
            <StaggerItem key={item.number}>
              <div className="h-full rounded-2xl bg-sz-white p-6 shadow-sm ring-1 ring-sz-mid/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center justify-between">
                  <m.span
                    initial={{ scale: 0.85, rotate: -8 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={defaultViewport}
                    transition={{ duration: 0.35, ease: easeSmooth }}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sz-mist text-sz-mid"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </m.span>
                  <span className="num text-xs font-semibold text-sz-mid">{item.number}</span>
                </div>
                <h3 className="mt-4 mb-0 font-display text-lg text-sz-deep">{item.title}</h3>
                <p className="mt-2 mb-0 text-sm text-sz-navy/85">{item.description}</p>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}
