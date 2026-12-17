import { companyContent } from '../../data/content';

export function Industries() {
  return (
    <section aria-labelledby="home-industries-heading" className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <h2 id="home-industries-heading" className="m-0 text-sz-deep">
        Solutions across sectors
      </h2>
      <p className="mt-2 mb-0 text-base text-sz-navy/85">
        Experience supporting varied building types and customer needs.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {companyContent.industriesServed.map((ind) => (
          <div
            key={ind.number}
            className="rounded-2xl bg-sz-white p-5 shadow-sm ring-1 ring-sz-mid/10"
          >
            <span className="text-xs font-semibold text-sz-mid">{ind.number}</span>
            <h3 className="mt-1.5 mb-0 font-heading text-base text-sz-deep">{ind.title}</h3>
            <p className="mt-1.5 mb-0 text-xs text-sz-navy/85">{ind.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
