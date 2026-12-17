import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import {
  credentials,
  credentialsRestorationNote,
  getCredentialValidityText,
} from '../../data/credentials';
import type { CredentialRecord } from '../../types';
import { Modal } from '../ui/Modal';
import { PlaceholderImage } from '../ui/PlaceholderImage';

export function CredentialsGallery() {
  const [selected, setSelected] = useState<CredentialRecord | null>(null);

  return (
    <section
      aria-labelledby="about-credentials-heading"
      className="mx-auto max-w-7xl px-4 py-14 md:px-6"
    >
      <h2 id="about-credentials-heading" className="m-0 text-sz-deep">
        Credentials &amp; dealership records
      </h2>
      <p className="mt-2 mb-0 max-w-3xl text-base text-sz-navy/85">
        Selected dealership, training and professional membership displays from the Corporate
        Profile 2026.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {credentials.map((record) => {
          const validityText = getCredentialValidityText(record);
          return (
            <article
              key={record.id}
              className="flex flex-col overflow-hidden rounded-2xl bg-sz-white shadow-sm ring-1 ring-sz-mid/10"
            >
              <button
                type="button"
                onClick={() => setSelected(record)}
                aria-label={`View ${record.title} certificate larger`}
                className="group relative aspect-[4/3] w-full overflow-hidden bg-sz-mist p-3"
              >
                <PlaceholderImage
                  src={record.image}
                  alt={`${record.title} — ${record.subtitle}`}
                  className="h-full w-full rounded-lg object-contain transition-transform group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-lg bg-sz-deep/85 px-2.5 py-1 text-xs font-semibold text-sz-white">
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Enlarge</span>
                </span>
              </button>
              <div className="flex flex-1 flex-col p-5">
                <p className="m-0 text-xs font-semibold uppercase tracking-wide text-sz-mid">
                  {record.subtitle}
                </p>
                <h3 className="mt-1 mb-0 font-heading text-lg text-sz-deep">
                  {record.brandOrOrg}
                </h3>
                <p className="mt-2.5 mb-0 text-sm text-sz-navy/85">{validityText}</p>
              </div>
            </article>
          );
        })}
      </div>

      <p className="mt-6 mb-0 rounded-2xl bg-sz-white px-5 py-4 text-xs text-sz-navy/80 shadow-sm ring-1 ring-sz-mid/10">
        {credentialsRestorationNote}
      </p>

      <Modal
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        title={selected?.brandOrOrg ?? 'Certificate'}
        description={selected ? getCredentialValidityText(selected) : undefined}
        maxWidthClass="max-w-3xl"
      >
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center justify-center rounded-xl bg-sz-mist p-3">
              <PlaceholderImage
                src={selected.image}
                alt={`${selected.title} — ${selected.subtitle}`}
                className="max-h-[70vh] w-auto rounded-lg object-contain"
              />
            </div>
            <p className="m-0 text-xs text-sz-navy/75">{credentialsRestorationNote}</p>
          </div>
        )}
      </Modal>
    </section>
  );
}
