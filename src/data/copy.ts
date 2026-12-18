export const siteCopy = {
  hero: {
    eyebrow: 'Lahore · Since 2004',
    headline: 'Comfort, engineered.',
    rotatingPrefix: 'Cool air for your',
    rotatingPhrases: ['home.', 'office.', 'shop.', 'next project.'],
    subline:
      'A single source for air-conditioning equipment, installation and technical solutions.',
    primaryCta: 'Find my size',
    secondaryCta: 'Shop air conditioners',
  },
  calculator: {
    eyebrow: 'Quick estimate',
    heading: 'What size system does your space need?',
    helper: 'Slide, tap, and get a starting point in seconds.',
    resultEyebrow: 'Estimated cooling load',
    primaryCta: 'Book a survey',
    ctaNote: 'Rough guide only; we confirm on site.',
    whatsappLabel: 'Ask on WhatsApp',
    overMaxNote:
      'Larger than 3,000 sq ft? Spaces this size are best planned with our team.',
    overMaxCta: 'Talk to us',
    footerNote: 'Estimates use a simple area-based rule of thumb.',
  },
  categories: {
    heading: 'Every space has its own kind of cool.',
    subline: 'Six system types, from a single room to a whole building.',
    linkLabel: 'Browse all categories',
  },
  featured: {
    heading: 'Ready when you are.',
    subline:
      'Sample products for now. Prices and stock are demo data until the catalogue goes live.',
    cta: 'View all products',
  },
  brands: {
    heading: 'Nine brands. One roof.',
    subline: 'Compare options by space, application and budget.',
  },
  services: {
    heading: 'From the first question to the last fitting.',
    subline:
      'Tailored air-conditioning solutions for homes, businesses and ongoing equipment care.',
    cta: 'Explore services',
  },
  whyUs: {
    heading: 'One roof. More value.',
    subline: 'Why customers choose an experienced multi-brand HVACR solutions provider.',
  },
  process: {
    heading: 'From enquiry to comfort.',
    subline: 'A clear, customer-focused pathway to selecting and installing suitable equipment.',
  },
  industries: {
    heading: 'Wherever people need to stay comfortable.',
    subline: 'Experience supporting varied building types and customer needs.',
  },
  profileCta: {
    heading: "Want the full story? It's all in the profile.",
    viewCta: 'Read online',
    downloadCta: 'Download PDF',
  },
  contactBand: {
    heading: "Tell us about your space. We'll take it from there.",
    primaryCta: 'Request a consultation',
  },
  footer: {
    tagline: 'Leading Brands. Lasting Trust.',
  },
  microcopy: {
    addedToast: 'Added to your cart.',
    addedButton: 'Added',
    addToCartButton: 'Add to cart',
    lowStock: (n: number) => `Only ${n} left.`,
    inStock: (n: number) => `In stock: ${n} units.`,
    outOfStock: 'Out of stock for now. Ask us on WhatsApp.',
    loading: 'Checking the shelves…',
    emptyCartTitle: "Nothing here yet. Let's find something cool.",
    emptyCartButton: 'Browse the shop',
    emptySearchTitle: 'No match for that. Try fewer filters, or ask our team.',
    checkoutHelper:
      'A few details and your order request is in. No payment is taken in this demo.',
    orderConfirmed:
      "Order received. We'll be in touch to confirm availability, delivery and installation.",
    contactSuccess: "Thank you. We've got your message and will get back to you.",
    surveySubjectLabel: 'Book a site survey',
    notFoundHeading: 'This page has gone off the grid.',
    notFoundBody: "Let's get you back to cool air.",
    notFoundHome: 'Home',
    notFoundShop: 'Shop',
  },
} as const;
