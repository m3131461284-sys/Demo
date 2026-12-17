import { companyContent } from '../../data/content';
import { companyPhotos } from '../../data/media';
import { PlaceholderImage } from '../ui/PlaceholderImage';

export function MeetingArea() {
  return (
    <section aria-labelledby="about-meeting-heading" className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <h2 id="about-meeting-heading" className="m-0 text-sz-deep">
        Meeting area
      </h2>
      <p className="mt-2 mb-0 text-base text-sz-navy/85">
        A welcoming environment for client discussions, technical guidance and project coordination.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
        <figure className="m-0 overflow-hidden rounded-2xl bg-sz-white p-4 shadow-sm ring-1 ring-sz-mid/10 lg:col-span-5">
          <PlaceholderImage
            src={companyPhotos.meetingArea}
            alt={companyContent.meetingArea.discussionCaption}
            width={400}
            height={529}
            className="aspect-[4/5] w-full rounded-xl object-cover"
          />
          <figcaption className="mt-3 text-xs font-semibold text-sz-navy/80">
            {companyContent.meetingArea.discussionCaption}
          </figcaption>
        </figure>

        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-2xl bg-sz-white p-6 shadow-sm ring-1 ring-sz-mid/10">
            <p className="m-0 text-xs font-semibold uppercase tracking-wide text-sz-mid">
              {companyContent.meetingArea.consultationsTitle}
            </p>
            <p className="mt-2 mb-0 text-base text-sz-navy">
              {companyContent.meetingArea.consultationsBody}
            </p>
          </div>
          <div className="rounded-2xl bg-sz-white p-6 shadow-sm ring-1 ring-sz-mid/10">
            <p className="m-0 text-xs font-semibold uppercase tracking-wide text-sz-mid">
              {companyContent.meetingArea.coordinationTitle}
            </p>
            <p className="mt-2 mb-0 text-base text-sz-navy">
              {companyContent.meetingArea.coordinationBody}
            </p>
          </div>
          <figure className="m-0 overflow-hidden rounded-2xl bg-sz-white p-4 shadow-sm ring-1 ring-sz-mid/10">
            <PlaceholderImage
              src={companyPhotos.adminWorkspace}
              alt={companyContent.meetingArea.workspaceCaption}
              width={963}
              height={408}
              className="aspect-[16/7] w-full rounded-xl object-cover"
            />
            <figcaption className="mt-3 text-xs font-semibold text-sz-navy/80">
              {companyContent.meetingArea.workspaceCaption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
