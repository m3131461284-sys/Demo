import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { companyContent } from '../../data/content';
import { buttonClasses } from '../ui/buttonStyles';

export function ServicesTeaser() {
  return (
    <section aria-labelledby="home-services-heading" className="bg-sz-white py-14">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="home-services-heading" className="m-0 text-sz-deep">
              Three core service areas
            </h2>
            <p className="mt-2 mb-0 text-base text-sz-navy/85">
              Tailored air-conditioning solutions for homes, businesses and ongoing equipment care.
            </p>
          </div>
          <Link to="/services" className={buttonClasses({ variant: 'outline' })}>
            <span>Explore services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {companyContent.coreServiceAreas.map((service) => (
            <Link
              key={service.number}
              to="/services"
              className="group flex flex-col rounded-2xl bg-sz-navy p-6 text-sz-white no-underline shadow-sm transition-colors hover:bg-sz-deep"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sz-mid font-heading text-sm text-sz-white">
                {service.number}
              </span>
              <h3 className="mt-5 mb-0 font-heading text-xl text-sz-white">{service.title}</h3>
              <p className="mt-3 mb-0 flex-1 text-sm text-sz-white/85">{service.description}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-sz-sky">
                <span>View service details</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
