import { Link } from 'react-router-dom';
import { Globe, Mail, MapPin, Phone, RotateCcw } from 'lucide-react';
import logo from '../../assets/brand/split-zone-logo.png';
import { company, DEMO_MODE } from '../../config/company';
import { footerCategories, primaryNav } from '../../config/nav';
import { siteCopy } from '../../data/copy';

interface FooterProps {
  onResetDemoData?: () => void;
}

export function Footer({ onResetDemoData }: FooterProps) {
  const handleReset = () => {
    if (onResetDemoData) {
      onResetDemoData();
      return;
    }
    try {
      window.localStorage.removeItem('sz_cart_v1');
      window.localStorage.removeItem('sz_orders_v1');
      window.localStorage.removeItem('sz_stock_v1');
    } catch {
      // ignore storage errors in restricted environments
    }
    window.location.reload();
  };

  return (
    <footer className="bg-sz-deep text-sz-white">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-3 rounded-2xl bg-sz-white p-3 no-underline"
            >
              <img
                src={logo}
                alt={company.name}
                width={64}
                height={64}
                className="h-16 w-auto object-contain"
              />
              <div>
                <span className="block font-heading text-lg text-sz-deep">{company.name}</span>
                <span className="block text-xs text-sz-navy">{company.descriptor}</span>
              </div>
            </Link>
            <p className="m-0 text-sm text-sz-white/90">{siteCopy.footer.tagline}</p>
            <p className="m-0 text-xs text-sz-white/80">
              Established <span className="num">{company.established}</span> · Lahore, Pakistan
            </p>
          </div>

          <div>
            <h2 className="mb-4 font-heading text-base text-sz-white">Quick links</h2>
            <ul className="m-0 flex list-none flex-col gap-2 p-0 text-sm">
              {primaryNav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block py-1 text-sz-white/90 no-underline hover:text-sz-sky"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 font-heading text-base text-sz-white">Categories</h2>
            <ul className="m-0 flex list-none flex-col gap-2 p-0 text-sm">
              {footerCategories.map((cat) => (
                <li key={cat.to}>
                  <Link
                    to={cat.to}
                    className="inline-block py-1 text-sz-white/90 no-underline hover:text-sz-sky"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 text-sm">
            <h2 className="mb-4 font-heading text-base text-sz-white">Contact</h2>
            <p className="m-0 flex items-start gap-2 text-sz-white/90">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sz-sky" aria-hidden="true" />
              <span>{company.address}</span>
            </p>
            <div className="flex items-start gap-2 text-sz-white/90">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sz-sky" aria-hidden="true" />
              <div className="space-y-1">
                <p className="m-0 text-xs uppercase tracking-wide text-sz-sky">Consultation</p>
                <p className="num m-0">{company.phones.consultation.join(' · ')}</p>
                <p className="m-0 pt-1 text-xs uppercase tracking-wide text-sz-sky">Sales</p>
                <p className="num m-0">{company.phones.sales.join(' · ')}</p>
              </div>
            </div>
            <p className="m-0 flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-sz-sky" aria-hidden="true" />
              <a
                href={`mailto:${company.email}`}
                className="text-sz-white/90 no-underline hover:text-sz-sky"
              >
                {company.email}
              </a>
            </p>
            <p className="m-0 flex items-center gap-2">
              <Globe className="h-4 w-4 shrink-0 text-sz-sky" aria-hidden="true" />
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sz-white/90 no-underline hover:text-sz-sky"
              >
                {company.website.replace(/^https?:\/\//, '')}
              </a>
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={company.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-lg border border-sz-white/25 px-3 text-xs font-semibold text-sz-white no-underline hover:border-sz-sky hover:text-sz-sky"
              >
                Instagram
              </a>
              <a
                href={company.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-lg border border-sz-white/25 px-3 text-xs font-semibold text-sz-white no-underline hover:border-sz-sky hover:text-sz-sky"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-sz-white/20 pt-6 text-xs text-sz-white/80 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="m-0">
              © {new Date().getFullYear()} {company.name}. All rights reserved.
            </p>
            {DEMO_MODE && <p className="m-0 font-semibold">Demo website. Not a live store.</p>}
          </div>
          {DEMO_MODE && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-sz-white/30 bg-sz-navy px-4 py-2 text-xs font-semibold text-sz-white hover:border-sz-sky hover:bg-sz-mid"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset demo data</span>
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
