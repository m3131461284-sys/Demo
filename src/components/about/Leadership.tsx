import { m } from 'motion/react';
import { useState } from 'react';
import { companyContent } from '../../data/content';
import { companyPhotos } from '../../data/media';
import { defaultViewport, easeSmooth } from '../../lib/motion';
import { Reveal } from '../motion/Reveal';

const portraitMap: Record<string, string> = {
  'shahzad-ali': companyPhotos.directorShahzadAli,
  'zaheer-abbas': companyPhotos.directorZaheerAbbas,
};

function DirectorAvatar({ src, name, initials }: { src?: string; name: string; initials: string }) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        role="img"
        aria-label={name}
        className="flex aspect-[4/5] w-full items-center justify-center rounded-xl bg-sz-mist font-display text-4xl text-sz-deep"
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${name} portrait`}
      width={326}
      height={385}
      loading="lazy"
      onError={() => setErrored(true)}
      className="aspect-[4/5] w-full rounded-xl bg-sz-mist object-cover object-top"
    />
  );
}

export function Leadership() {
  return (
    <section aria-labelledby="about-leadership-heading" className="bg-sz-white py-14">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal>
          <h2 id="about-leadership-heading" className="m-0 text-sz-deep">
            Meet our directors
          </h2>
          <p className="mt-2 mb-0 text-base text-sz-navy/85">
            Two complementary leadership roles supporting the operations and financial management of
            Split Zone.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {companyContent.leadership.directors.map((director, idx) => (
            <m.article
              key={director.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={defaultViewport}
              transition={{ delay: idx * 0.1, duration: 0.45, ease: easeSmooth }}
              className="grid items-center gap-6 rounded-2xl bg-sz-mist p-6 sm:grid-cols-[180px_1fr]"
            >
              <DirectorAvatar
                src={portraitMap[director.id]}
                name={director.name}
                initials={director.initials}
              />
              <div>
                <p className="eyebrow m-0">{director.role}</p>
                <h3 className="mt-1 mb-0 font-display text-xl text-sz-deep">{director.name}</h3>
                <p className="mt-3 mb-0 text-sm text-sz-navy">{director.description}</p>
              </div>
            </m.article>
          ))}
        </div>

        <p className="mt-4 mb-0 text-xs text-sz-navy/70">
          Company-supplied portraits retouched for presentation.
        </p>

        <Reveal>
          <div className="mt-6 rounded-2xl bg-sz-navy p-6 text-sz-white md:p-8">
            <p className="eyebrow m-0 text-sz-sky">Leadership commitment</p>
            <p className="mt-2 mb-0 text-base text-sz-white/95">
              {companyContent.leadership.commitment}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
