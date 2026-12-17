import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { company, DEMO_MODE } from '../config/company';

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | {company.name}</title>
        {DEMO_MODE && <meta name="robots" content="noindex" />}
      </Helmet>
      <section className="mx-auto max-w-3xl px-4 py-20 text-center md:px-6">
        <div className="rounded-2xl bg-sz-white p-10 shadow-sm">
          <p className="m-0 text-sm font-semibold uppercase tracking-wide text-sz-red">Error 404</p>
          <h1 className="mt-2 mb-0 text-sz-deep">Page not found</h1>
          <p className="mt-4 text-sz-navy">
            The page you requested does not exist or may have moved.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="inline-flex min-h-11 items-center rounded-xl bg-sz-mid px-6 py-2.5 text-base font-semibold text-sz-white no-underline hover:bg-sz-deep"
            >
              Return home
            </Link>
            <Link
              to="/shop"
              className="inline-flex min-h-11 items-center rounded-xl border border-sz-deep px-6 py-2.5 text-sm font-semibold text-sz-deep no-underline hover:bg-sz-mist"
            >
              Browse shop
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
