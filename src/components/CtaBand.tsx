import { Link } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';
import { slugify } from '../utils/slugify';

interface CtaBandProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  whatsappMessage?: string;
}

export function CtaBand({
  eyebrow = '2027 Chardham & Himalayan Departures',
  heading = 'Ready to Plan Your Sacred Journey?',
  description = 'Speak directly with our Janakpuri, New Delhi travel desk (Mon–Sun, 9:30 AM – 8:00 PM) for customised family itineraries, air ticketing, verified hotels, and official Yatra registration assistance.',
  whatsappMessage,
}: CtaBandProps) {
  const headingId = `cta-${slugify(heading)}`;
  return (
    <section aria-labelledby={headingId} className="bg-[#2A0338] text-white py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-semibold tracking-wider text-[#E8CB6E] mb-3">{eyebrow}</p>
        <h2
          id={headingId}
          className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-white max-w-3xl mx-auto leading-tight"
        >
          {heading}
        </h2>
        <p className="mt-4 text-white/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={getWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#C9A227] hover:bg-[#B58F1B] text-[#2A0338] text-sm sm:text-base font-semibold shadow-md transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap"
          >
            <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Enquire on WhatsApp</span>
          </a>
          <a
            href={SITE_CONFIG.phoneHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 text-sm sm:text-base font-medium transition-colors whitespace-nowrap tabular-nums"
          >
            <Phone className="w-4 h-4 text-[#E8CB6E] shrink-0" aria-hidden="true" />
            <span>Call {SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>

        <p className="mt-6 text-xs text-white/60">
          Prefer an email quote?{' '}
          <Link to="/contact" className="text-[#E8CB6E] underline underline-offset-4 hover:text-white">
            Send a trip enquiry form
          </Link>
        </p>
      </div>
    </section>
  );
}
