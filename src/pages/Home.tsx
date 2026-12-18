import { SizeCalculator } from '../components/calculator/SizeCalculator';
import { BrandsStrip } from '../components/home/BrandsStrip';
import { CategoryTiles } from '../components/home/CategoryTiles';
import { ContactBand } from '../components/home/ContactBand';
import { FeaturedProducts } from '../components/home/FeaturedProducts';
import { Hero } from '../components/home/Hero';
import { Industries } from '../components/home/Industries';
import { ProcessSteps } from '../components/home/ProcessSteps';
import { ProfileCta } from '../components/home/ProfileCta';
import { ServicesTeaser } from '../components/home/ServicesTeaser';
import { StatsStrip } from '../components/home/StatsStrip';
import { WhyUs } from '../components/home/WhyUs';
import { SeoHead } from '../components/ui/SeoHead';
import { company } from '../config/company';
import { buildLocalBusinessJsonLd, buildOrganizationJsonLd } from '../lib/seo';

export default function Home() {
  return (
    <>
      <SeoHead
        title={`${company.name} | ${company.tagline}`}
        description="Established in 2004, Split Zone is a Lahore-based HVACR solutions provider serving residential, commercial, industrial and institutional customers throughout Pakistan."
        jsonLd={[buildOrganizationJsonLd(), buildLocalBusinessJsonLd()]}
      />

      <Hero />
      <StatsStrip />
      <SizeCalculator id="size-calculator" />
      <CategoryTiles />
      <FeaturedProducts />
      <BrandsStrip />
      <ServicesTeaser />
      <WhyUs />
      <ProcessSteps />
      <Industries />
      <ProfileCta />
      <ContactBand />
    </>
  );
}
