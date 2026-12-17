export const DEMO_MODE = true;

export const company = {
  name: 'Split Zone',
  tagline: 'Leading Brands. Lasting Trust.',
  descriptor: 'HVACR engineers, contractors & suppliers',
  established: 2004,
  // TODO(owner): confirm phones and address (Brand Guide and Corporate Profile 2026 differ)
  address: '39-B, Main Wahdat Road, Jinnah Market, Naqsha Stop, Lahore, Pakistan',
  phones: {
    consultation: ['042-37424899', '042-37420619', '0322-4721228'],
    sales: ['0321-4700533', '0321-4397289'],
    whatsapp: '0322-4721228',
  },
  email: 'splitzone2004@gmail.com',
  website: 'https://www.splitzonepk.com',
  social: {
    instagram: 'https://www.instagram.com/getsplitzone/',
    facebook: 'https://www.facebook.com/profile.php?id=61595366976419',
  },
  reportedStats: [
    { value: '22', label: 'Years of experience', note: 'Since 2004' },
    { value: '10,000+', label: 'Customers served', note: 'Company-reported figure' },
    { value: '9', label: 'Leading brands', note: 'Multi-brand portfolio' },
    { value: '6', label: 'Product categories', note: 'Domestic and commercial systems' },
  ],
  corporateProfilePdf: {
    filename: 'Split_Zone_Corporate_Profile_2026.pdf',
    path: '/docs/Split_Zone_Corporate_Profile_2026.pdf',
    sizeLabel: '2.6 MB (27 pages)',
    pageCount: 27,
  },
} as const;
