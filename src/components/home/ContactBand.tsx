import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { company } from '../../config/company';
import { whatsappLink } from '../../lib/whatsappLink';
import { buttonClasses } from '../ui/buttonStyles';

export function ContactBand() {
  const waHref = whatsappLink(
    'Hello Split Zone, I would like to request a consultation for air-conditioning systems.',
  );

  return (
    <section aria-labelledby="home-contact-heading" className="bg-sz-deep py-14 text-sz-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-7">
            <h2 id="home-contact-heading" className="m-0 text-sz-white">
              Let&apos;s discuss your requirements
            </h2>
            <p className="m-0 flex items-start gap-2.5 text-base text-sz-white/90">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-sz-sky" aria-hidden="true" />
              <span>{company.address}</span>
            </p>
            <div className="flex items-start gap-2.5 text-sm text-sz-white/90">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sz-sky" aria-hidden="true" />
              <div>
                <p className="m-0 font-semibold text-sz-sky">Consultation lines</p>
                <p className="m-0">{company.phones.consultation.join(' · ')}</p>
                <p className="mt-2 mb-0 font-semibold text-sz-sky">Sales &amp; enquiries</p>
                <p className="m-0">{company.phones.sales.join(' · ')}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link
              to="/contact"
              className={buttonClasses({
                variant: 'primary',
                size: 'lg',
                className: 'ring-2 ring-sz-white/25',
              })}
            >
              Request a consultation
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: 'outlineLight', size: 'lg' })}
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
