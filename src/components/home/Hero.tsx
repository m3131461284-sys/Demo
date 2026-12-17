import { Link } from 'react-router-dom';
import { ILLUSTRATIVE_EQUIPMENT_CAPTION } from '../../data/categories';
import { companyContent } from '../../data/content';
import { categoryImages } from '../../data/media';
import { buttonClasses } from '../ui/buttonStyles';
import { PlaceholderImage } from '../ui/PlaceholderImage';

export function Hero() {
  return (
    <section className="sz-blue-gradient relative overflow-hidden px-4 py-14 text-sz-white md:px-6 md:py-20">
      {/* Faint white diagonal sweep at bottom right per Style Guide */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-2/3 -rotate-6 bg-sz-white/10"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <span className="inline-block rounded-lg bg-sz-red px-3 py-1.5 text-xs font-semibold tracking-wide text-sz-white">
            {companyContent.hero.banner}
          </span>
          <h1 className="m-0 font-heading text-sz-white">{companyContent.hero.headline}</h1>
          <p className="m-0 max-w-2xl text-lg text-sz-white/95 md:text-xl">
            {companyContent.hero.subline}
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              to="/shop"
              className={buttonClasses({
                variant: 'primary',
                size: 'lg',
                className: 'ring-2 ring-sz-white/30',
              })}
            >
              {companyContent.hero.primaryCta}
            </Link>
            <Link to="/contact" className={buttonClasses({ variant: 'outlineLight', size: 'lg' })}>
              {companyContent.hero.secondaryCta}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl bg-sz-white/95 p-4 text-sz-navy shadow-xl">
            <PlaceholderImage
              src={categoryImages.vrf}
              alt={`Multi-zone air-conditioning system — ${ILLUSTRATIVE_EQUIPMENT_CAPTION}`}
              width={912}
              height={474}
              loading="eager"
              className="aspect-[16/10] w-full rounded-xl bg-sz-mist object-contain p-2"
            />
            <p className="mt-2.5 mb-0 text-center text-xs font-semibold text-sz-navy/75">
              {ILLUSTRATIVE_EQUIPMENT_CAPTION}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
