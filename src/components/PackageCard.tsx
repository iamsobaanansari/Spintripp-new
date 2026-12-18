import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TourPackage } from '../data/packages';
import { SafeImage } from './SafeImage';

interface PackageCardProps {
  pkg: TourPackage;
}

export function PackageCard({ pkg }: PackageCardProps) {
  return (
    <article className="group bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(42,3,56,0.06)] hover:shadow-[0_18px_42px_rgba(42,3,56,0.12)] transition-all duration-200 hover:-translate-y-1 flex flex-col h-full">
      <Link to={pkg.path} className="block relative aspect-[4/3] overflow-hidden bg-[#2A0338]">
        <SafeImage
          src={pkg.heroImage}
          alt={pkg.heroAlt}
          fallbackTitle={pkg.title}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2A0338]/60 via-transparent to-transparent" />
        <p className="absolute bottom-3 left-4 right-4 text-xs font-medium text-white/95 tabular-nums">
          {pkg.duration} · {pkg.pickup}
        </p>
      </Link>

      <div className="p-6 flex flex-col flex-1">
        <p className="text-xs font-semibold text-[#9A7A16] mb-1.5">
          {pkg.isFlagship ? 'Flagship Circuit' : pkg.travelMode}
        </p>
        <h3
          id={`package-${pkg.slug}`}
          className="font-display text-xl font-semibold text-[#241529] leading-snug group-hover:text-[#580869] transition-colors"
        >
          <Link to={pkg.path}>{pkg.title}</Link>
        </h3>
        <p className="mt-2.5 text-sm text-[#6B5F73] leading-relaxed flex-1">
          {pkg.shortHighlight}
        </p>

        <div className="mt-6 pt-5 border-t border-[#241529]/10 flex items-center justify-between gap-4">
          <div>
            <span className="block text-xs text-[#6B5F73]">Starting from</span>
            <span className="text-lg font-bold text-[#241529] tabular-nums">
              {pkg.startingPrice}
            </span>
          </div>
          <Link
            to={pkg.path}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C9A227] hover:bg-[#B58F1B] text-[#2A0338] text-xs sm:text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            <span>View Itinerary</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
