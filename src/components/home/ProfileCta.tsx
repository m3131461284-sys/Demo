import { Download, Eye, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { company } from '../../config/company';
import { siteCopy } from '../../data/copy';
import { Reveal } from '../motion/Reveal';
import { buttonClasses } from '../ui/buttonStyles';

export function ProfileCta() {
  return (
    <section aria-labelledby="home-profile-heading" className="mx-auto max-w-7xl px-4 pb-14 md:px-6">
      <Reveal>
        <div className="group flex flex-col items-start justify-between gap-6 rounded-2xl bg-sz-white p-6 shadow-sm ring-1 ring-sz-mid/15 md:flex-row md:items-center md:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sz-mist text-sz-mid transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
              <FileText className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <h2 id="home-profile-heading" className="m-0 text-xl text-sz-deep sm:text-2xl">
                {siteCopy.profileCta.heading}
              </h2>
              <p className="mt-1.5 mb-0 text-sm text-sz-navy/80">
                {company.corporateProfilePdf.filename} ·{' '}
                <span className="num">{company.corporateProfilePdf.sizeLabel}</span>
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/company-profile" className={buttonClasses({ variant: 'primary' })}>
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>{siteCopy.profileCta.viewCta}</span>
            </Link>
            <a
              href={company.corporateProfilePdf.path}
              download={company.corporateProfilePdf.filename}
              className={buttonClasses({ variant: 'outline' })}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{siteCopy.profileCta.downloadCta}</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
