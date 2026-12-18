import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categories, ILLUSTRATIVE_EQUIPMENT_CAPTION } from '../../data/categories';
import { siteCopy } from '../../data/copy';
import { Reveal } from '../motion/Reveal';
import { Stagger, StaggerItem } from '../motion/Stagger';
import { PlaceholderImage } from '../ui/PlaceholderImage';

export function CategoryTiles() {
  return (
    <section
      aria-labelledby="home-categories-heading"
      className="mx-auto max-w-7xl px-4 py-14 md:px-6"
    >
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="home-categories-heading" className="m-0 text-sz-deep">
            {siteCopy.categories.heading}
          </h2>
          <p className="mt-2 mb-0 text-base text-sz-navy/85">{siteCopy.categories.subline}</p>
        </div>
        <Link
          to="/shop"
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-sz-mid no-underline hover:text-sz-deep hover:underline"
        >
          <span>{siteCopy.categories.linkLabel}</span>
          <ArrowRight className="sz-arrow-shift h-4 w-4" aria-hidden="true" />
        </Link>
      </Reveal>

      <Stagger className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <StaggerItem key={cat.slug}>
            <Link
              to={`/shop/${cat.slug}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-sz-white shadow-sm ring-1 ring-sz-mid/10 no-underline transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-sz-mist p-3">
                <PlaceholderImage
                  src={cat.image}
                  alt={`${cat.name} — ${ILLUSTRATIVE_EQUIPMENT_CAPTION}`}
                  width={494}
                  height={477}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.06]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex h-9 w-9 translate-x-2 items-center justify-center rounded-full bg-sz-deep text-sz-white opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="m-0 font-display text-lg text-sz-deep group-hover:text-sz-mid">
                  {cat.name}
                </h3>
                <p className="mt-1.5 mb-0 text-sm text-sz-navy/85">{cat.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sz-mid">
                  <span>View systems</span>
                  <ArrowRight className="sz-arrow-shift h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
