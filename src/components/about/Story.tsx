import { companyContent } from '../../data/content';

export function Story() {
  return (
    <section aria-labelledby="about-story-heading" className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <div className="grid items-center gap-8 rounded-2xl bg-sz-navy p-8 text-sz-white md:grid-cols-12 md:p-10">
        <div className="md:col-span-4">
          <p className="m-0 text-xs font-semibold uppercase tracking-wide text-sz-sky">Our story</p>
          <p className="mt-2 mb-0 font-heading text-5xl text-sz-white sm:text-6xl">
            {companyContent.story.year}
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
    </section>
  );
}
