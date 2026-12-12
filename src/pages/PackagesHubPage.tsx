import { useMemo, useState } from 'react';
import { PACKAGES } from '../data/packages';
import { IMAGES, SITE_CONFIG } from '../data/siteConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PackageCard } from '../components/PackageCard';
import { CtaBand } from '../components/CtaBand';
import { SeoHead } from '../components/SeoHead';

type FilterCategory =
  | 'all'
  | 'chardham'
  | 'pan-india'
  | 'circuit'
  | 'single-dham'
  | 'delhi'
  | 'helicopter';
type SortOption = 'recommended' | 'price-asc' | 'duration-asc';

const CHARDHAM_COUNT = PACKAGES.filter((p) => p.category !== 'pan-india').length;
const PAN_INDIA_COUNT = PACKAGES.filter((p) => p.category === 'pan-india').length;

const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: `All Packages (${PACKAGES.length})` },
  { id: 'chardham', label: `Chardham & Yatra (${CHARDHAM_COUNT})` },
  { id: 'pan-india', label: `Pan-India Holidays (${PAN_INDIA_COUNT})` },
  { id: 'delhi', label: 'From Delhi' },
  { id: 'helicopter', label: 'By Helicopter' },
];

export function PackagesHubPage() {
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [sort, setSort] = useState<SortOption>('recommended');

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Packages', path: '/packages' },
  ];

  const filteredPackages = useMemo(() => {
    const base =
      filter === 'all'
        ? PACKAGES
        : filter === 'chardham'
          ? PACKAGES.filter((p) => p.category !== 'pan-india')
          : filter === 'pan-india'
            ? PACKAGES.filter((p) => p.category === 'pan-india')
            : filter === 'delhi'
              ? PACKAGES.filter((p) => p.pickup.toLowerCase().includes('delhi'))
              : PACKAGES.filter((p) => p.category === filter);

    const list = [...base];
    if (sort === 'price-asc') {
      list.sort((a, b) => a.numericPrice - b.numericPrice);
    } else if (sort === 'duration-asc') {
      list.sort((a, b) => a.durationDays - b.durationDays);
    }
    return list;
  }, [filter, sort]);

  return (
    <>
      <SeoHead
        title="Chardham Yatra & Pan-India Tour Packages | Spintripp"
        description="Compare all 16 Spintripp tour packages: Chardham Yatra, Kedarnath, Badrinath, Helicopter tours plus Goa, Kashmir, Golden Triangle, Kerala, Manali, Rishikesh, Jaipur, and Agra holidays."
        image={IMAGES.kedarnath}
        breadcrumbs={breadcrumbs}
      />

      <section aria-labelledby="packages-hub-heading" className="bg-[#F1E7F5] pt-10 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-6 max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#9A7A16] mb-2">
              Verified Pilgrimage &amp; India Holiday Departures · Last updated:{' '}
              <time dateTime={SITE_CONFIG.siteUpdatedIso}>{SITE_CONFIG.siteUpdatedDisplay}</time>
            </p>
            <h1
              id="packages-hub-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#241529] leading-tight"
            >
              Chardham Yatra &amp; Pan-India Tour Packages
            </h1>
            <p className="speakable-summary mt-4 text-base text-[#6B5F73] leading-relaxed">
              Spintripp operates {PACKAGES.length} curated tour packages across India—combining our
              flagship Chardham Yatra and Himalayan pilgrimage circuits with handpicked leisure,
              heritage, and adventure holidays in Goa, Kashmir, Kerala, Manali, Rishikesh, Jaipur,
              Agra, and the Golden Triangle.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="compare-packages-heading" className="py-12 md:py-16 bg-[#FAF6FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="compare-packages-heading" className="sr-only">
            Filter and Compare Tour Packages
          </h2>

          {/* Interactive Filter & Sort Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
            <div
              role="tablist"
              aria-label="Filter tour packages"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F1E7F5] rounded-xl"
            >
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#580869] text-white shadow-sm'
                        : 'text-[#241529] hover:text-[#580869]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <label htmlFor="package-sort" className="text-xs font-medium text-[#6B5F73]">
                Sort by
              </label>
              <select
                id="package-sort"
                name="sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="h-10 px-3 rounded-xl bg-white border border-[#580869]/15 text-sm font-medium text-[#241529] focus:outline-none focus:ring-2 focus:ring-[#580869]"
              >
                <option value="recommended">Recommended</option>
                <option value="price-asc">Starting Price: Low to High</option>
                <option value="duration-asc">Duration: Shortest First</option>
              </select>
            </div>
          </div>

          {/* Packages Grid — Unified Card Template for All 16 Packages */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredPackages.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>

          {/* Answer-Ready Selection Guide */}
          <article
            aria-labelledby="how-to-choose-package"
            className="mt-14 bg-white rounded-2xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(42,3,56,0.06)] space-y-3"
          >
            <h2 id="how-to-choose-package" className="font-display text-2xl sm:text-3xl font-semibold text-[#241529]">
              How Do You Choose the Right Spintripp Tour Package?
            </h2>
            <p className="speakable-answer text-sm sm:text-base text-[#6B5F73] leading-relaxed">
              Choose our 12-day road Chardham Yatra or 6-day helicopter package for sacred
              Himalayan pilgrimages in Uttarakhand. For pan-India holidays, pick Kashmir Paradise or
              Kerala Family Fun for 6–7 day family trips, Romantic Goa or Golden Triangle for 4–5
              day getaways, and Rishikesh, Jaipur, or Agra for crisp weekend escapes.
            </p>
          </article>
        </div>
      </section>

      <CtaBand
        heading="Need a Custom Family or Pan-India Itinerary?"
        description="Share your travel dates, destination, flight ticketing needs, and preferred hotel comfort with our New Delhi desk on 09953223647 for a clear written quote."
        whatsappMessage="Namaste Spintripp! I am comparing packages on spintripp.in and would like a custom tour quote."
      />
    </>
  );
}
