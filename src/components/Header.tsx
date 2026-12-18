import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, MessageCircle, Phone, Mail } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';

import { PACKAGES } from '../data/packages';

const CHARDHAM_DROPDOWN_LINKS = [
  { label: 'Chardham Yatra Package', path: '/chardham-yatra-package' },
  { label: 'Kedarnath Tour Package', path: '/kedarnath-tour-package' },
  { label: 'Kedarnath Yatra from Delhi', path: '/kedarnath-yatra-from-delhi' },
  { label: 'Badrinath Tour Package', path: '/badrinath-tour-package' },
  { label: 'Do Dham Yatra Package', path: '/do-dham-yatra' },
  { label: 'Yamunotri & Gangotri Tours', path: '/yamunotri-tour-package' },
  { label: 'Chardham Yatra by Helicopter', path: '/chardham-helicopter-package' },
];

const INDIA_DROPDOWN_LINKS = [
  { label: 'Romantic Goa Getaway (3N/4D)', path: '/romantic-goa-getaway' },
  { label: 'Kashmir Paradise (5N/6D)', path: '/kashmir-paradise-tour' },
  { label: 'Golden Triangle Tour (4N/5D)', path: '/golden-triangle-tour' },
  { label: 'Kerala Family Fun (6N/7D)', path: '/kerala-family-fun' },
  { label: 'Manali Trekking Adventure (4N/5D)', path: '/manali-trekking-adventure' },
  { label: 'Rishikesh River Rafting (2N/3D)', path: '/rishikesh-river-rafting' },
  { label: 'Jaipur Weekend Trip (1N/2D)', path: '/jaipur-weekend-trip' },
  { label: 'Agra Day Trip (1 Day)', path: '/agra-day-trip' },
];

const DESTINATION_LINKS = [
  { label: 'All Four Dhams', path: '/destinations' },
  { label: 'Kedarnath Dham', path: '/destinations/kedarnath' },
  { label: 'Badrinath Dham', path: '/destinations/badrinath' },
  { label: 'Gangotri Dham', path: '/destinations/gangotri' },
  { label: 'Yamunotri Dham', path: '/destinations/yamunotri' },
];

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'packages' | 'destinations' | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<'packages' | 'destinations' | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const isPackagesActive =
    pathname === '/packages' ||
    PACKAGES.some((p) => p.path !== '/chardham-yatra-package' && p.path === pathname);
  const isDestinationsActive = pathname.startsWith('/destinations');
  const isBlogActive = pathname.startsWith('/blog');

  const navLinkClass = (active: boolean) =>
    `relative py-1 text-sm whitespace-nowrap shrink-0 transition-colors ${
      active
        ? 'font-semibold text-[#580869] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#580869]'
        : 'font-medium text-[#241529] hover:text-[#580869]'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 bg-[#FAF6FB]/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_4px_20px_rgba(42,3,56,0.08)]' : 'border-b border-[#580869]/10'
      }`}
    >
      <div
        ref={navRef}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 xl:gap-6 transition-all duration-200 ${
          scrolled ? 'h-16' : 'h-20'
        }`}
      >
        {/* Zone 1: Official SpinTripp Logo */}
        <Link
          to="/"
          aria-label="SpinTripp Home"
          title="SpinTripp Home"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#580869] rounded-lg shrink-0"
        >
          <BrandLogo size={scrolled ? 'sm' : 'md'} />
          <span className="sr-only">SpinTripp Home</span>
        </Link>

        {/* Zone 2: Primary Navigation (Exact Sitemap Spec) */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
          <Link to="/chardham-yatra-package" className={navLinkClass(pathname === '/chardham-yatra-package')}>
            Chardham Yatra
          </Link>

          {/* Packages Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('packages')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'packages' ? null : 'packages')}
              aria-expanded={openDropdown === 'packages'}
              className={`${navLinkClass(isPackagesActive)} inline-flex items-center gap-1`}
            >
              <span>Packages</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'packages' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {openDropdown === 'packages' && (
              <div className="absolute left-0 top-full pt-2 w-[540px] z-50">
                <div className="bg-white rounded-2xl shadow-[0_14px_40px_rgba(42,3,56,0.14)] p-3 border border-[#580869]/10">
                  <Link
                    to="/packages"
                    className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold border-b border-[#580869]/10 mb-2 transition-colors ${
                      pathname === '/packages'
                        ? 'bg-[#F1E7F5] text-[#580869]'
                        : 'text-[#580869] hover:bg-[#FAF6FB]'
                    }`}
                  >
                    View All 16 Tour Packages →
                  </Link>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#9A7A16]">
                        Chardham &amp; Pilgrimage
                      </p>
                      {CHARDHAM_DROPDOWN_LINKS.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          className={`block px-3 py-2 rounded-lg text-xs sm:text-sm transition-colors ${
                            pathname === item.path
                              ? 'bg-[#F1E7F5] text-[#580869] font-semibold'
                              : 'text-[#241529] hover:bg-[#FAF6FB] hover:text-[#580869]'
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                    <div className="border-l border-[#580869]/10 pl-3">
                      <p className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#9A7A16]">
                        Pan-India Holidays
                      </p>
                      {INDIA_DROPDOWN_LINKS.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          className={`block px-3 py-2 rounded-lg text-xs sm:text-sm transition-colors ${
                            pathname === item.path
                              ? 'bg-[#F1E7F5] text-[#580869] font-semibold'
                              : 'text-[#241529] hover:bg-[#FAF6FB] hover:text-[#580869]'
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Destinations Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('destinations')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === 'destinations' ? null : 'destinations')
              }
              aria-expanded={openDropdown === 'destinations'}
              className={`${navLinkClass(isDestinationsActive)} inline-flex items-center gap-1`}
            >
              <span>Destinations</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'destinations' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {openDropdown === 'destinations' && (
              <div className="absolute left-0 top-full pt-2 w-56 z-50">
                <div className="bg-white rounded-2xl shadow-[0_14px_40px_rgba(42,3,56,0.14)] py-2 border border-[#580869]/10">
                  {DESTINATION_LINKS.map((item, idx) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`block px-4 py-2.5 text-sm transition-colors ${
                        idx === 0 ? 'font-semibold text-[#580869] border-b border-[#580869]/10 mb-1' : ''
                      } ${
                        pathname === item.path
                          ? 'bg-[#F1E7F5] text-[#580869] font-semibold'
                          : 'text-[#241529] hover:bg-[#FAF6FB] hover:text-[#580869]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link to="/blog" className={navLinkClass(isBlogActive)}>
            Travel Guides
          </Link>
          <Link to="/about" className={navLinkClass(pathname === '/about')}>
            About
          </Link>
          <Link to="/contact" className={navLinkClass(pathname === '/contact')}>
            Contact
          </Link>
        </nav>

        {/* Zone 3: Email, Click-to-Call Phone + Gold WhatsApp CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 xl:gap-3.5 shrink-0">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="hidden xl:inline-flex items-center gap-1.5 text-xs font-medium text-[#6B5F73] hover:text-[#580869] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#580869] rounded-lg px-1.5 py-1"
            aria-label={`Email Spintripp at ${SITE_CONFIG.email}`}
          >
            <Mail className="w-3.5 h-3.5 shrink-0 text-[#580869]" aria-hidden="true" />
            <span>{SITE_CONFIG.email}</span>
          </a>

          <a
            href={SITE_CONFIG.phoneHref}
            className="hidden md:inline-flex items-center gap-1.5 text-sm font-semibold text-[#580869] hover:text-[#2A0338] transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#580869] rounded-lg px-1.5 py-1"
            aria-label={`Call Spintripp at ${SITE_CONFIG.phoneDisplay}`}
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 xl:px-5 py-2.5 rounded-xl bg-[#C9A227] hover:bg-[#B58F1B] text-[#2A0338] text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#580869]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp Us</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#580869] hover:bg-[#F1E7F5] transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#580869]/10 shadow-xl max-h-[82vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            <Link
              to="/chardham-yatra-package"
              className={`block px-3 py-3 rounded-xl text-base font-medium ${
                pathname === '/chardham-yatra-package'
                  ? 'bg-[#F1E7F5] text-[#580869] font-semibold'
                  : 'text-[#241529]'
              }`}
            >
              Chardham Yatra
            </Link>

            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion(mobileAccordion === 'packages' ? null : 'packages')
                }
                className="w-full flex items-center justify-between px-3 py-3 rounded-xl text-base font-medium text-[#241529]"
              >
                <span>Packages</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#580869] transition-transform ${
                    mobileAccordion === 'packages' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'packages' && (
                <div className="pl-4 pb-2 space-y-1">
                  <Link
                    to="/packages"
                    className={`block px-3 py-2.5 rounded-lg text-sm font-semibold ${
                      pathname === '/packages'
                        ? 'bg-[#F1E7F5] text-[#580869]'
                        : 'text-[#580869]'
                    }`}
                  >
                    All 16 Tour Packages
                  </Link>
                  <p className="px-3 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#9A7A16]">
                    Chardham &amp; Pilgrimage
                  </p>
                  {CHARDHAM_DROPDOWN_LINKS.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`block px-3 py-2 rounded-lg text-sm ${
                        pathname === item.path
                          ? 'bg-[#F1E7F5] text-[#580869] font-semibold'
                          : 'text-[#6B5F73]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <p className="px-3 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#9A7A16]">
                    Pan-India Holidays
                  </p>
                  {INDIA_DROPDOWN_LINKS.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`block px-3 py-2 rounded-lg text-sm ${
                        pathname === item.path
                          ? 'bg-[#F1E7F5] text-[#580869] font-semibold'
                          : 'text-[#6B5F73]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion(mobileAccordion === 'destinations' ? null : 'destinations')
                }
                className="w-full flex items-center justify-between px-3 py-3 rounded-xl text-base font-medium text-[#241529]"
              >
                <span>Destinations</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#580869] transition-transform ${
                    mobileAccordion === 'destinations' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'destinations' && (
                <div className="pl-4 pb-2 space-y-1">
                  {DESTINATION_LINKS.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`block px-3 py-2.5 rounded-lg text-sm ${
                        pathname === item.path
                          ? 'bg-[#F1E7F5] text-[#580869] font-semibold'
                          : 'text-[#6B5F73]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/blog"
              className={`block px-3 py-3 rounded-xl text-base font-medium ${
                isBlogActive ? 'bg-[#F1E7F5] text-[#580869] font-semibold' : 'text-[#241529]'
              }`}
            >
              Travel Guides
            </Link>
            <Link
              to="/about"
              className={`block px-3 py-3 rounded-xl text-base font-medium ${
                pathname === '/about' ? 'bg-[#F1E7F5] text-[#580869] font-semibold' : 'text-[#241529]'
              }`}
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className={`block px-3 py-3 rounded-xl text-base font-medium ${
                pathname === '/contact'
                  ? 'bg-[#F1E7F5] text-[#580869] font-semibold'
                  : 'text-[#241529]'
              }`}
            >
              Contact
            </Link>

            <div className="pt-3 border-t border-[#580869]/10 space-y-2.5">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#580869]/15 text-[#580869] text-sm font-medium"
              >
                <Mail className="w-4 h-4" />
                <span>Email {SITE_CONFIG.email}</span>
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F1E7F5] text-[#580869] text-sm font-semibold tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>Call {SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#C9A227] text-[#2A0338] text-sm font-semibold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Our Yatra Desk</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
