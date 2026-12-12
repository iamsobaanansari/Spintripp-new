import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/siteConfig';
import { getPackageByPath } from '../data/packages';
import { getDestinationBySlug } from '../data/destinations';

export function WhatsAppFloat() {
  const { pathname } = useLocation();

  let contextMessage: string | undefined;
  const activePkg = getPackageByPath(pathname);
  if (activePkg) {
    contextMessage = `Namaste SpinTripp! I am viewing the ${activePkg.title} (${activePkg.duration}) and would like to enquire about 2027 availability and pricing.`;
  } else if (pathname.startsWith('/destinations/')) {
    const slug = pathname.replace('/destinations/', '');
    const dest = getDestinationBySlug(slug);
    if (dest) {
      contextMessage = `Namaste SpinTripp! I am reading your ${dest.name} Dham guide and would like to enquire about 2027 tour packages.`;
    }
  }

  return (
    <a
      href={getWhatsAppUrl(contextMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SpinTripp on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#C9A227] hover:bg-[#B58F1B] text-[#2A0338] font-semibold text-sm shadow-[0_10px_30px_rgba(42,3,56,0.28)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#580869]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp Us</span>
    </a>
  );
}
