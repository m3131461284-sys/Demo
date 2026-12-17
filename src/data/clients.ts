export interface FeaturedClient {
  name: string;
  note?: string;
}

export const featuredClients: FeaturedClient[] = [
  { name: 'The ARK Commercial Plaza' },
  { name: 'FAST University', note: 'All branches' },
  { name: 'Allied Bank' },
  { name: 'Butt Sweets' },
  { name: 'IVY ROOTS Management School', note: 'All branches' },
  { name: 'JDW Group' },
  { name: 'Bashir Pharmacy' },
];

// TODO(owner): verify spellings (extracted from Corporate Profile 2026 PDF page 23)
export const additionalClients: string[] = [
  'Heritage Luxury Suites',
  'Royal Hotel',
  'Butt Karahi',
  'PCS',
  'Husnain Builder',
  'Ideal Constructions',
  'Popular Pipes',
  'Powertech',
  'Ashiana Cotton Product',
  'Royal Builders',
  'Hifsa Khan Saloon & Studio',
  'Élan',
  'Sorono Banquet Hall',
  'Wali Khan Associate',
  'Fayva Shoes',
  'CCL Pharma',
  'Scarsdale School',
  'Iqra Taleem Ul Atfaal',
  'Brain Net',
  'Luminsoft',
  'Flip Sol',
  'Folio 3',
  'United Tower',
  'Tower 21',
  'SYS Developers',
  'HBCC Digital Pakistan',
  'Sparco',
  'Pearl 1 Apartments Gulberg Lahore',
  'Liberty Groov Apartment',
  'Stand Pharma',
  'Mall of Qilah Deedar singh Gujrawala',
  'Modron Cash and Carry Hasilpur',
  'Al-Mall Express Pakpatan',
  'JKS',
  'Nashter Hospital Multan',
  'UMT Lahore',
  'Meezban Bakery',
  'Jalal Sons',
];

export const clientDisclaimer =
  'Client names are company-provided references. Inclusion does not imply endorsement or an ongoing contract.';
