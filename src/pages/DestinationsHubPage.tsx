import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { IMAGES, SITE_CONFIG } from '../data/siteConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { ChardhamRouteMap } from '../components/ChardhamRouteMap';
import { CtaBand } from '../components/CtaBand';
import { SeoHead } from '../components/SeoHead';

export function DestinationsHubPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Destinations', path: '/destinations' },
  ];

  return (
    <>
      <SeoHead
        title="Chardham Yatra Destinations — Kedarnath, Badrinath, Gangotri & Yamunotri | Spintripp"
        description="Explore all four Uttarakhand Chardham shrines: Kedarnath, Badrinath, Gangotri, and Yamunotri. Altitudes, trek difficulty, best seasons, and tour packages."
        image={IMAGES.badrinath}
        breadcrumbs={breadcrumbs}
      />

      <section aria-labelledby="destinations-hub-title" className="bg-[#F1E7F5] pt-10 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-6 max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#9A7A16] mb-2">
              Garhwal Himalayan Circuit · Last updated:{' '}
              <time dateTime={SITE_CONFIG.siteUpdatedIso}>{SITE_CONFIG.siteUpdatedDisplay}</time>
            </p>
            <h1
              id="destinations-hub-title"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#241529] leading-tight"
            >
              Which Four Sacred Destinations Make Up Chardham?
            </h1>
            <p className="speakable-summary mt-4 text-base text-[#6B5F73] leading-relaxed">
              The four Uttarakhand Chardham shrines are Yamunotri, Gangotri, Kedarnath, and
              Badrinath. Each temple sits above 3,100 metres in the Garhwal Himalayas and opens from
              May to November. Explore altitudes, trek details, and direct road routes below.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="four-dham-guides" className="py-14 md:py-20 bg-[#FAF6FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <h2 id="four-dham-guides" className="sr-only">
            Individual Shrine Travel Guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DESTINATIONS.map((dest) => (
              <article
                key={dest.slug}
                className="group bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(42,3,56,0.06)] hover:shadow-[0_18px_42px_rgba(42,3,56,0.12)] transition-all duration-200 hover:-translate-y-1 flex flex-col"
              >
                <Link to={dest.path} className="block relative aspect-[16/10] overflow-hidden bg-[#2A0338]">
                  <SafeImage
                    src={dest.heroImage}
                    alt={dest.heroAlt}
                    fallbackTitle={dest.name}
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2A0338]/75 via-transparent to-transparent" />
                  <p className="absolute bottom-3 left-5 right-5 text-xs font-medium text-white/90 tabular-nums">
                    {dest.district} · Elevation {dest.altitude}
                  </p>
                </Link>

                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  <p className="text-xs font-semibold text-[#9A7A16] mb-1">{dest.deity}</p>
                  <h3
                    id={`dham-${dest.slug}`}
                    className="font-display text-2xl sm:text-3xl font-semibold text-[#241529] group-hover:text-[#580869] transition-colors"
                  >
                    <Link to={dest.path}>{dest.name} Dham</Link>
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#6B5F73] leading-relaxed flex-1">
                    {dest.shortDescription}
                  </p>

                  <dl className="mt-5 pt-4 border-t border-[#241529]/10 grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <dt className="text-[#6B5F73]">Access / Trek</dt>
                      <dd className="font-semibold text-[#241529] mt-0.5">
                        {dest.trekDistance.split('(')[0].trim()}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#6B5F73]">Best Time</dt>
                      <dd className="font-semibold text-[#241529] mt-0.5">{dest.bestTime}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex items-center justify-between gap-4">
                    <Link
                      to={dest.path}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#580869] hover:text-[#2A0338]"
                    >
                      <span>Explore {dest.name} Guide</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to={dest.packagePaths[0]}
                      className="text-xs font-semibold text-[#9A7A16] hover:text-[#2A0338] underline underline-offset-4"
                    >
                      View Tour Package
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <ChardhamRouteMap />
        </div>
      </section>

      <CtaBand
        heading="Visit One Shrine or All Four Together"
        description="Whether you plan a 4-day Badrinath trip with elders or the 12-day Chardham circuit, our Janakpuri, New Delhi desk will pick the safest route."
      />
    </>
  );
}
