import { company } from '../../config/company';

export function StatsStrip() {
  return (
    <section aria-label="Company reported figures" className="bg-sz-white py-10 shadow-xs">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {company.reportedStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border-l-4 border-sz-mid bg-sz-mist p-5"
            >
              <p className="m-0 font-heading text-3xl text-sz-deep">{stat.value}</p>
              <p className="mt-1 mb-0 text-sm font-semibold text-sz-navy">{stat.label}</p>
              <p className="mt-1 mb-0 text-xs text-sz-navy/75">{stat.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
