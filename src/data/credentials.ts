import type { CredentialRecord } from '../types';
import { credentialImages } from './media';

export const credentialsRestorationNote =
  'Restored images are for presentation only. Consult original certificates to verify exact details, dates and current authorization.';

export const credentials: CredentialRecord[] = [
  {
    id: 'midea-2025-2026',
    title: 'Midea',
    brandOrOrg: 'Midea — Lahore (Central Region)',
    subtitle: '2025–2026 Dealership Record',
    image: credentialImages.midea2025,
    caption: 'Valid 1 Jan 2025 to 31 Dec 2026, as printed.',
    validFrom: '2025-01-01',
    validUntil: '2026-12-31',
    printedDateLabel: '31 Dec 2026',
  },
  {
    id: 'airx-2025-2027',
    title: 'AirX',
    brandOrOrg: 'AirX — Authorized Dealer',
    subtitle: '2025–2027 Dealership Record',
    image: credentialImages.airx2025,
    caption:
      'Valid 30 Apr 2025 to 30 Apr 2027, as stated in the supplied original. AirX image is a restoration; refer to the original document for exact wording and validity.',
    validFrom: '2025-04-30',
    validUntil: '2027-04-30',
    printedDateLabel: '30 Apr 2027',
  },
  {
    id: 'hitachi-2023',
    title: 'HITACHI',
    brandOrOrg: 'Hitachi Cooling & Heating',
    subtitle: '2023 Dealership Record',
    image: credentialImages.hitachi2023,
    caption: 'Historical dealership certificate (2023); not a statement of current authorization.',
    isHistorical: true,
    historicalNote:
      'Historical dealership certificate (2023); not a statement of current authorization.',
  },
  {
    id: 'recognition-gallery',
    title: 'Professional recognition gallery',
    brandOrOrg: 'Selected dealership, training and professional membership displays',
    subtitle: 'Illustrative restoration',
    image: credentialImages.recognitionGallery,
    caption: 'Professional recognition gallery (illustrative restoration).',
    isHistorical: true,
  },
  {
    id: 'dealership-gallery',
    title: 'Dealership and installer gallery',
    brandOrOrg: 'Selected historical dealership and installer certificates',
    subtitle: 'Illustrative restoration',
    image: credentialImages.dealershipGallery,
    caption: 'Dealership and installer gallery (illustrative restoration). Refer to originals for exact details.',
    isHistorical: true,
  },
  {
    id: 'midea-mia-training',
    title: 'Midea dealership and MIA training participation',
    brandOrOrg: 'Green Leaves & MIA Group of Companies',
    subtitle: 'Illustrative restoration',
    image: credentialImages.mideaMiaTraining,
    caption: 'Midea dealership and MIA training participation (illustrative restoration).',
    isHistorical: true,
  },
];

export function getCredentialValidityText(record: CredentialRecord, now: Date = new Date()): string {
  if (record.historicalNote) {
    return record.historicalNote;
  }
  if (record.validUntil && record.printedDateLabel) {
    const expiry = new Date(`${record.validUntil}T23:59:59`);
    if (now.getTime() > expiry.getTime()) {
      return `Validity printed to ${record.printedDateLabel}; confirm current status with Split Zone.`;
    }
  }
  return record.caption;
}
