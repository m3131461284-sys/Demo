import { Industries } from '../components/home/Industries';
import { ProcessSteps } from '../components/home/ProcessSteps';
import { Reveal } from '../components/motion/Reveal';
import { Stagger, StaggerItem } from '../components/motion/Stagger';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EnquiryForm } from '../components/ui/EnquiryForm';
import { SeoHead } from '../components/ui/SeoHead';
import { companyContent } from '../data/content';

export default function Services() {
  return (
    <>
      <SeoHead
        title="Services"
        description="Commercial systems, domestic systems, maintenance agreements, copper piping, system selection and HVAC support from Split Zone."
      />

      <section className="border-b border-sz-mid/15 bg-sz-white">
        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Services' }]} />
          <Reveal>
            <h1 className="mt-2 mb-0 text-sz-deep">Complete HVAC solutions</h1>
            <p className="mt-2 mb-0 max-w-2xl text-base text-sz-navy/85">
              Professional equipment supply, installation and ongoing service for every environment.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="services-core-heading" className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <Reveal>
          <h2 id="services-core-heading" className="m-0 text-sz-deep">
            Three core service areas
          </h2>
        </Reveal>
        <Stagger className="mt-6 grid gap-6 md:grid-cols-3">
          {companyContent.coreServiceAreas.map((service) => (
            <StaggerItem key={service.number}>
              <div className="h-full rounded-2xl bg-sz-navy p-6 text-sz-white shadow-sm">
                <span className="num inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sz-mid text-sm font-semibold text-sz-white">
                  {service.number}
                </span>
                <h3 className="mt-4 mb-0 font-display text-xl text-sz-white">{service.title}</h3>
                <p className="mt-2.5 mb-0 text-sm text-sz-white/90">{service.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section aria-labelledby="services-support-heading" className="bg-sz-white py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <h2 id="services-support-heading" className="m-0 text-sz-deep">
              Complete HVAC support
            </h2>
            <p className="mt-2 mb-0 text-base text-sz-navy/85">
              From equipment procurement to installation and maintenance requirements.
            </p>
          </Reveal>
          <Stagger className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {companyContent.hvacSupport.map((item) => (
              <StaggerItem key={item.number}>
                <div className="h-full rounded-2xl bg-sz-mist p-6 ring-1 ring-sz-mid/10">
                  <span className="num text-xs font-semibold text-sz-mid">{item.number}</span>
                  <h3 className="mt-1.5 mb-0 font-display text-lg text-sz-deep">{item.title}</h3>
                  <p className="mt-2 mb-0 text-sm text-sz-navy">{item.description}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <ProcessSteps />
      <Industries />

      <section aria-label="Request a consultation" className="mx-auto max-w-4xl px-4 pb-16 md:px-6">
        <Reveal>
          <EnquiryForm
            mode="consultation"
            title="Request a consultation"
            description="Tell us about your home, office, or commercial project and our team will review suitable system options."
          />
        </Reveal>
      </section>
    </>
  );
}
