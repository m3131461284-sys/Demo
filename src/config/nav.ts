export interface NavItem {
  label: string;
  to: string;
}

export const primaryNav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Size calculator', to: '/calculator' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Company Profile', to: '/company-profile' },
  { label: 'Contact', to: '/contact' },
];

export const footerCategories: NavItem[] = [
  { label: 'Wall-mounted', to: '/shop/wall-mounted' },
  { label: 'Floor-standing', to: '/shop/floor-standing' },
  { label: 'Ceiling cassette', to: '/shop/ceiling-cassette' },
  { label: 'VRF', to: '/shop/vrf' },
  { label: 'Ceiling Exposed (RCM)', to: '/shop/ceiling-exposed' },
  { label: 'Ceiling concealed', to: '/shop/ceiling-concealed' },
];
