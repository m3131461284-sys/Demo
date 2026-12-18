import { ClientPortfolio } from '../components/about/ClientPortfolio';
import { CredentialsGallery } from '../components/about/CredentialsGallery';
import { Infrastructure } from '../components/about/Infrastructure';
import { Leadership } from '../components/about/Leadership';
import { MeetingArea } from '../components/about/MeetingArea';
import { Story } from '../components/about/Story';
import { Values } from '../components/about/Values';
import { VisionMission } from '../components/about/VisionMission';
import { ContactBand } from '../components/home/ContactBand';
import { StatsStrip } from '../components/home/StatsStrip';
import { WhyUs } from '../components/home/WhyUs';
import { Reveal } from '../components/motion/Reveal';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { PlaceholderImage } from '../components/ui/PlaceholderImage';
import { SeoHead } from '../components/ui/SeoHead';
import { company } from '../config/company';
import { companyContent } from '../data/content';
import { companyPhotos } from '../data/media';

export default function About() {
  return (
    <>
      <SeoHead
        title="About Us"
        description="Established in 2004 in Lahore, Split Zone provides domestic and commercial HVACR equipment, copper piping, installation and maintenance support."
      />

      <section className="border-b border-sz-mid/15 bg-sz-white">
        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />
          <Reveal>
            <h1 className="mt-2 mb-0 text-sz-deep">About {company.name}</h1>
            <p className="mt-2 mb-0 max-w-2xl text-base text-sz-navy/85">
              {company.descriptor} · Serving Pakistan since{' '}
              <span className="num">{company.established}</span>.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="about-overview-heading" className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <figure className="m-0 overflow-hidden rounded-2xl bg-sz-white p-4 shadow-sm ring-1 ring-sz-mid/10">
              <PlaceholderImage
                src={companyPhotos.premises}
                alt={companyContent.overview.premisesCaption}
                width={454}
                height={626}
                loading="eager"
                className="w-full rounded-xl object-cover"
              />
              <figcaption className="mt-3 text-xs font-semibold text-sz-navy/80">
                {companyContent.overview.premisesCaption}
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.08} className="space-y-4 lg:col-span-7">
            <h2 id="about-overview-heading" className="m-0 text-sz-deep">
              {companyContent.hero.headline}
            </h2>
            {companyContent.overview.paragraphs.map((p) => (
              <p key={p} className="m-0 text-base leading-relaxed text-sz-navy">
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <StatsStrip />
      <Story />
      <VisionMission />
      <Values />
      <Leadership />
      <WhyUs />
      <Infrastructure />
      <MeetingArea />
      <ClientPortfolio />
      <CredentialsGallery />
      <ContactBand />
    </>
  );
}
