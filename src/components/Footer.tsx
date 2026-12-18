import { Link } from 'react-router-dom';
import { Phone, Mail, Globe, MapPin, MessageCircle, Clock } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';

export function Footer() {
  return (
    <footer>
      {/* Full-width Light Lavender Brand Band so the official transparent purple SpinTripp logo renders crisply with zero box or recoloring */}
      <div className="bg-[#F1E7F5] border-t border-[#580869]/12 text-[#241529]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <Link
              to="/"
              aria-label="SpinTripp Home"
              title="SpinTripp Home"
              className="inline-block shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#580869] rounded-lg"
            >
              <BrandLogo size="md" />
              <span className="sr-only">SpinTripp Home</span>
            </Link>
            <div className="sm:border-l sm:border-[#580869]/15 sm:pl-6 max-w-md">
              <p className="text-sm text-[#241529]/85 leading-relaxed">
                {SITE_CONFIG.tagline}
              </p>
              <p className="text-xs text-[#6B5F73] mt-1">
                Founded by {SITE_CONFIG.founder.name} · 20+ years in travel
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#580869]">
            <a
              href={SITE_CONFIG.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#2A0338] transition-colors"
            >
              Instagram
            </a>
            <span aria-hidden="true" className="text-[#580869]/30">·</span>
            <a
              href={SITE_CONFIG.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#2A0338] transition-colors"
            >
              Facebook
            </a>
            <span aria-hidden="true" className="text-[#580869]/30">·</span>
            <a
              href={SITE_CONFIG.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#2A0338] transition-colors"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>

      {/* Main Deep Plum Footer Navigation & NAP Band */}
      <div className="bg-[#2A0338] text-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {/* Quick Links Column */}
            <nav aria-labelledby="footer-quick-links">
              <h3 id="footer-quick-links" className="font-display text-lg font-semibold text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li>
                  <Link to="/chardham-yatra-package" className="hover:text-[#C9A227] transition-colors">
                    Chardham Yatra Package
                  </Link>
                </li>
                <li>
                  <Link to="/packages" className="hover:text-[#C9A227] transition-colors">
                    All Tour Packages (16)
                  </Link>
                </li>
                <li>
                  <Link to="/destinations" className="hover:text-[#C9A227] transition-colors">
                    Sacred Destinations
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-[#C9A227] transition-colors">
                    Travel Guides &amp; Blog
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#C9A227] transition-colors">
                    About {SITE_CONFIG.legalName}
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#C9A227] transition-colors">
                    Contact &amp; Enquiry
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Popular Pilgrimages Column */}
            <nav aria-labelledby="footer-popular-yatras">
              <h3 id="footer-popular-yatras" className="font-display text-lg font-semibold text-white mb-4">
                Chardham &amp; Yatras
              </h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li>
                  <Link to="/kedarnath-tour-package" className="hover:text-[#C9A227] transition-colors">
                    Kedarnath Tour Package
                  </Link>
                </li>
                <li>
                  <Link to="/kedarnath-yatra-from-delhi" className="hover:text-[#C9A227] transition-colors">
                    Kedarnath Yatra from Delhi
                  </Link>
                </li>
                <li>
                  <Link to="/do-dham-yatra" className="hover:text-[#C9A227] transition-colors">
                    Do Dham Yatra Package
                  </Link>
                </li>
                <li>
                  <Link to="/badrinath-tour-package" className="hover:text-[#C9A227] transition-colors">
                    Badrinath Tour Package
                  </Link>
                </li>
                <li>
                  <Link to="/chardham-helicopter-package" className="hover:text-[#C9A227] transition-colors">
                    Chardham Yatra by Helicopter
                  </Link>
                </li>
                <li>
                  <Link to="/yamunotri-tour-package" className="hover:text-[#C9A227] transition-colors">
                    Yamunotri &amp; Gangotri Tours
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Pan-India Holidays Column */}
            <nav aria-labelledby="footer-india-holidays">
              <h3 id="footer-india-holidays" className="font-display text-lg font-semibold text-white mb-4">
                Pan-India Holidays
              </h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li>
                  <Link to="/romantic-goa-getaway" className="hover:text-[#C9A227] transition-colors">
                    Romantic Goa Getaway (3N/4D)
                  </Link>
                </li>
                <li>
                  <Link to="/kashmir-paradise-tour" className="hover:text-[#C9A227] transition-colors">
                    Kashmir Paradise (5N/6D)
                  </Link>
                </li>
                <li>
                  <Link to="/golden-triangle-tour" className="hover:text-[#C9A227] transition-colors">
                    Golden Triangle Tour (4N/5D)
                  </Link>
                </li>
                <li>
                  <Link to="/kerala-family-fun" className="hover:text-[#C9A227] transition-colors">
                    Kerala Family Fun (6N/7D)
                  </Link>
                </li>
                <li>
                  <Link to="/manali-trekking-adventure" className="hover:text-[#C9A227] transition-colors">
                    Manali Trekking Adventure (4N/5D)
                  </Link>
                </li>
                <li>
                  <Link to="/rishikesh-river-rafting" className="hover:text-[#C9A227] transition-colors">
                    Rishikesh, Jaipur &amp; Agra Trips
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Contact Column — Exact Consistent NAP */}
            <section aria-labelledby="footer-office-contact">
              <h3 id="footer-office-contact" className="font-display text-lg font-semibold text-white mb-4">
                {SITE_CONFIG.legalName} Office
              </h3>
              <ul className="space-y-3 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C9A227] mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="text-white/80 leading-relaxed">{SITE_CONFIG.address}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#C9A227] mt-0.5 shrink-0" aria-hidden="true" />
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="hover:text-[#C9A227] transition-colors tabular-nums font-medium"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#C9A227] mt-0.5 shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="hover:text-[#C9A227] transition-colors font-medium"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MessageCircle className="w-4 h-4 text-[#C9A227] mt-0.5 shrink-0" aria-hidden="true" />
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C9A227] transition-colors"
                  >
                    WhatsApp: {SITE_CONFIG.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#C9A227] mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="text-white/80">{SITE_CONFIG.hours}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Globe className="w-4 h-4 text-[#C9A227] mt-0.5 shrink-0" aria-hidden="true" />
                  <a
                    href={SITE_CONFIG.siteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C9A227] transition-colors"
                  >
                    {SITE_CONFIG.websiteDisplay}
                  </a>
                </li>
              </ul>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
            <p>
              © {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights reserved. · Last
              updated:{' '}
              <time dateTime={SITE_CONFIG.siteUpdatedIso}>{SITE_CONFIG.siteUpdatedDisplay}</time>
            </p>
            <div className="flex items-center gap-4">
              <Link to="/contact" className="hover:text-white transition-colors">
                Enquire Now
              </Link>
              <span aria-hidden="true">·</span>
              <Link to="/blog/chardham-yatra-complete-guide-2027" className="hover:text-white transition-colors">
                2027 Yatra Advisory
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
