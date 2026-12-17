import { companyContent } from '../../data/content';

export function Values() {
  return (
    <section aria-labelledby="about-values-heading" className="mx-auto max-w-7xl px-4 pb-14 md:px-6">
      <h2 id="about-values-heading" className="m-0 text-sz-deep">
        Core values
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {companyContent.coreValues.map((val) => (
          <div
            key={val.title}
            className="rounded-2xl border-l-4 border-sz-mid bg-sz-white p-5 shadow-sm"
          >
            <h3 className="m-0 font-heading text-lg text-sz-deep">{val.title}</h3>
            <p className="mt-1.5 mb-0 text-sm text-sz-navy/85">{val.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
