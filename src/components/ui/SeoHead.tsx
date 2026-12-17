import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { company, DEMO_MODE } from '../../config/company';
import { buildCanonicalUrl } from '../../lib/seo';

interface SeoHeadProps {
  title: string;
  description?: string;
  ogType?: 'website' | 'product';
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export function SeoHead({
  title,
  description = `${company.name} — ${company.descriptor}. Established ${company.established} in Lahore, Pakistan.`,
  ogType = 'website',
  jsonLd,
}: SeoHeadProps) {
  const { pathname } = useLocation();
  const canonical = buildCanonicalUrl(pathname);
  const fullTitle = title.includes(company.name) ? title : `${title} | ${company.name}`;
  const ogImage = `${company.website}/og-image.png`;
  const ldItems = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {DEMO_MODE && <meta name="robots" content="noindex" />}

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />

      {ldItems.map((item, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(item)}
        </script>
      ))}
    </Helmet>
  );
}
