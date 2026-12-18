import { CategoryTiles } from '../components/home/CategoryTiles';
import { ContactBand } from '../components/home/ContactBand';
import { ProcessSteps } from '../components/home/ProcessSteps';
import { SizeCalculator } from '../components/calculator/SizeCalculator';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SeoHead } from '../components/ui/SeoHead';
import { siteCopy } from '../data/copy';

export default function Calculator() {
  return (
    <>
      <SeoHead
        title="Size Calculator"
        description="Estimate an approximate air-conditioning cooling load in Tons and BTU/hr based on room area, building type, and sun exposure."
      />

      <section className="border-b border-sz-mid/15 bg-sz-white">
        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Size calculator' }]} />
          <p className="eyebrow m-0">{siteCopy.calculator.eyebrow}</p>
          <h1 className="mt-2 mb-0 text-sz-deep">AC size calculator</h1>
          <p className="mt-3 mb-0 max-w-2xl text-base text-sz-navy/85">
            Get a quick starting estimate for your room, office, or shop. Our team confirms the
            exact cooling load during a site visit before you commit to equipment.
          </p>
        </div>
      </section>

      <SizeCalculator id="calculator-page-tool" showFooterNote asHeading="h2" />

      <div className="bg-sz-white">
        <CategoryTiles />
      </div>

      <ProcessSteps />
      <ContactBand />
    </>
  );
}
