import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blog';
import { IMAGES, SITE_CONFIG } from '../data/siteConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { CtaBand } from '../components/CtaBand';
import { SeoHead } from '../components/SeoHead';

export function BlogHubPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Travel Guides', path: '/blog' },
  ];

  const [featured, ...rest] = BLOG_POSTS;

  return (
    <>
      <SeoHead
        title="Chardham Yatra Travel Guides & 2027 Planning Blog | Spintripp"
        description="Practical 2027 Chardham Yatra guides by Ranjan Mahajan and the Spintripp team: registration steps, Kedarnath trek prep, Delhi budget breakdown, and packing checklist."
        image={IMAGES.haridwar}
        breadcrumbs={breadcrumbs}
      />

      <section aria-labelledby="blog-hub-title" className="bg-[#F1E7F5] pt-10 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-6 max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#9A7A16] mb-2">
              Field-Tested Himalayan Advice · Last updated:{' '}
              <time dateTime={SITE_CONFIG.siteUpdatedIso}>{SITE_CONFIG.siteUpdatedDisplay}</time>
            </p>
            <h1
              id="blog-hub-title"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#241529] leading-tight"
            >
              Chardham Travel Guides &amp; 2027 Advisories
            </h1>
            <p className="speakable-summary mt-4 text-base text-[#6B5F73] leading-relaxed">
              Our travel guides are written and reviewed by founder Ranjan Mahajan and our
              Himalayan trek leads. Read clear, step-by-step advice on 2027 Yatra registration,
              Kedarnath trek fitness, realistic Delhi costs, and mountain packing lists.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="all-travel-guides" className="py-14 md:py-20 bg-[#FAF6FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <h2 id="all-travel-guides" className="sr-only">
            Featured and Recent Travel Guides
          </h2>

          {/* Featured Guide */}
          <article className="group bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(42,3,56,0.06)] hover:shadow-[0_18px_42px_rgba(42,3,56,0.12)] transition-all duration-200 grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <Link
              to={featured.path}
              aria-label={`Read ${featured.title}`}
              className="lg:col-span-6 block overflow-hidden bg-[#2A0338]"
            >
              <SafeImage
                src={featured.heroImage}
                alt={featured.heroAlt}
                eager
                sizes="(max-width: 1024px) 100vw, 600px"
                className="w-full h-full min-h-[260px] object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="sr-only">Read {featured.title}</span>
            </Link>
            <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-center">
              <p className="text-xs text-[#6B5F73] mb-2">
                <span className="font-semibold text-[#9A7A16]">{featured.category}</span> ·{' '}
                {featured.readTime} · Last updated:{' '}
                <time dateTime={featured.isoUpdated}>{featured.updatedDate}</time>
              </p>
              <h3
                id={`featured-${featured.slug}`}
                className="font-display text-2xl sm:text-3xl font-semibold text-[#241529] group-hover:text-[#580869] transition-colors"
              >
                <Link to={featured.path}>{featured.title}</Link>
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#6B5F73] leading-relaxed">
                {featured.excerpt}
              </p>
              <p className="mt-4 text-xs text-[#6B5F73]">
                By <span className="font-semibold text-[#241529]">{featured.author.name}</span> ·
                Reviewed by {featured.reviewer.name}
              </p>
              <div className="mt-6">
                <Link
                  to={featured.path}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C9A227] hover:bg-[#B58F1B] text-[#2A0338] text-sm font-semibold transition-colors"
                >
                  <span>Read Complete Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </article>

          {/* Remaining 4 Guides */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {rest.map((post) => (
              <article
                key={post.slug}
                className="group bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(42,3,56,0.06)] hover:shadow-[0_18px_42px_rgba(42,3,56,0.12)] transition-all duration-200 hover:-translate-y-1 flex flex-col"
              >
                <Link
                  to={post.path}
                  aria-label={`Read ${post.title}`}
                  className="block aspect-[16/9] overflow-hidden bg-[#2A0338]"
                >
                  <SafeImage
                    src={post.heroImage}
                    alt={post.heroAlt}
                    fallbackTitle={post.title}
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="sr-only">Read {post.title}</span>
                </Link>
                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  <p className="text-xs text-[#6B5F73] mb-2">
                    <span className="font-semibold text-[#9A7A16]">{post.category}</span> ·{' '}
                    {post.readTime} · Updated{' '}
                    <time dateTime={post.isoUpdated}>{post.updatedDate}</time>
                  </p>
                  <h3
                    id={`article-${post.slug}`}
                    className="font-display text-xl sm:text-2xl font-semibold text-[#241529] group-hover:text-[#580869] transition-colors"
                  >
                    <Link to={post.path}>{post.title}</Link>
                  </h3>
                  <p className="mt-2.5 text-sm text-[#6B5F73] leading-relaxed flex-1">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#241529]/10 flex items-center justify-between gap-4 text-xs">
                    <span className="text-[#6B5F73]">By {post.author.name}</span>
                    <Link
                      to={post.path}
                      className="inline-flex items-center gap-1 font-semibold text-[#580869] hover:text-[#2A0338]"
                    >
                      <span>Read guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Have a Question About 2027 Registration or Routes?"
        description="Message our Janakpuri, New Delhi travel desk directly on WhatsApp or call 09953223647 for direct answers from local planners."
      />
    </>
  );
}
