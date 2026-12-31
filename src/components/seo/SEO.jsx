import { useEffect } from 'react';
import { SEO_CONFIG, buildCanonicalUrl, buildOrganizationSchema } from '@/config/seo.config';

export function SEO({
  title,
  description = SEO_CONFIG.defaultDescription,
  path = '',
  image,
  imageAlt = SEO_CONFIG.defaultImageAlt,
  type = 'website',
  noIndex = false,
  jsonLd = null,
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${SEO_CONFIG.shortName}`
      : SEO_CONFIG.defaultTitle;
    document.title = fullTitle;

    const canonicalUrl = buildCanonicalUrl(path || window.location.pathname);
    const ogImage =
      image && /^https?:\/\//i.test(image) ? image : SEO_CONFIG.defaultImage;

    const upsertMeta = (selector, attr, key, content) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // Standard SEO
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      noIndex ? 'noindex, nofollow' : 'index, follow',
    );

    // Open Graph
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SEO_CONFIG.siteName);
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', SEO_CONFIG.locale);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', type);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);
    upsertMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', imageAlt);

    // Twitter Cards
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', SEO_CONFIG.twitterCard);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

    // Canonical Link (self-referencing, absolute HTTPS, no query params)
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Structured Data (JSON-LD) — clear any prerendered script to prevent duplicates
    const prerenderScript = document.getElementById('skco-prerender-jsonld');
    if (prerenderScript) prerenderScript.remove();
    const scriptId = 'skco-jsonld';
    const existingScript = document.getElementById(scriptId);
    if (existingScript) existingScript.remove();

    if (!noIndex) {
      const graph = [
        buildOrganizationSchema(),
        {
          '@type': 'WebSite',
          '@id': SEO_CONFIG.websiteId,
          url: `${SEO_CONFIG.productionUrl}/`,
          name: SEO_CONFIG.siteName,
          publisher: { '@id': SEO_CONFIG.organizationId },
        },
      ];
      if (jsonLd) {
        const cleaned = { ...jsonLd };
        delete cleaned['@context'];
        graph.push(cleaned);
      }

      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph,
      });
      document.head.appendChild(script);
    }
  }, [title, description, path, image, imageAlt, type, noIndex, jsonLd]);

  return null;
}
