import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Users, Compass, ArrowRight, Phone, MapPin } from 'lucide-react';
import { IMAGES, SITE_CONFIG } from '../data/siteConfig';
import { slugify } from '../utils/slugify';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { CtaBand } from '../components/CtaBand';
import { SeoHead } from '../components/SeoHead';

const VERIFIED_CREDENTIALS = [
  {
    icon: ShieldCheck,
    title: '20+ Years Travel Expertise',
    detail:
      'Led by founder Ranjan Mahajan with over two decades in holiday packages, Chardham trips, and domestic or global air ticketing.',
  },
  {
    icon: Award,
    title: 'Verified Helicopter & Road Fleet',
    detail:
      'Direct links with DGCA-compliant Dehradun helicopter charter partners and hill-trained Garhwal drivers for Chardham tours.',
  },
  {
    icon: Users,
    title: 'Pre-Inspected Mountain Stays',
    detail:
      'Every partner hotel in Barkot, Uttarkashi, Harsil, Guptkashi, Kedarnath, and Badrinath is vetted for warm rooms, hot water, and veg food.',
  },
  {
    icon: Compass,
    title: 'Pan-India & Spiritual Planning',
    detail:
      'Trusted by families for Chardham Yatra as well as curated holidays across Kashmir, Himachal Pradesh, Kerala, and other Indian spots.',
  },
];

export function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
  ];

  return (
    <>
      <SeoHead
        title="About Spintripp — Meet Founder Ranjan Mahajan & Our Travel Experts"
        description="Meet Ranjan Mahajan, Founder of Spintripp in Janakpuri, New Delhi. Over 20 years of expertise in Chardham Yatra, holiday packages, air ticketing, Kashmir, Himachal & Kerala."
        image={SITE_CONFIG.founder.photo}
        breadcrumbs={breadcrumbs}
        article={{
          headline: 'About Spintripp & Founder Ranjan Mahajan',
          description:
            'Learn about Spintripp in Janakpuri, New Delhi and founder Ranjan Mahajan, who brings over 20 years of experience in holiday packages and air ticketing.',
          image: SITE_CONFIG.founder.photo,
          authorName: SITE_CONFIG.founder.name,
          datePublished: SITE_CONFIG.sitePublishedIso,
          dateModified: SITE_CONFIG.siteUpdatedIso,
        }}
      />

      <section aria-labelledby="about-spintripp-title" className="bg-[#F1E7F5] pt-10 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-6 max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#9A7A16] mb-2">
              Janakpuri, New Delhi · 20+ Years in Travel · Last updated:{' '}
              <time dateTime={SITE_CONFIG.siteUpdatedIso}>{SITE_CONFIG.siteUpdatedDisplay}</time>
            </p>
            <h1
              id="about-spintripp-title"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#241529] leading-tight"
            >
              Who Is Spintripp? Making Travel Simple, Comfortable, and Reliable
            </h1>
            <p className="speakable-summary mt-4 text-base sm:text-lg text-[#6B5F73] leading-relaxed">
              Spintripp is a New Delhi travel company founded by Ranjan Mahajan. With over 20 years
              of experience in holiday packages and air ticketing, our Janakpuri desk plans calm,
              well-organized trips to Chardham, Kashmir, Himachal Pradesh, and Kerala.
            </p>
          </div>
        </div>
      </section>

      {/* Meet Our Founder — Exact Verbatim E-E-A-T Copy + Portrait */}
      <section aria-labelledby="meet-our-founder" className="py-16 md:py-24 bg-[#FAF6FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <article className="bg-white rounded-2xl p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_rgba(42,3,56,0.07)] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Portrait Column (4:5 ratio) */}
            <figure className="lg:col-span-5 max-w-md mx-auto lg:mx-0 w-full">
              <div className="rounded-2xl overflow-hidden aspect-[4/5] bg-[#F1E7F5] shadow-[0_14px_38px_rgba(42,3,56,0.14)]">
                <SafeImage
                  src={SITE_CONFIG.founder.photo}
                  alt={SITE_CONFIG.founder.photoAlt}
                  eager
                  sizes="(max-width: 1024px) 100vw, 440px"
                  fallbackTitle="Ranjan Mahajan"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B5F73]">
                <span className="font-semibold text-[#580869]">Ranjan Mahajan</span>
                <span>20+ Years Travel Industry Experience</span>
              </figcaption>
            </figure>

            {/* Verbatim Founder Bio Column */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#9A7A16] mb-2">
                  Leadership &amp; Experience
                </p>
                <h2
                  id="meet-our-founder"
                  className="font-display text-3xl sm:text-4xl font-semibold text-[#241529]"
                >
                  Meet Our Founder
                </h2>
              </div>

              <div className="pt-1 pb-2 border-b border-[#241529]/10">
                <p className="font-display text-2xl font-bold text-[#580869]">Ranjan Mahajan</p>
                <p className="text-sm italic text-[#6B5F73] mt-0.5">Founder, SpinTripp</p>
              </div>

              <div className="space-y-4 text-base text-[#241529]/90 leading-relaxed">
                <p className="speakable-answer">
                  With over 20 years of experience in the travel industry, Ranjan Mahajan is the
                  founder of Spintripp, a company dedicated to creating seamless and memorable
                  travel experiences.
                </p>
                <p>
                  His expertise spans holiday packages &amp; air ticketing, allowing him to provide
                  comprehensive travel solutions to clients. Throughout his career, he has helped
                  numerous travelers plan journeys across India, including destinations such as
                  Chardham, Kashmir, Himachal Pradesh, Kerala, and other popular locations.
                </p>
                <p>
                  Known for his strong industry knowledge, customer-first approach, and attention to
                  detail, Ranjan focuses on delivering reliable, well-organized, and personalized
                  travel services. His vision with Spintripp is to make travel simple, comfortable,
                  and spiritually enriching for every traveler.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-5 text-sm">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold text-[#580869] hover:text-[#2A0338] tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C9A227]" aria-hidden="true" />
                  <span>Speak with our desk: {SITE_CONFIG.phoneDisplay}</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#241529] hover:text-[#580869] underline underline-offset-4"
                >
                  <span>Visit our Janakpuri office</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Company Story & Footprint */}
      <section aria-labelledby="how-spintripp-works" className="py-16 md:py-20 bg-[#F1E7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-wider text-[#9A7A16]">
              Why Travellers Choose Spintripp
            </p>
            <h2
              id="how-spintripp-works"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#241529]"
            >
              How Does Our New Delhi Travel Desk Support Your Trip?
            </h2>
            <p className="speakable-answer text-base text-[#241529]/85 leading-relaxed">
              From our Janakpuri office in New Delhi, Spintripp handles every step of your trip
              under one roof. We book air tickets, private Innova cars, clean mountain hotels, and
              free Uttarakhand Yatra QR passes before you leave home.
            </p>
            <p className="text-sm text-[#6B5F73] flex items-start gap-2 pt-2">
              <MapPin className="w-4 h-4 text-[#580869] mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                <strong className="text-[#241529]">{SITE_CONFIG.legalName}</strong> ·{' '}
                {SITE_CONFIG.address} · {SITE_CONFIG.hours}
              </span>
            </p>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <figure className="rounded-2xl overflow-hidden shadow-[0_14px_40px_rgba(42,3,56,0.12)] aspect-[16/10]">
              <SafeImage
                src={IMAGES.haridwar}
                alt="Evening Ganga Aarti at Har Ki Pauri along the Chardham Yatra route planned by Spintripp"
                sizes="(max-width: 1024px) 100vw, 560px"
                className="w-full h-full object-cover"
              />
            </figure>

            <div className="grid grid-cols-3 gap-4 bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgba(42,3,56,0.06)]">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#580869] tabular-nums">
                  20+ Yrs
                </p>
                <p className="text-xs text-[#6B5F73] mt-1">Founder industry expertise</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#580869] tabular-nums">
                  12,400+
                </p>
                <p className="text-xs text-[#6B5F73] mt-1">Pilgrims &amp; travellers served</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#580869] tabular-nums">
                  7 Days
                </p>
                <p className="text-xs text-[#6B5F73] mt-1">Open Mon–Sun, 9:30–8:00</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Standards & Credentials */}
      <section aria-labelledby="our-commitment-credentials" className="py-16 md:py-20 bg-[#FAF6FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wider text-[#9A7A16] mb-2">
              Service Standards
            </p>
            <h2
              id="our-commitment-credentials"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#241529]"
            >
              Our Commitment &amp; Credentials
            </h2>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VERIFIED_CREDENTIALS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgba(42,3,56,0.06)]"
                >
                  <Icon className="w-6 h-6 text-[#580869] mb-4" aria-hidden="true" />
                  <h3
                    id={`credential-${slugify(item.title)}`}
                    className="font-display text-xl font-semibold text-[#241529] mb-2"
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#6B5F73] leading-relaxed">{item.detail}</p>
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm font-semibold text-[#580869]">
            <Link to="/chardham-yatra-package" className="inline-flex items-center gap-1.5 hover:text-[#2A0338]">
              <span>Explore Flagship Chardham Package</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-1.5 hover:text-[#2A0338]">
              <span>Visit or Contact Our Janakpuri Office</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Plan Your 2027 Pilgrimage With Experienced Specialists"
        whatsappMessage="Namaste Spintripp! I read about Ranjan Mahajan and your team and would like to discuss a 2027 Chardham Yatra plan."
      />
    </>
  );
}
