import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categories, ILLUSTRATIVE_EQUIPMENT_CAPTION } from '../../data/categories';
import { PlaceholderImage } from '../ui/PlaceholderImage';

export function CategoryTiles() {
  return (
    <section aria-labelledby="home-categories-heading" className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="home-categories-heading" className="m-0 text-sz-deep">
            Shop by category
          </h2>
          <p className="mt-2 mb-0 text-base text-sz-navy/85">
            Six air-conditioning system formats for residential and commercial spaces.
          </p>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-sz-mid no-underline hover:text-sz-deep hover:underline"
        >
          <span>Browse all categories</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            to={`/shop/${cat.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl bg-sz-white shadow-sm ring-1 ring-sz-mid/10 no-underline transition-shadow hover:shadow-md"
          >
            <div className="aspect-[16/10] bg-sz-mist p-3">
              <PlaceholderImage
                src={cat.image}
                alt={`${cat.name} — ${ILLUSTRATIVE_EQUIPMENT_CAPTION}`}
                width={494}
                height={477}
                className="h-full w-full object-contain transition-transform group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="m-0 font-heading text-lg text-sz-deep group-hover:text-sz-mid">
                {cat.name}
              </h3>
              <p className="mt-1.5 mb-0 text-sm text-sz-navy/85">{cat.tagline}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sz-mid">
                <span>View systems</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
