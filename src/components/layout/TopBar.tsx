import { Mail, Phone } from 'lucide-react';
import { company, DEMO_MODE } from '../../config/company';

export function TopBar() {
  const firstPhone = company.phones.consultation[0];

  return (
    <div className="hidden bg-sz-deep text-sz-white md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2 text-sm">
        <p className="m-0 font-normal">
          {DEMO_MODE
            ? 'Demo website. Prices and stock shown are sample data.'
            : `${company.name} — ${company.tagline}`}
        </p>
        <div className="flex items-center gap-6">
          <a
            href={`tel:${firstPhone.replace(/[^+\d]/g, '')}`}
            className="inline-flex items-center gap-1.5 text-sz-white no-underline hover:text-sz-sky"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="num">{firstPhone}</span>
          </a>
          <a
            href={`mailto:${company.email}`}
            className="inline-flex items-center gap-1.5 text-sz-white no-underline hover:text-sz-sky"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{company.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
