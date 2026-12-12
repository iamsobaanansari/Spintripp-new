import { Link } from 'react-router-dom';
import { BreadcrumbSchemaItem } from './SeoHead';

interface BreadcrumbsProps {
  items: BreadcrumbSchemaItem[];
  tone?: 'light' | 'dark';
}

export function Breadcrumbs({ items, tone = 'light' }: BreadcrumbsProps) {
  const isDark = tone === 'dark';

  return (
    <nav aria-label="Breadcrumb" className="text-xs sm:text-sm">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className={isDark ? 'text-white/45' : 'text-[#6B5F73]/60'}
                >
                  /
                </span>
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={
                    isDark ? 'text-[#E8CB6E] font-medium' : 'text-[#580869] font-medium'
                  }
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className={`transition-colors hover:underline ${
                    isDark
                      ? 'text-white/80 hover:text-white'
                      : 'text-[#6B5F73] hover:text-[#580869]'
                  }`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
