import { brands, brandsAuthorizationNote } from '../../data/brands';

export function BrandsStrip() {
  return (
    <section aria-labelledby="home-brands-heading" className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <div className="space-y-2">
        <h2 id="home-brands-heading" className="m-0 text-sz-deep">
          A portfolio of leading brands
        </h2>
        <p className="m-0 text-base text-sz-navy/85">
          Split Zone offers air-conditioning equipment across nine leading brands.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {brands.map((brand) => (
          <div
            key={brand.id}
            className="flex items-center justify-between gap-4 rounded-2xl border-l-4 border-sz-mid bg-sz-white px-5 py-4 shadow-sm"
          >
            <span className="font-heading text-lg text-sz-deep">{brand.name}</span>
            <span className="text-right text-xs font-semibold text-sz-navy/75">
              {brand.descriptor}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-6 mb-0 rounded-2xl bg-sz-deep px-5 py-4 text-sm text-sz-white">
        {brandsAuthorizationNote}
      </p>
    </section>
  );
}
