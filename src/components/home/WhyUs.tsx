import { companyContent } from '../../data/content';

export function WhyUs() {
  return (
    <section aria-labelledby="home-why-heading" className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <div>
        <h2 id="home-why-heading" className="m-0 text-sz-deep">
          One roof. More value.
        </h2>
        <p className="mt-2 mb-0 text-base text-sz-navy/85">
          Why customers choose an experienced multi-brand HVACR solutions provider.
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {companyContent.whySplitZone.map((item) => (
          <div
            key={item.number}
            className="rounded-2xl bg-sz-white p-6 shadow-sm ring-1 ring-sz-mid/10"
          >
            <span className="text-xs font-semibold text-sz-mid">{item.number}</span>
            <h3 className="mt-2 mb-0 font-heading text-lg text-sz-deep">{item.title}</h3>
            <p className="mt-2 mb-0 text-sm text-sz-navy/85">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
