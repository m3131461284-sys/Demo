import { useReducedMotion } from 'motion/react';
import { useState, type MouseEvent } from 'react';
import { Download, ExternalLink, FileText } from 'lucide-react';
import { Reveal } from '../components/motion/Reveal';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { buttonClasses } from '../components/ui/buttonStyles';
import { Card } from '../components/ui/Card';
import { SeoHead } from '../components/ui/SeoHead';
import { company } from '../config/company';

interface ProfileSection {
  page: number;
  title: string;
  subtitle: string;
}

const profileContents: ProfileSection[] = [
  { page: 2, title: 'Service overview', subtitle: 'Commercial, domestic and maintenance solutions' },
  { page: 4, title: 'Company overview', subtitle: 'Experience, history and values' },
  { page: 6, title: 'Leadership', subtitle: 'Directors and management' },
  { page: 8, title: 'Brand portfolio', subtitle: 'Multi-brand equipment offering' },
  { page: 9, title: 'Product catalogue', subtitle: 'Six air-conditioning categories' },
  { page: 16, title: 'Technical services', subtitle: 'Commercial, domestic and maintenance solutions' },
  { page: 19, title: 'Industries served', subtitle: 'Applications and infrastructure' },
  { page: 21, title: 'Meeting area', subtitle: 'Client consultations and administrative coordination' },
  { page: 23, title: 'Client portfolio', subtitle: 'Selected corporate client references' },
  { page: 24, title: 'Credentials', subtitle: 'Professional recognition and dealership records' },
  { page: 27, title: 'Get in touch', subtitle: 'Contact details and project enquiries' },
];

export default function CompanyProfile() {
  const [activePage, setActivePage] = useState<number>(1);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const reducedMotion = useReducedMotion();
  const { filename, path, sizeLabel } = company.corporateProfilePdf;
  const viewerUrl = `${path}#page=${activePage}`;

  const handleCardMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || window.matchMedia?.('(pointer: coarse)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -(y * 4), ry: x * 4 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <>
      <SeoHead
        title="Company Profile"
        description="View or download the Split Zone Corporate Profile 2026 PDF covering company overview, product categories, services, client portfolio and credentials."
      />

      <section className="border-b border-sz-mid/15 bg-sz-white">
        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Company Profile' }]} />
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h1 className="mt-2 mb-0 text-sz-deep">Corporate Profile 2026</h1>
              <p className="mt-2 mb-0 max-w-2xl text-base text-sz-navy/85">
                An introduction to Split Zone, its systems, technical capabilities and industry
                relationships.
              </p>
              <p className="num mt-2 mb-0 text-xs font-semibold text-sz-navy/75">
                {filename} · {sizeLabel}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={path}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: 'outline' })}
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open PDF</span>
              </a>
              <a href={path} download={filename} className={buttonClasses({ variant: 'primary' })}>
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
          <aside aria-label="Profile contents">
            <div
              onMouseMove={handleCardMove}
              onMouseLeave={resetTilt}
              style={{
                transform: reducedMotion
                  ? undefined
                  : `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <Card className="space-y-4">
                <h2 className="m-0 font-display text-lg text-sz-deep">Inside this profile</h2>
                <ol className="m-0 divide-y divide-sz-mist list-none p-0">
                  {profileContents.map((section) => {
                    const isActive = activePage === section.page;
                    return (
                      <li key={section.page}>
                        <a
                          href={`#page=${section.page}`}
                          onClick={(e) => {
                            e.preventDefault();
                            setActivePage(section.page);
                          }}
                          className={`flex items-start gap-3 rounded-xl px-2.5 py-2.5 no-underline transition-colors ${
                            isActive ? 'bg-sz-mist' : 'hover:bg-sz-mist/60'
                          }`}
                        >
                          <span className="num text-sm font-semibold text-sz-mid">
                            {String(section.page).padStart(2, '0')}
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-sz-deep">
                              {section.title}
                            </span>
                            <span className="block text-xs text-sz-navy/75">
                              {section.subtitle}
                            </span>
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </Card>
            </div>
          </aside>

          <div>
            {/* Mobile cover-style fallback card */}
            <Card className="space-y-5 text-center md:hidden">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sz-mist text-sz-mid">
                <FileText className="h-8 w-8" aria-hidden="true" />
              </div>
              <div>
                <h2 className="m-0 font-display text-xl text-sz-deep">
                  Split Zone Corporate Profile 2026
                </h2>
                <p className="num mt-2 mb-0 text-sm text-sz-navy/80">
                  {filename} · {sizeLabel}
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <a
                  href={viewerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses({ variant: 'primary', className: 'w-full' })}
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Open PDF</span>
                </a>
                <a
                  href={path}
                  download={filename}
                  className={buttonClasses({ variant: 'outline', className: 'w-full' })}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            </Card>

            {/* Desktop inline PDF viewer */}
            <div className="hidden overflow-hidden rounded-2xl bg-sz-white shadow-sm ring-1 ring-sz-mid/15 md:block">
              <div className="flex items-center justify-between border-b border-sz-mist bg-sz-mist/60 px-4 py-2.5 text-xs font-semibold text-sz-deep">
                <span>
                  Viewing page <span className="num">{activePage}</span>
                </span>
                <a href={path} download={filename} className="num text-sz-mid hover:text-sz-deep">
                  Download ({sizeLabel})
                </a>
              </div>
              <object
                key={viewerUrl}
                data={viewerUrl}
                type="application/pdf"
                aria-label="Split Zone Corporate Profile 2026 PDF"
                className="h-[80vh] w-full"
              >
                <iframe
                  title="Split Zone Corporate Profile 2026 PDF"
                  src={viewerUrl}
                  className="h-[80vh] w-full border-0"
                />
                <div className="p-8 text-center">
                  <p className="m-0 text-base text-sz-navy">
                    Your browser cannot display PDFs inline.
                  </p>
                  <a
                    href={path}
                    download={filename}
                    className={buttonClasses({ variant: 'primary', className: 'mt-4' })}
                  >
                    Download Corporate Profile PDF
                  </a>
                </div>
              </object>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
