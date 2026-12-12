import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem } from '../data/packages';
import { slugify } from '../utils/slugify';

interface FaqAccordionProps {
  items: FaqItem[];
  heading?: string;
  subheading?: string;
  headingId?: string;
}

export function FaqAccordion({
  items,
  heading = 'Frequently Asked Questions',
  subheading = 'Clear, plain answers to help your family plan with ease.',
  headingId = 'frequently-asked-questions',
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section aria-labelledby={headingId} className="py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10">
          <p className="text-xs font-semibold tracking-wider text-[#9A7A16] mb-2">
            Pilgrim Clarity
          </p>
          <h2 id={headingId} className="font-display text-3xl md:text-4xl font-semibold text-[#241529]">
            {heading}
          </h2>
          {subheading && (
            <p className="mt-3 text-[#6B5F73] text-base max-w-2xl">{subheading}</p>
          )}
        </header>

        <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(42,3,56,0.06)] divide-y divide-[#241529]/10">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const qId = `faq-${slugify(item.question)}`;
            return (
              <article key={item.question} className="px-6 sm:px-8 py-5">
                <h3 id={qId} className="font-sans text-base sm:text-lg font-semibold text-[#241529] leading-snug">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#580869] rounded-md cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#580869] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  className={`grid transition-all duration-200 ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="faq-answer text-[#6B5F73] text-sm sm:text-base leading-relaxed pb-1">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
