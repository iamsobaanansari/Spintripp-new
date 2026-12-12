import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { BlogPost, BLOG_POSTS } from '../data/blog';
import { slugify } from '../utils/slugify';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { CtaBand } from '../components/CtaBand';

interface BlogArticlePageProps {
  post: BlogPost;
}

export function BlogArticlePage({ post }: BlogArticlePageProps) {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Travel Guides', path: '/blog' },
    { name: post.title, path: post.path },
  ];

  const otherGuides = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  const isStepByStepGuide =
    post.slug.includes('registration') ||
    post.slug.includes('trek') ||
    post.slug.includes('packing');

  return (
    <>
      <SeoHead
        title={post.seoTitle}
        description={post.metaDescription}
        image={post.heroImage}
        breadcrumbs={breadcrumbs}
        article={{
          headline: post.title,
          description: post.metaDescription,
          image: post.heroImage,
          authorName: post.author.name,
          datePublished: post.isoPublished,
          dateModified: post.isoUpdated,
        }}
        howTo={
          isStepByStepGuide
            ? {
                name: post.title,
                description: post.excerpt,
                steps: post.sections.map((sec) => ({
                  name: sec.heading,
                  text: sec.paragraphs.join(' '),
                  url: `#${slugify(sec.heading)}`,
                })),
              }
            : undefined
        }
      />

      <article className="bg-[#FAF6FB]">
        {/* Header Band */}
        <header className="bg-[#F1E7F5] pt-10 pb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={breadcrumbs} />

            <p className="mt-6 text-xs text-[#6B5F73]">
              <span className="font-semibold text-[#9A7A16]">{post.category}</span> ·{' '}
              {post.readTime} · Published{' '}
              <time dateTime={post.isoPublished}>{post.publishedDate}</time> · Last updated:{' '}
              <time dateTime={post.isoUpdated} className="font-semibold text-[#241529]">
                {post.updatedDate}
              </time>
            </p>

            <h1
              id={`article-title-${post.slug}`}
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#241529] leading-tight"
            >
              {post.title}
            </h1>
            <p className="speakable-summary mt-4 text-base sm:text-lg text-[#6B5F73] leading-relaxed">
              {post.excerpt}
            </p>

            <div className="mt-6 pt-5 border-t border-[#580869]/15 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="block text-[#6B5F73]">Written by</span>
                <span className="font-semibold text-[#241529]">{post.author.name}</span>
                <span className="block text-[#6B5F73]">{post.author.role}</span>
              </div>
              <div>
                <span className="block text-[#6B5F73]">Reviewed for accuracy by</span>
                <span className="font-semibold text-[#241529]">{post.reviewer.name}</span>
                <span className="block text-[#6B5F73]">{post.reviewer.role}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Photo */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
          <figure className="rounded-2xl overflow-hidden shadow-[0_14px_40px_rgba(42,3,56,0.12)] aspect-[16/9] bg-[#2A0338]">
            <SafeImage
              src={post.heroImage}
              alt={post.heroAlt}
              eager
              sizes="(max-width: 900px) 100vw, 832px"
              className="w-full h-full object-cover"
            />
          </figure>
        </div>

        {/* Article Body */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-10">
          {post.sections.map((section) => {
            const secId = slugify(section.heading);
            return (
              <section key={section.heading} aria-labelledby={secId} className="space-y-4">
                <h2
                  id={secId}
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#241529]"
                >
                  {section.heading}
                </h2>

                {section.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={`${idx === 0 ? 'speakable-answer ' : ''}text-base text-[#241529]/85 leading-relaxed`}
                  >
                    {para}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="bg-white rounded-2xl p-6 shadow-[0_6px_24px_rgba(42,3,56,0.05)] space-y-3">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-sm sm:text-base text-[#241529]">
                        <Check className="w-4 h-4 text-[#580869] mt-1 shrink-0" aria-hidden="true" />
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="bg-white rounded-2xl shadow-[0_6px_24px_rgba(42,3,56,0.05)] overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-[#F1E7F5] text-xs font-semibold text-[#580869]">
                            {section.table.headers.map((header) => (
                              <th key={header} className="py-3.5 px-5 whitespace-nowrap">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#241529]/10 text-sm">
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-[#FAF6FB]/60">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`py-3.5 px-5 tabular-nums ${
                                    cIdx === 0 ? 'font-semibold text-[#241529]' : 'text-[#6B5F73]'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </section>
            );
          })}

          {/* Contextual Internal Links */}
          <aside
            aria-labelledby="recommended-packages-and-guides"
            className="bg-white rounded-2xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(42,3,56,0.06)]"
          >
            <p className="text-xs font-semibold tracking-wider text-[#9A7A16] mb-2">
              Plan Your Pilgrimage
            </p>
            <h2
              id="recommended-packages-and-guides"
              className="font-display text-2xl font-semibold text-[#241529] mb-4"
            >
              Recommended Packages &amp; Destination Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 id="article-linked-packages" className="text-xs font-semibold text-[#6B5F73] mb-3">
                  Relevant Tour Packages
                </h3>
                <ul className="space-y-2.5">
                  {post.linkedPackages.map((item) => (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#580869] hover:text-[#2A0338] underline underline-offset-4"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 id="article-linked-destinations" className="text-xs font-semibold text-[#6B5F73] mb-3">
                  Sacred Shrine Guides
                </h3>
                <ul className="space-y-2.5">
                  {post.linkedDestinations.map((item) => (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#580869] hover:text-[#2A0338] underline underline-offset-4"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          {/* More Guides */}
          <section aria-labelledby="more-travel-guides" className="pt-6 border-t border-[#241529]/10">
            <h2
              id="more-travel-guides"
              className="font-display text-2xl font-semibold text-[#241529] mb-5"
            >
              More 2027 Travel Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {otherGuides.map((g) => (
                <article
                  key={g.slug}
                  className="bg-white rounded-2xl p-5 shadow-[0_6px_22px_rgba(42,3,56,0.05)] hover:-translate-y-0.5 transition-transform"
                >
                  <p className="text-xs text-[#9A7A16] font-semibold">{g.category}</p>
                  <h3
                    id={`more-guide-${g.slug}`}
                    className="mt-1.5 font-display text-base font-semibold text-[#241529] hover:text-[#580869]"
                  >
                    <Link to={g.path}>{g.title}</Link>
                  </h3>
                </article>
              ))}
            </div>
          </section>
        </div>
      </article>

      <CtaBand
        heading="Ready to Turn Research Into a Smooth Yatra?"
        whatsappMessage={`Namaste Spintripp! I just read "${post.title}" on spintripp.in and would like help planning our 2027 Yatra.`}
      />
    </>
  );
}
