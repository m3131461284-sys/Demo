import { company } from '../config/company';
import type { Product } from '../types';

export function buildCanonicalUrl(pathname: string): string {
  const base = company.website.replace(/\/$/, '');
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${base}${cleanPath}`;
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.name,
    url: company.website,
    logo: `${company.website}/og-image.png`,
    email: company.email,
    foundingDate: String(company.established),
    sameAs: [company.social.instagram, company.social.facebook],
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address,
      addressLocality: 'Lahore',
      addressCountry: 'PK',
    },
  };
}

export function buildLocalBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: company.name,
    description: company.descriptor,
    url: company.website,
    telephone: company.phones.consultation[0],
    email: company.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address,
      addressLocality: 'Lahore',
      addressCountry: 'PK',
    },
  };
}

export function buildProductJsonLd(product: Product, brandName?: string, categoryName?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    description: product.summary,
    category: categoryName,
    brand: brandName
      ? {
          '@type': 'Brand',
          name: brandName,
        }
      : undefined,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'PKR',
      price: product.price,
      availability:
        product.stockQty > 0
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
      url: buildCanonicalUrl(`/product/${product.slug}`),
    },
  };
}
