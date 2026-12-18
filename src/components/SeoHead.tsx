import { createContext, useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { IMAGES, SITE_CONFIG } from '../data/siteConfig';
import { FaqItem } from '../data/packages';

export interface BreadcrumbSchemaItem {
  name: string;
  path: string;
}

export interface ProductSchemaProps {
  name: string;
  sku: string;
  description: string;
  price: number;
  image: string;
  duration: string;
}

export interface ArticleSchemaProps {
  headline: string;
  description: string;
  image: string;
  authorName: string;
  datePublished: string;
  dateModified: string;
}

export interface HowToStepItem {
  name: string;
  text: string;
  url?: string;
}

export interface HowToSchemaProps {
  name: string;
  description: string;
  totalTime?: string;
  steps: HowToStepItem[];
}

export interface SeoHeadProps {
  title: string;
  description: string;
  image?: string;
  breadcrumbs?: BreadcrumbSchemaItem[];
  product?: ProductSchemaProps;
  faqs?: FaqItem[];
  article?: ArticleSchemaProps;
  howTo?: HowToSchemaProps;
  datePublished?: string;
  dateModified?: string;
  speakableSelectors?: string[];
}

export interface ResolvedSeoData {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  heroImageUrl: string;
  jsonLd: Record<string, unknown>;
}

export type SeoCollectorFn = (data: ResolvedSeoData) => void;

export const SeoCollectorContext = createContext<SeoCollectorFn | null>(null);

function setMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function toCanonicalAssetUrl(path: string): string {
  if (path.startsWith('http')) return path;
  return `${SITE_CONFIG.siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
}

export function normalizeCanonicalPath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '');
}

export function buildSeoData(props: SeoHeadProps, pathname: string): ResolvedSeoData {
  const {
    title,
    description,
    image,
    breadcrumbs,
    product,
    faqs,
    article,
    howTo,
    datePublished = SITE_CONFIG.sitePublishedIso,
    dateModified = SITE_CONFIG.siteUpdatedIso,
    speakableSelectors = ['.speakable-summary', '.speakable-answer', '.faq-answer'],
  } = props;

  const normalizedPath = normalizeCanonicalPath(pathname);
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${normalizedPath}`;
  const heroImageUrl = toCanonicalAssetUrl(image || IMAGES.kedarnath);

  const orgId = `${SITE_CONFIG.siteUrl}/#organization`;
  const websiteId = `${SITE_CONFIG.siteUrl}/#website`;
  const logoObject = {
    '@type': 'ImageObject',
    url: toCanonicalAssetUrl(SITE_CONFIG.logo.squareSrc),
    width: SITE_CONFIG.logo.squareWidth,
    height: SITE_CONFIG.logo.squareHeight,
  };

  const resolvedBreadcrumbs: BreadcrumbSchemaItem[] =
    breadcrumbs && breadcrumbs.length > 0
      ? breadcrumbs
      : [{ name: 'Home', path: '/' }];

  const graph: Record<string, unknown>[] = [
    {
      '@type': ['Organization', 'LocalBusiness', 'TravelAgency'],
      '@id': orgId,
      name: SITE_CONFIG.legalName,
      alternateName: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
      logo: logoObject,
      image: heroImageUrl,
      description: SITE_CONFIG.tagline,
      telephone: SITE_CONFIG.phoneSchema,
      email: SITE_CONFIG.email,
      openingHours: SITE_CONFIG.openingHoursSchema,
      datePublished: SITE_CONFIG.sitePublishedIso,
      dateModified: SITE_CONFIG.siteUpdatedIso,
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '09:30',
          closes: '20:00',
        },
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE_CONFIG.addressParts.streetAddress,
        addressLocality: SITE_CONFIG.addressParts.addressLocality,
        addressRegion: SITE_CONFIG.addressParts.addressRegion,
        postalCode: SITE_CONFIG.addressParts.postalCode,
        addressCountry: SITE_CONFIG.addressParts.addressCountry,
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: SITE_CONFIG.phoneSchema,
          contactType: 'customer service',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi'],
          hoursAvailable: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: '09:30',
            closes: '20:00',
          },
        },
      ],
      founder: {
        '@type': 'Person',
        name: SITE_CONFIG.founder.name,
        jobTitle: SITE_CONFIG.founder.title,
        image: toCanonicalAssetUrl(SITE_CONFIG.founder.photo),
      },
      sameAs: [
        SITE_CONFIG.socials.instagram,
        SITE_CONFIG.socials.facebook,
        SITE_CONFIG.socials.youtube,
      ],
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: SITE_CONFIG.siteUrl,
      name: SITE_CONFIG.legalName,
      alternateName: SITE_CONFIG.brandName,
      inLanguage: 'en-IN',
      publisher: { '@id': orgId },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${SITE_CONFIG.siteUrl}/packages?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description,
      inLanguage: 'en-IN',
      datePublished: article?.datePublished ?? datePublished,
      dateModified: article?.dateModified ?? dateModified,
      isPartOf: { '@id': websiteId },
      about: { '@id': orgId },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: speakableSelectors,
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: resolvedBreadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: `${SITE_CONFIG.siteUrl}${normalizeCanonicalPath(crumb.path)}`,
      })),
    },
  ];

  if (product) {
    graph.push({
      '@type': 'Product',
      name: product.name,
      sku: product.sku,
      description: product.description,
      image: toCanonicalAssetUrl(product.image),
      brand: {
        '@type': 'Brand',
        name: SITE_CONFIG.legalName,
      },
      additionalProperty: {
        '@type': 'PropertyValue',
        name: 'Duration',
        value: product.duration,
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: product.price,
        availability: 'https://schema.org/InStock',
        url: canonicalUrl,
        seller: { '@id': orgId },
      },
    });
  }

  if (faqs && faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  if (article) {
    graph.push({
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      headline: article.headline,
      description: article.description,
      image: toCanonicalAssetUrl(article.image),
      author: {
        '@type': 'Person',
        name: article.authorName,
      },
      publisher: {
        '@type': 'Organization',
        '@id': orgId,
        name: SITE_CONFIG.legalName,
        logo: logoObject,
      },
      datePublished: article.datePublished,
      dateModified: article.dateModified,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
      },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: speakableSelectors,
      },
    });
  }

  if (howTo && howTo.steps.length > 0) {
    graph.push({
      '@type': 'HowTo',
      '@id': `${canonicalUrl}#howto`,
      name: howTo.name,
      description: howTo.description,
      ...(howTo.totalTime ? { totalTime: howTo.totalTime } : {}),
      step: howTo.steps.map((s, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        name: s.name,
        text: s.text,
        ...(s.url ? { url: `${canonicalUrl}${s.url}` } : {}),
      })),
    });
  }

  return {
    title,
    description,
    canonicalUrl,
    ogType: article ? 'article' : 'website',
    heroImageUrl,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': graph,
    },
  };
}

export function SeoHead(props: SeoHeadProps) {
  const { pathname } = useLocation();
  const collector = useContext(SeoCollectorContext);
  const seo = buildSeoData(props, pathname);

  // Collect metadata & full JSON-LD graph synchronously during SSG render
  if (collector) {
    collector(seo);
  }

  // Keep <head> synchronized during client-side SPA navigation
  useEffect(() => {
    document.title = seo.title;

    setMetaTag('name', 'description', seo.description);
    setMetaTag('property', 'og:title', seo.title);
    setMetaTag('property', 'og:description', seo.description);
    setMetaTag('property', 'og:url', seo.canonicalUrl);
    setMetaTag('property', 'og:type', seo.ogType);
    setMetaTag('property', 'og:image', seo.heroImageUrl);
    setMetaTag('name', 'twitter:title', seo.title);
    setMetaTag('name', 'twitter:description', seo.description);
    setMetaTag('name', 'twitter:image', seo.heroImageUrl);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', seo.canonicalUrl);

    const existingScript = document.getElementById('spintripp-jsonld');
    if (existingScript) {
      existingScript.remove();
    }
    const script = document.createElement('script');
    script.id = 'spintripp-jsonld';
    script.type = 'application/ld+json';
    script.text = JSON.stringify(seo.jsonLd);
    document.head.appendChild(script);
  }, [seo]);

  return null;
}
