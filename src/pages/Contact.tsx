import { ExternalLink, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { Reveal } from '../components/motion/Reveal';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { buttonClasses } from '../components/ui/buttonStyles';
import { Card } from '../components/ui/Card';
import { EnquiryForm } from '../components/ui/EnquiryForm';
import { SeoHead } from '../components/ui/SeoHead';
import { company } from '../config/company';
import { siteCopy } from '../data/copy';
import { parseSurveyParams } from '../lib/calculateLoad';
import { whatsappLink } from '../lib/whatsappLink';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const survey = parseSurveyParams(searchParams);

  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    company.address,
  )}`;
  const waHref = whatsappLink(
    survey?.isSurvey
      ? `Hello Split Zone, ${survey.message}`
      : 'Hello Split Zone, I have an enquiry.',
  );

  return (
    <>
      <SeoHead
        title="Contact"
        description="Contact Split Zone on Main Wahdat Road, Lahore by phone, WhatsApp, or email for HVACR equipment, installation and consultation enquiries."
      />

      <section className="border-b border-sz-mid/15 bg-sz-white">
        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
          <Reveal>
            <h1 className="mt-2 mb-0 text-sz-deep">Let&apos;s discuss your project</h1>
            <p className="mt-2 mb-0 max-w-2xl text-base text-sz-navy/85">
              Connect with us for equipment enquiries, installation requirements and technical
              consultation.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <Card className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-sz-mid" aria-hidden="true" />
                <div>
                  <h2 className="m-0 font-display text-base text-sz-deep">Head office</h2>
                  <p className="mt-1 mb-0 text-sm text-sz-navy">{company.address}</p>
                </div>
              </div>
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: 'outline', size: 'sm' })}
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Card>

            <Card className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-sz-mid" aria-hidden="true" />
                <div className="space-y-2 text-sm">
                  <div>
                    <h2 className="m-0 font-display text-base text-sz-deep">Consultation lines</h2>
                    <p className="num mt-1 mb-0 text-sz-navy">
                      {company.phones.consultation.join(' · ')}
                    </p>
                  </div>
                  <div>
                    <h2 className="m-0 font-display text-base text-sz-deep">Sales &amp; enquiries</h2>
                    <p className="num mt-1 mb-0 text-sz-navy">
                      {company.phones.sales.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 shrink-0 text-sz-mid" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-semibold text-sz-navy/70">WhatsApp</span>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="num font-semibold text-sz-mid no-underline hover:text-sz-deep hover:underline"
                  >
                    {company.phones.whatsapp}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-sz-mid" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-semibold text-sz-navy/70">Email</span>
                  <a
                    href={`mailto:${company.email}`}
                    className="font-semibold text-sz-mid no-underline hover:text-sz-deep hover:underline"
                  >
                    {company.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 shrink-0 text-sz-mid" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-semibold text-sz-navy/70">Website</span>
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-sz-mid no-underline hover:text-sz-deep hover:underline"
                  >
                    {company.website.replace(/^https?:\/\//, '')}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={company.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses({ variant: 'outline', size: 'sm' })}
                >
                  Instagram
                </a>
                <a
                  href={company.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses({ variant: 'outline', size: 'sm' })}
                >
                  Facebook
                </a>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              mode="contact"
              title="Send an enquiry"
              description="Share your contact details and project question below."
              initialSubject={survey?.isSurvey ? siteCopy.microcopy.surveySubjectLabel : ''}
              initialMessage={survey?.message ?? ''}
            />
          </div>
        </div>
      </div>
    </>
  );
}
