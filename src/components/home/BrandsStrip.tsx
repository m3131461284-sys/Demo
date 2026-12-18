import { brands, brandsAuthorizationNote } from '../../data/brands';
import { siteCopy } from '../../data/copy';
import { Marquee } from '../motion/Marquee';
import { Reveal } from '../motion/Reveal';

function BrandTile({ name, descriptor }: { name: string; descriptor: string }) {
  return (
    <div className="flex min-w-60 items-center justify-between gap-4 rounded-2xl border-l-4 border-sz-mid bg-sz-white px-5 py-4 shadow-sm ring-1 ring-sz-mid/10">
      <span className="font-display text-lg font-bold text-sz-deep">{name}</span>
      <span className="text-right text-xs font-semibold text-sz-navy/75">{descriptor}</span>
    </div>
  );
}

export function BrandsStrip() {
  const rowOne = brands.slice(0, 5);
  const rowTwo = brands.slice(5);

  return (
    <section
      aria-labelledby="home-brands-heading"
      className="mx-auto max-w-7xl px-4 py-14 md:px-6"
    >
      <Reveal className="space-y-2">
        <h2 id="home-brands-heading" className="m-0 text-sz-deep">
          {siteCopy.brands.heading}
        </h2>
        <p className="m-0 text-base text-sz-navy/85">{siteCopy.brands.subline}</p>
      </Reveal>

      {/* Mobile: single scrolling row */}
      <div className="mt-8 md:hidden">
        <Marquee direction="left">
          {brands.map((brand) => (
            <BrandTile key={brand.id} name={brand.name} descriptor={brand.descriptor} />
          ))}
        </Marquee>
      </div>

      {/* Desktop: two rows moving in opposite directions */}
      <div className="mt-8 hidden space-y-4 md:block">
        <Marquee direction="left">
          {rowOne.map((brand) => (
            <BrandTile key={brand.id} name={brand.name} descriptor={brand.descriptor} />
          ))}
        </Marquee>
        <Marquee direction="right">
          {rowTwo.map((brand) => (
            <BrandTile key={brand.id} name={brand.name} descriptor={brand.descriptor} />
          ))}
        </Marquee>
      </div>

      <Reveal>
        <p className="mt-6 mb-0 rounded-2xl bg-sz-deep px-5 py-4 text-sm text-sz-white">
          {brandsAuthorizationNote}
        </p>
      </Reveal>
    </section>
  );
}
