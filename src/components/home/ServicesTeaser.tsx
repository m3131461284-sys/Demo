import { m } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { companyContent } from '../../data/content';
import { siteCopy } from '../../data/copy';
import { defaultViewport, easeSmooth } from '../../lib/motion';
import { Reveal } from '../motion/Reveal';
import { Stagger, StaggerItem } from '../motion/Stagger';
import { buttonClasses } from '../ui/buttonStyles';

export function ServicesTeaser() {
  return (
    <section aria-labelledby="home-services-heading" className="bg-sz-white py-14">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="home-services-heading" className="m-0 text-sz-deep">
              {siteCopy.services.heading}
            </h2>
            <p className="mt-2 mb-0 text-base text-sz-navy/85">{siteCopy.services.subline}</p>
          </div>
          <Link to="/services" className={buttonClasses({ variant: 'outline' })}>
            <span>{siteCopy.services.cta}</span>
            <ArrowRight className="sz-arrow-shift h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <Stagger className="mt-8 grid gap-6 md:grid-cols-3">
          {companyContent.coreServiceAreas.map((service) => (
            <StaggerItem key={service.number}>
              <Link
                to="/services"
                className="group flex h-full flex-col rounded-2xl bg-sz-navy p-6 text-sz-white no-underline shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-sz-deep hover:shadow-md"
              >
                <m.span
                  initial={{ scale: 0.85, rotate: -6 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={defaultViewport}
                  transition={{ duration: 0.35, ease: easeSmooth }}
                  className="num inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sz-mid text-sm font-semibold text-sz-white"
                >
                  {service.number}
                </m.span>
                <h3 className="mt-5 mb-0 font-display text-xl text-sz-white">{service.title}</h3>
                <p className="mt-3 mb-0 flex-1 text-sm text-sz-white/85">{service.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-sz-sky">
                  <span>View service details</span>
                  <ArrowRight className="sz-arrow-shift h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
