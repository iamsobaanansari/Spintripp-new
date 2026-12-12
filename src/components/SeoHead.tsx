import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { IMAGES, SITE_CONFIG } from '../data/siteConfig';
import { FaqItem } from '../data/packages';

export interface BreadcrumbSchemaItem {
  name: string;
  path: string;
}

export interface ProductSchemaProps {
  name: string;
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

interface SeoHeadProps {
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

export function SeoHead({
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
}: SeoHeadProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;
    const canonicalUrl = `${SITE_CONFIG.siteUrl}${pathname === '/' ? '' : pathname}`;
    const heroImageUrl = toCanonicalAssetUrl(image || IMAGES.kedarnath);

    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:type', article ? 'article' : 'website');
    setMetaTag('property', 'og:image', heroImageUrl);
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', heroImageUrl);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const orgId = `${SITE_CONFIG.siteUrl}/#organization`;
    const logoObject = {
      '@type': 'ImageObject',
      url: toCanonicalAssetUrl(SITE_CONFIG.logo.src),
      width: SITE_CONFIG.logo.width,
      height: SITE_CONFIG.logo.height,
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
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        inLanguage: 'en-IN',
        datePublished: article?.datePublished ?? datePublished,
        dateModified: article?.dateModified ?? dateModified,
        isPartOf: {
          '@type': 'WebSite',
          '@id': `${SITE_CONFIG.siteUrl}/#website`,
          name: SITE_CONFIG.legalName,
          url: SITE_CONFIG.siteUrl,
        },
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
          item: `${SITE_CONFIG.siteUrl}${crumb.path === '/' ? '' : crumb.path}`,
        })),
      },
    ];

    if (product) {
      graph.push({
        '@type': 'Product',
        name: product.name,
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

    const existingScript = document.getElementById('spintripp-jsonld');
    if (existingScript) {
      existingScript.remove();
    }
    const script = document.createElement('script');
    script.id = 'spintripp-jsonld';
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
    document.head.appendChild(script);
  }, [
    title,
    description,
    image,
    pathname,
    breadcrumbs,
    product,
    faqs,
    article,
    howTo,
    datePublished,
    dateModified,
    speakableSelectors,
  ]);

  return null;
}
