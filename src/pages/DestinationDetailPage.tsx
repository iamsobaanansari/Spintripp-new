import { Link } from 'react-router-dom';
import { Mountain, Calendar, Footprints, Plane, Train, Car, Compass, ArrowRight } from 'lucide-react';
import { Destination } from '../data/destinations';
import { TourPackage, getPackageByPath } from '../data/packages';
import { getBlogBySlug } from '../data/blog';
import { SITE_CONFIG } from '../data/siteConfig';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { PackageCard } from '../components/PackageCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { CtaBand } from '../components/CtaBand';

interface DestinationDetailPageProps {
  destination: Destination;
}

export function DestinationDetailPage({ destination }: DestinationDetailPageProps) {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Destinations', path: '/destinations' },
    { name: `${destination.name} Dham`, path: destination.path },
  ];

  const matchingPackages = destination.packagePaths
    .map((p) => getPackageByPath(p))
    .filter((pkg): pkg is TourPackage => Boolean(pkg));

  const linkedBlogs = destination.blogSlugs
    .map((slug) => getBlogBySlug(slug))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  return (
    <>
      <SeoHead
        title={destination.seoTitle}
        description={destination.metaDescription}
        image={destination.heroImage}
        breadcrumbs={breadcrumbs}
        article={{
          headline: `${destination.name} Dham Travel Guide 2027`,
          description: destination.metaDescription,
          image: destination.heroImage,
          authorName: SITE_CONFIG.founder.name,
          datePublished: SITE_CONFIG.sitePublishedIso,
          dateModified: SITE_CONFIG.siteUpdatedIso,
        }}
        faqs={destination.faqs}
      />

      {/* Hero */}
      <section aria-labelledby="destination-title" className="relative bg-[#2A0338] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={destination.heroImage}
            alt={destination.heroAlt}
            eager
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2A0338]/92 via-[#2A0338]/75 to-[#2A0338]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2A0338]/88 via-transparent to-[#2A0338]/25" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 md:pt-12 md:pb-20">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="mt-8 max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#E8CB6E] mb-3">
              {destination.district} · {destination.river} · Updated{' '}
              <time dateTime={SITE_CONFIG.siteUpdatedIso}>{SITE_CONFIG.siteUpdatedDisplay}</time>
            </p>
            <h1
              id="destination-title"
              className="font-display text-4xl sm:text-5xl font-semibold text-white leading-tight"
            >
              {destination.name} Dham — Sacred Pilgrimage Guide
            </h1>
            <p className="speakable-summary mt-4 text-base sm:text-lg text-white/90 leading-relaxed">
              {destination.name} Dham is a sacred Himalayan temple dedicated to{' '}
              {destination.deity}, located at {destination.altitude} beside the {destination.river}.{' '}
              {destination.shortDescription}
            </p>
          </div>

          <div className="mt-10 bg-white/95 backdrop-blur-md text-[#241529] rounded-2xl p-5 sm:p-6 shadow-[0_14px_40px_rgba(20,2,28,0.28)] grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="flex items-start gap-3">
              <Mountain className="w-5 h-5 text-[#580869] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <span className="block text-xs text-[#6B5F73]">Altitude</span>
                <span className="text-sm sm:text-base font-semibold tabular-nums">
                  {destination.altitude}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-[#580869] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <span className="block text-xs text-[#6B5F73]">Best Time to Visit</span>
                <span className="text-sm sm:text-base font-semibold">{destination.bestTime}</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Footprints className="w-5 h-5 text-[#C9A227] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <span className="block text-xs text-[#6B5F73]">Trek &amp; Access</span>
                <span className="text-sm sm:text-base font-semibold">
                  {destination.trekDistance}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spiritual Significance & Practical Travel Intel */}
      <section aria-labelledby="why-is-dham-sacred" className="py-16 md:py-20 bg-[#FAF6FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold tracking-wider text-[#9A7A16]">
                Heritage &amp; Devotion · Last updated:{' '}
                <time dateTime={SITE_CONFIG.siteUpdatedIso}>{SITE_CONFIG.siteUpdatedDisplay}</time>
              </p>
              <h2
                id="why-is-dham-sacred"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#241529]"
              >
                Why Is {destination.name} Dham Spiritually Important?
              </h2>
              {destination.spiritualSignificance.map((para, idx) => (
                <p
                  key={idx}
                  className={`${idx === 0 ? 'speakable-answer ' : ''}text-base text-[#241529]/85 leading-relaxed`}
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="lg:col-span-5 space-y-6">
              <article className="bg-white rounded-2xl p-6 sm:p-7 shadow-[0_8px_30px_rgba(42,3,56,0.06)]">
                <h3 id="altitude-and-best-time" className="font-display text-xl font-semibold text-[#580869] mb-2">
                  What Is the Best Time to Visit {destination.name}?
                </h3>
                <p className="text-xs font-medium text-[#9A7A16] mb-3">
                  Kapat Opening Window: {destination.openingWindow}
                </p>
                <p className="text-sm text-[#6B5F73] leading-relaxed">
                  {destination.altitudeAndClimate}
                </p>
              </article>

              <article className="bg-white rounded-2xl p-6 sm:p-7 shadow-[0_8px_30px_rgba(42,3,56,0.06)]">
                <h3 id="trek-and-senior-info" className="font-display text-xl font-semibold text-[#580869] mb-2">
                  Is {destination.name} Easy for Senior Citizens?
                </h3>
                <p className="text-sm text-[#6B5F73] leading-relaxed">
                  {destination.trekAndAccessibility}
                </p>
              </article>
            </div>
          </div>

          {/* How to Reach */}
          <article
            aria-labelledby="how-to-reach-dham"
            className="bg-white rounded-2xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(42,3,56,0.06)]"
          >
            <p className="text-xs font-semibold tracking-wider text-[#9A7A16] mb-2">
              Route Logistics
            </p>
            <h2
              id="how-to-reach-dham"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#241529] mb-6"
            >
              How Do You Reach {destination.name} Dham?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <h3 id="reach-by-air" className="inline-flex items-center gap-2 text-sm font-semibold text-[#580869]">
                  <Plane className="w-4 h-4" aria-hidden="true" />
                  <span>By Air &amp; Helicopter</span>
                </h3>
                <p className="text-sm text-[#6B5F73] leading-relaxed">
                  {destination.howToReach.byAir}
                </p>
              </div>
              <div className="space-y-2">
                <h3 id="reach-by-train" className="inline-flex items-center gap-2 text-sm font-semibold text-[#580869]">
                  <Train className="w-4 h-4" aria-hidden="true" />
                  <span>By Train</span>
                </h3>
                <p className="text-sm text-[#6B5F73] leading-relaxed">
                  {destination.howToReach.byRail}
                </p>
              </div>
              <div className="space-y-2">
                <h3 id="reach-by-road" className="inline-flex items-center gap-2 text-sm font-semibold text-[#580869]">
                  <Car className="w-4 h-4" aria-hidden="true" />
                  <span>By Road</span>
                </h3>
                <p className="text-sm text-[#6B5F73] leading-relaxed">
                  {destination.howToReach.byRoad}
                </p>
              </div>
            </div>
          </article>

          {/* Destination Photos */}
          <div>
            <h2
              id="destination-gallery"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#241529] mb-6"
            >
              Views of {destination.name} &amp; Route
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {destination.gallery.map((photo, idx) => (
                <figure
                  key={idx}
                  className="bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(42,3,56,0.06)]"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#2A0338]">
                    <SafeImage
                      src={photo.src}
                      alt={photo.alt}
                      fallbackTitle={photo.location}
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="p-4">
                    <p className="text-xs font-semibold text-[#9A7A16]">{photo.location}</p>
                    <p className="text-sm text-[#241529] mt-0.5">{photo.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Linked Tour Packages Covering This Destination */}
      <section aria-labelledby="packages-visiting-dham" className="py-16 md:py-20 bg-[#F1E7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#9A7A16] mb-2">
                2027 Guided Departures
              </p>
              <h2
                id="packages-visiting-dham"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#241529]"
              >
                Packages Visiting {destination.name} Dham
              </h2>
            </div>
            <Link
              to="/packages"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#580869] hover:text-[#2A0338] whitespace-nowrap"
            >
              <span>Browse all packages</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {matchingPackages.slice(0, 3).map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Visible Destination FAQs */}
      <div className="bg-[#FAF6FB]">
        <FaqAccordion
          items={destination.faqs}
          headingId="destination-faqs"
          heading={`${destination.name} Dham — Frequently Asked Questions`}
        />
      </div>

      {/* Linked Travel Guides */}
      {linkedBlogs.length > 0 && (
        <section aria-labelledby="destination-guides" className="pb-16 bg-[#FAF6FB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2
              id="destination-guides"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#241529] mb-6"
            >
              Essential Guides for {destination.name} Pilgrims
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {linkedBlogs.map((blog) => (
                <article
                  key={blog.slug}
                  className="group bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgba(42,3,56,0.06)] hover:shadow-[0_14px_34px_rgba(42,3,56,0.11)] transition-all duration-200 hover:-translate-y-1"
                >
                  <p className="text-xs text-[#6B5F73]">
                    <span className="font-semibold text-[#9A7A16]">{blog.category}</span> ·{' '}
                    {blog.readTime} · Updated {blog.updatedDate}
                  </p>
                  <h3
                    id={`blog-link-${blog.slug}`}
                    className="mt-2 font-display text-xl font-semibold text-[#241529] group-hover:text-[#580869]"
                  >
                    <Link to={blog.path}>{blog.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm text-[#6B5F73]">{blog.excerpt}</p>
                  <Link
                    to={blog.path}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#580869]"
                  >
                    <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Read full guide</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        heading={`Plan Your ${destination.name} Yatra`}
        description={`Speak directly with our Janakpuri, New Delhi coordinators on ${SITE_CONFIG.phoneDisplay} for clean ${destination.name} stays, Yatra passes, and private cars.`}
        whatsappMessage={`Namaste Spintripp! I read your ${destination.name} Dham guide and would like to enquire about 2027 packages visiting ${destination.name}.`}
      />
    </>
  );
}
