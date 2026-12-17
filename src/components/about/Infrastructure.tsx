import { companyContent } from '../../data/content';
import { companyPhotos } from '../../data/media';
import { PlaceholderImage } from '../ui/PlaceholderImage';

export function Infrastructure() {
  return (
    <section aria-labelledby="about-infra-heading" className="bg-sz-white py-14">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 id="about-infra-heading" className="m-0 text-sz-deep">
          Infrastructure &amp; workshop
        </h2>
        <p className="mt-2 mb-0 max-w-3xl text-base text-sz-navy">
          {companyContent.infrastructure.summary}
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <figure className="m-0 overflow-hidden rounded-2xl bg-sz-mist p-4">
            <PlaceholderImage
              src={companyPhotos.workshopTeam}
              alt={companyContent.infrastructure.workshopCaption}
              width={963}
              height={461}
              className="aspect-[16/9] w-full rounded-xl object-cover"
            />
            <figcaption className="mt-3 text-xs font-semibold text-sz-navy/80">
              {companyContent.infrastructure.workshopCaption}
            </figcaption>
          </figure>
          <figure className="m-0 overflow-hidden rounded-2xl bg-sz-mist p-4">
            <PlaceholderImage
              src={companyPhotos.operatingPremises}
              alt={companyContent.infrastructure.operatingCaption}
              width={963}
              height={449}
              className="aspect-[16/9] w-full rounded-xl object-cover"
            />
            <figcaption className="mt-3 text-xs font-semibold text-sz-navy/80">
              {companyContent.infrastructure.operatingCaption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
