import { companyContent } from '../../data/content';
import { CountUp } from '../motion/CountUp';
import { Reveal } from '../motion/Reveal';

export function Story() {
  const year = Number(companyContent.story.year) || 2004;

  return (
    <section aria-labelledby="about-story-heading" className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <Reveal>
        <div className="grid items-center gap-8 rounded-2xl bg-sz-navy p-8 text-sz-white md:grid-cols-12 md:p-10">
          <div className="md:col-span-4">
            <p className="eyebrow m-0 text-sz-sky">Our story</p>
            <p className="mt-2 mb-0 font-display text-5xl font-extrabold text-sz-white sm:text-6xl">
              <CountUp from={1990} to={year} format={(n) => String(Math.round(n))} />
            </p>
          </div>
          <div className="md:col-span-8">
            <h2 id="about-story-heading" className="sr-only">
              Our story
            </h2>
            <p className="m-0 text-base leading-relaxed text-sz-white/95 md:text-lg">
              {companyContent.story.text}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
