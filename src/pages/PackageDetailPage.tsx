import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  X,
  MessageCircle,
  ArrowRight,
  Calendar,
  MapPin,
  Clock,
  Car,
  Compass,
} from 'lucide-react';
import { TourPackage, getPackageByPath } from '../data/packages';
import { getDestinationBySlug } from '../data/destinations';
import { getBlogBySlug } from '../data/blog';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';
import { slugify } from '../utils/slugify';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { ChardhamRouteMap } from '../components/ChardhamRouteMap';
import { FaqAccordion } from '../components/FaqAccordion';
import { PackageCard } from '../components/PackageCard';
import { CtaBand } from '../components/CtaBand';

interface PackageDetailPageProps {
  pkg: TourPackage;
}

export function PackageDetailPage({ pkg }: PackageDetailPageProps) {
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState<number | null>(null);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Packages', path: '/packages' },
    { name: pkg.title, path: pkg.path },
  ];

  const relatedPackages = pkg.relatedPackagePaths
    .map((path) => getPackageByPath(path))
    .filter((p): p is TourPackage => Boolean(p));

  const linkedDestinations = pkg.destinationSlugs
    .map((slug) => getDestinationBySlug(slug))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const linkedBlogs = pkg.blogSlugs
    .map((slug) => getBlogBySlug(slug))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const isPanIndia = pkg.category === 'pan-india';
  const enquiryMessage = isPanIndia
    ? `Namaste Spintripp! I would like to enquire about the ${pkg.title} (${pkg.duration}, starting ${pkg.startingPrice}). Please share available dates and full details.`
    : `Namaste Spintripp! I would like to enquire about the ${pkg.title} (${pkg.duration}, starting ${pkg.startingPrice}). Please share the 2027 dates and full tariff.`;

  return (
    <>
      <SeoHead
        title={pkg.seoTitle}
        description={pkg.metaDescription}
        image={pkg.heroImage}
        breadcrumbs={breadcrumbs}
        product={{
          name: pkg.primaryKeyword,
          sku: pkg.sku,
          description: pkg.metaDescription,
          price: pkg.numericPrice,
          image: pkg.heroImage,
          duration: pkg.duration,
        }}
        howTo={{
          name: `How to Complete the ${pkg.title} (${pkg.duration})`,
          description: `Step-by-step ${pkg.durationDays}-day itinerary for the ${pkg.title} starting from ${pkg.pickup}.`,
          totalTime: `P${pkg.durationDays}D`,
          steps: pkg.itinerary.map((d) => ({
            name: `Day ${d.day}: ${d.title}`,
            text: d.description,
            url: `#day-${d.day}-${slugify(d.title)}`,
          })),
        }}
        faqs={pkg.faqs}
      />

      {/* Package Hero */}
      <section aria-labelledby="package-title" className="relative bg-[#2A0338] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={pkg.heroImage}
            alt={pkg.heroAlt}
            eager
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2A0338]/92 via-[#2A0338]/75 to-[#2A0338]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2A0338]/90 via-transparent to-[#2A0338]/30" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 md:pt-12 md:pb-20">
          <Breadcrumbs items={breadcrumbs} tone="dark" />

          <div className="mt-8 max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#E8CB6E] mb-3">
              {pkg.isFlagship
                ? 'Flagship 2027 Circuit'
                : isPanIndia
                  ? `Curated India Holiday · ${pkg.pickup}`
                  : `2027 Verified Tour · ${pkg.pickup}`}{' '}
              · Updated{' '}
              <time dateTime={SITE_CONFIG.siteUpdatedIso}>{SITE_CONFIG.siteUpdatedDisplay}</time>
            </p>
            <h1
              id="package-title"
              className="font-display text-3xl sm:text-5xl lg:text-[54px] font-semibold text-white leading-[1.1] tracking-tight"
            >
              {pkg.primaryKeyword}
            </h1>
            <p className="speakable-summary mt-4 text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl">
              {pkg.shortHighlight}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={getWhatsAppUrl(enquiryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C9A227] hover:bg-[#B58F1B] text-[#2A0338] text-sm sm:text-base font-semibold shadow-lg transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
              <a
                href="#itinerary"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/12 hover:bg-white/20 text-white border border-white/25 backdrop-blur-sm text-sm sm:text-base font-medium transition-colors whitespace-nowrap"
              >
                <span>View Day-Wise Itinerary</span>
              </a>
            </div>
          </div>

          {/* Quick-Facts Bar (AEO Early Plain Facts) */}
          <div className="mt-10 bg-white/95 backdrop-blur-md text-[#241529] rounded-2xl p-5 sm:p-6 shadow-[0_14px_40px_rgba(20,2,28,0.28)] grid grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#580869] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <span className="block text-xs text-[#6B5F73]">Duration</span>
                <span className="text-sm sm:text-base font-semibold text-[#241529] tabular-nums">
                  {pkg.quickFacts.duration}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#580869] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <span className="block text-xs text-[#6B5F73]">Pickup &amp; Drop</span>
                <span className="text-sm sm:text-base font-semibold text-[#241529]">
                  {pkg.quickFacts.pickup}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Car className="w-5 h-5 text-[#580869] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <span className="block text-xs text-[#6B5F73]">Travel Mode</span>
                <span className="text-sm sm:text-base font-semibold text-[#241529]">
                  {pkg.quickFacts.mode}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-[#C9A227] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <span className="block text-xs text-[#6B5F73]">Starting Price</span>
                <span className="text-base sm:text-lg font-bold text-[#580869] tabular-nums">
                  {pkg.quickFacts.startingPrice}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Side Summary */}
      <section aria-labelledby="package-overview" className="py-14 md:py-20 bg-[#FAF6FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-5">
              <p className="text-xs font-semibold tracking-wider text-[#9A7A16]">
                {isPanIndia ? 'Tour Overview' : 'Pilgrimage Overview'} · Last updated:{' '}
                <time dateTime={SITE_CONFIG.siteUpdatedIso}>{SITE_CONFIG.siteUpdatedDisplay}</time>
              </p>
              <h2
                id="package-overview"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#241529]"
              >
                What Does the {pkg.title} Include?
              </h2>
              {pkg.overviewParagraphs.map((para, i) => (
                <p
                  key={i}
                  className={`${i === 0 ? 'speakable-answer ' : ''}text-base text-[#241529]/85 leading-relaxed`}
                >
                  {para}
                </p>
              ))}

              {linkedDestinations.length > 0 && (
                <div className="pt-4 border-t border-[#241529]/10">
                  <p className="text-xs font-semibold text-[#6B5F73] mb-2">
                    Sacred Shrines Covered on This Route:
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                    {linkedDestinations.map((dest) => (
                      <Link
                        key={dest.slug}
                        to={dest.path}
                        className="inline-flex items-center gap-1 font-semibold text-[#580869] hover:text-[#2A0338] underline underline-offset-4 decoration-[#580869]/30 hover:decoration-[#580869]"
                      >
                        {dest.name} Dham Guide
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Side Summary Card */}
            <aside className="lg:col-span-4 bg-white rounded-2xl p-6 sm:p-7 shadow-[0_8px_30px_rgba(42,3,56,0.06)] lg:sticky lg:top-24">
              <p className="text-xs font-semibold text-[#9A7A16] mb-1">
                {isPanIndia ? 'Package Tariff' : '2027 Season Tariff'}
              </p>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-3xl font-bold text-[#241529] tabular-nums">
                  {pkg.startingPrice}
                </span>
                <span className="text-xs text-[#6B5F73]">
                  {isPanIndia ? 'starting tariff' : 'per person'}
                </span>
              </div>

              <dl className="mt-5 pt-5 border-t border-[#241529]/10 space-y-3 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-[#6B5F73]">Package Code</dt>
                  <dd className="font-semibold text-[#580869] text-right tabular-nums">{pkg.sku}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#6B5F73]">Best Season</dt>
                  <dd className="font-medium text-[#241529] text-right">{pkg.quickFacts.bestSeason}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#6B5F73]">Tour Style</dt>
                  <dd className="font-medium text-[#241529] text-right">{pkg.quickFacts.groupStyle}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#6B5F73]">Meal Plan</dt>
                  <dd className="font-medium text-[#241529] text-right">
                    {pkg.quickFacts.mealPlan ?? 'Pure Veg Breakfast & Dinner'}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#6B5F73]">
                    {isPanIndia ? 'Trip Support' : 'Yatra Registration'}
                  </dt>
                  <dd className="font-medium text-[#580869] text-right">
                    {pkg.quickFacts.assistance ?? 'Included Free'}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 space-y-3">
                <a
                  href={getWhatsAppUrl(enquiryMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#C9A227] hover:bg-[#B58F1B] text-[#2A0338] text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Get PDF Itinerary on WhatsApp</span>
                </a>
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F1E7F5] hover:bg-[#E5D3EC] text-[#580869] text-sm font-semibold transition-colors"
                >
                  <span>Request Custom Family Quote</span>
                </Link>
              </div>
            </aside>
          </div>

          {pkg.isFlagship && (
            <div className="mt-14">
              <ChardhamRouteMap />
            </div>
          )}
        </div>
      </section>

      {/* Day-Wise Itinerary */}
      <section id="itinerary" aria-labelledby="day-wise-itinerary" className="py-16 md:py-20 bg-[#F1E7F5] scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-10">
            <p className="text-xs font-semibold tracking-wider text-[#9A7A16] mb-2">
              Complete Day-by-Day Schedule
            </p>
            <h2
              id="day-wise-itinerary"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#241529]"
            >
              {pkg.durationDays === 1
                ? 'How Does the Same-Day Itinerary Work?'
                : `How Does the ${pkg.durationDays}-Day Itinerary Work?`}
            </h2>
          </header>

          <div className="space-y-5">
            {pkg.itinerary.map((item) => (
              <article
                key={item.day}
                className="bg-white rounded-2xl p-6 sm:p-7 shadow-[0_6px_24px_rgba(42,3,56,0.05)]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#241529]/10">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-xl sm:text-2xl font-bold text-[#580869] tabular-nums shrink-0">
                      Day {String(item.day).padStart(2, '0')}
                    </span>
                    <h3
                      id={`day-${item.day}-${slugify(item.title)}`}
                      className="font-display text-lg sm:text-xl font-semibold text-[#241529]"
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#6B5F73] tabular-nums shrink-0">
                    {item.distance ? `${item.distance}` : item.route}
                    {item.altitude ? ` · Elev. ${item.altitude}` : ''}
                  </p>
                </div>

                <p className="mt-4 text-sm sm:text-base text-[#241529]/85 leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-4 pt-4 border-t border-[#241529]/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#6B5F73]">
                  <p>
                    <span className="font-semibold text-[#241529]">Highlights:</span>{' '}
                    {item.highlights.join(' · ')}
                  </p>
                  <p className="whitespace-nowrap shrink-0">
                    <span className="font-semibold text-[#580869]">Meals:</span> {item.meals} ·{' '}
                    <span className="font-semibold text-[#580869]">Stay:</span> {item.stay}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Inclusions & Exclusions */}
      <section aria-labelledby="inclusions-exclusions" className="py-16 md:py-20 bg-[#FAF6FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-10">
            <p className="text-xs font-semibold tracking-wider text-[#9A7A16] mb-2">
              Complete Transparency
            </p>
            <h2
              id="inclusions-exclusions"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#241529]"
            >
              What Is Included and Excluded in the Tariff?
            </h2>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(42,3,56,0.06)]">
              <h3 id="package-inclusions" className="font-display text-2xl font-semibold text-[#580869] mb-5">
                Included in Your Package
              </h3>
              <ul className="space-y-3.5">
                {pkg.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-3 text-sm sm:text-base text-[#241529]">
                    <Check className="w-5 h-5 text-[#580869] mt-0.5 shrink-0" aria-hidden="true" />
                    <span className="leading-relaxed">{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(42,3,56,0.06)]">
              <h3 id="package-exclusions" className="font-display text-2xl font-semibold text-[#241529] mb-5">
                Not Included
              </h3>
              <ul className="space-y-3.5">
                {pkg.exclusions.map((exc) => (
                  <li key={exc} className="flex items-start gap-3 text-sm sm:text-base text-[#6B5F73]">
                    <X className="w-5 h-5 text-[#9A7A16] mt-0.5 shrink-0" aria-hidden="true" />
                    <span className="leading-relaxed">{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Hotel Categories & 2027 Departure Dates */}
      <section aria-labelledby="hotels-and-departures" className="py-16 md:py-20 bg-[#F1E7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <header>
            <p className="text-xs font-semibold tracking-wider text-[#9A7A16] mb-2">
              Accommodation &amp; Tariff
            </p>
            <h2
              id="hotels-and-departures"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#241529]"
            >
              {isPanIndia
                ? 'Package Options & Departure Windows'
                : 'Hotel Categories & 2027 Departure Dates'}
            </h2>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {pkg.hotelTiers.map((tier) => (
              <article
                key={tier.category}
                className="bg-white rounded-2xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(42,3,56,0.06)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#241529]/10">
                    <div>
                      <h3
                        id={`hotel-tier-${slugify(tier.category)}`}
                        className="font-display text-2xl font-semibold text-[#241529]"
                      >
                        {tier.category}
                      </h3>
                      <p className="text-xs text-[#6B5F73] mt-0.5">{tier.stayStyle}</p>
                    </div>
                    <p className="text-xl sm:text-2xl font-bold text-[#580869] tabular-nums shrink-0">
                      {tier.pricePerPerson}
                    </p>
                  </div>
                  <p className="mt-4 text-sm text-[#241529] leading-relaxed">
                    <span className="font-semibold text-[#580869]">Representative Hotels: </span>
                    {tier.properties}
                  </p>
                </div>
                <p className="mt-4 pt-4 border-t border-[#241529]/5 text-xs text-[#6B5F73]">
                  <span className="font-semibold text-[#241529]">Ideal for:</span> {tier.idealFor}
                </p>
              </article>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(42,3,56,0.06)] overflow-hidden">
            <div className="p-6 sm:p-7 border-b border-[#241529]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 id="departure-dates-2027" className="font-display text-2xl font-semibold text-[#241529]">
                {isPanIndia ? 'Available Departure Windows' : '2027 Batch Departure Windows'}
              </h3>
              <span className="text-xs text-[#6B5F73]">
                {isPanIndia
                  ? 'Custom private dates available all season with flight ticketing support'
                  : 'Private family dates also open daily May–June & Sept–Oct'}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF6FB] text-xs font-semibold text-[#6B5F73] border-b border-[#241529]/10">
                    <th className="py-3.5 px-6">Month</th>
                    <th className="py-3.5 px-6">Scheduled Departure Dates</th>
                    <th className="py-3.5 px-6">Status</th>
                    <th className="py-3.5 px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#241529]/10 text-sm">
                  {pkg.departureDates.map((batch) => (
                    <tr key={batch.month} className="hover:bg-[#FAF6FB]/60">
                      <td className="py-4 px-6 font-semibold text-[#241529]">{batch.month}</td>
                      <td className="py-4 px-6 text-[#241529]/85 tabular-nums">{batch.dates}</td>
                      <td className="py-4 px-6 text-[#580869] font-medium">{batch.availability}</td>
                      <td className="py-4 px-6 text-right">
                        <a
                          href={getWhatsAppUrl(
                            `Namaste Spintripp! Please check seat availability for ${pkg.title} in ${batch.month}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-[#580869] hover:text-[#2A0338] underline underline-offset-4 whitespace-nowrap"
                        >
                          Reserve Date
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Route & Shrine Photo Gallery */}
      <section aria-labelledby="route-photo-gallery" className="py-16 md:py-20 bg-[#FAF6FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-10">
            <p className="text-xs font-semibold tracking-wider text-[#9A7A16] mb-2">
              {isPanIndia ? 'Destination Highlights' : 'Along the Sacred Trail'}
            </p>
            <h2
              id="route-photo-gallery"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#241529]"
            >
              {isPanIndia ? 'Destination & Route Gallery' : 'Shrine & Route Gallery'}
            </h2>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pkg.gallery.map((photo, idx) => (
              <button
                key={`${photo.location}-${idx}`}
                type="button"
                onClick={() => setSelectedGalleryIndex(idx)}
                className="group text-left bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(42,3,56,0.06)] hover:shadow-[0_16px_38px_rgba(42,3,56,0.12)] transition-all duration-200 hover:-translate-y-1 cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#2A0338]">
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackTitle={photo.location}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold text-[#9A7A16]">{photo.location}</p>
                  <p className="text-sm font-medium text-[#241529] mt-0.5">{photo.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Gallery */}
      {selectedGalleryIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery photo viewer"
          onClick={() => setSelectedGalleryIndex(null)}
          className="fixed inset-0 z-50 bg-[#2A0338]/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="aspect-[16/10] bg-[#2A0338]">
              <SafeImage
                src={pkg.gallery[selectedGalleryIndex].src}
                alt={pkg.gallery[selectedGalleryIndex].alt}
                sizes="(max-width: 900px) 100vw, 896px"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#9A7A16]">
                  {pkg.gallery[selectedGalleryIndex].location}
                </p>
                <p className="text-sm sm:text-base font-medium text-[#241529]">
                  {pkg.gallery[selectedGalleryIndex].caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedGalleryIndex(null)}
                className="px-4 py-2 rounded-xl bg-[#F1E7F5] text-[#580869] text-xs font-semibold hover:bg-[#E4D1EC] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Package FAQs (Schema-Marked) */}
      <div className="bg-[#F1E7F5]">
        <FaqAccordion
          items={pkg.faqs}
          headingId="package-faqs"
          heading={`${pkg.title} — Frequently Asked Questions`}
        />
      </div>

      {/* Helpful Reading Guides + Related Packages */}
      <section aria-labelledby="recommended-guides-and-packages" className="py-16 md:py-20 bg-[#FAF6FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {linkedBlogs.length > 0 && (
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#9A7A16] mb-2">
                Prepare for Your Yatra
              </p>
              <h2
                id="recommended-guides-and-packages"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#241529] mb-6"
              >
                Recommended Travel Guides
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {linkedBlogs.map((blog) => (
                  <article
                    key={blog.slug}
                    className="group bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgba(42,3,56,0.06)] hover:shadow-[0_14px_34px_rgba(42,3,56,0.11)] transition-all duration-200 hover:-translate-y-1"
                  >
                    <p className="text-xs text-[#6B5F73]">
                      <span className="font-semibold text-[#9A7A16]">{blog.category}</span> ·{' '}
                      {blog.readTime}
                    </p>
                    <h3
                      id={`related-guide-${blog.slug}`}
                      className="mt-2 font-display text-lg font-semibold text-[#241529] group-hover:text-[#580869] transition-colors"
                    >
                      <Link to={blog.path}>{blog.title}</Link>
                    </h3>
                    <Link
                      to={blog.path}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#580869]"
                    >
                      <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Read guide</span>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          )}

          {relatedPackages.length > 0 && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#9A7A16] mb-2">
                    {isPanIndia ? 'Explore More Holidays' : 'Explore More Circuits'}
                  </p>
                  <h2
                    id="related-packages"
                    className="font-display text-2xl sm:text-3xl font-semibold text-[#241529]"
                  >
                    {isPanIndia ? 'Related India Tour Packages' : 'Related Pilgrimage Packages'}
                  </h2>
                </div>
                <Link
                  to="/packages"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#580869] hover:text-[#2A0338] whitespace-nowrap"
                >
                  <span>View all packages</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {relatedPackages.map((rel) => (
                  <PackageCard key={rel.slug} pkg={rel} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CtaBand
        heading={isPanIndia ? `Book Your ${pkg.title}` : `Book Your 2027 ${pkg.title}`}
        description={
          isPanIndia
            ? 'Lock verified resorts, private AC transfers, and optional air ticketing directly with our Janakpuri, New Delhi desk.'
            : 'Lock clean mountain stays, veg meals, and official Yatra QR passes directly with our Janakpuri, New Delhi desk.'
        }
        whatsappMessage={enquiryMessage}
      />
    </>
  );
}
