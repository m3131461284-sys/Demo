import { companyContent } from '../../data/content';
import { siteCopy } from '../../data/copy';
import { Reveal } from '../motion/Reveal';
import { Stagger, StaggerItem } from '../motion/Stagger';

export function Industries() {
  return (
    <section
      aria-labelledby="home-industries-heading"
      className="mx-auto max-w-7xl px-4 py-14 md:px-6"
    >
      <Reveal>
        <h2 id="home-industries-heading" className="m-0 text-sz-deep">
          {siteCopy.industries.heading}
        </h2>
        <p className="mt-2 mb-0 text-base text-sz-navy/85">{siteCopy.industries.subline}</p>
      </Reveal>

      <Stagger delay={0.04} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {companyContent.industriesServed.map((ind) => (
          <StaggerItem key={ind.number}>
            <div className="h-full rounded-2xl bg-sz-white p-5 shadow-sm ring-1 ring-sz-mid/10 transition-transform duration-200 hover:-translate-y-1">
              <span className="num text-xs font-semibold text-sz-mid">{ind.number}</span>
              <h3 className="mt-1.5 mb-0 font-display text-base text-sz-deep">{ind.title}</h3>
              <p className="mt-1.5 mb-0 text-xs text-sz-navy/85">{ind.description}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
