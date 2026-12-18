import { m } from 'motion/react';
import { Wind } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buttonClasses } from '../components/ui/buttonStyles';
import { SeoHead } from '../components/ui/SeoHead';
import { siteCopy } from '../data/copy';

export default function NotFound() {
  return (
    <>
      <SeoHead title="Page Not Found" />
      <section className="mx-auto max-w-3xl px-4 py-20 text-center md:px-6">
        <div className="rounded-2xl bg-sz-white p-10 shadow-sm ring-1 ring-sz-mid/10">
          <m.div
            animate={{ x: [-4, 4, -4] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-sz-mist text-sz-mid"
          >
            <Wind className="h-8 w-8" aria-hidden="true" />
          </m.div>
          <p className="num m-0 text-sm font-semibold uppercase tracking-wide text-sz-red">
            Error 404
          </p>
          <h1 className="mt-2 mb-0 text-sz-deep">{siteCopy.microcopy.notFoundHeading}</h1>
          <p className="mt-4 text-base text-sz-navy">{siteCopy.microcopy.notFoundBody}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/" className={buttonClasses({ variant: 'primary' })}>
              {siteCopy.microcopy.notFoundHome}
            </Link>
            <Link to="/shop" className={buttonClasses({ variant: 'outline' })}>
              {siteCopy.microcopy.notFoundShop}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
