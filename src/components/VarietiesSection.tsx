import { useState } from 'react';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import {
  MOMO_VARIETIES,
  VarietyCategory,
  buildWhatsAppOrderUrl,
} from '../data/momonicData';

const FILTERS: { id: VarietyCategory; label: string }[] = [
  { id: 'all', label: 'All Varieties' },
  { id: 'styles', label: 'Signature Styles' },
  { id: 'wholesome', label: 'Wholesome Twists' },
  { id: 'fillings', label: 'Popular Fillings' },
];

export function VarietiesSection() {
  const [activeFilter, setActiveFilter] = useState<VarietyCategory>('all');

  const visibleItems =
    activeFilter === 'all'
      ? MOMO_VARIETIES
      : MOMO_VARIETIES.filter((item) => item.category === activeFilter);

  return (
    <section id="varieties" className="py-16 sm:py-24 bg-[#F5EFE6]/70 border-y border-[#14110F]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9381E]">
              Our Momo Varieties
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#14110F] tracking-tight">
              Momos Made Your Way
            </h2>
            <p className="mt-3 text-[#14110F]/70 text-base sm:text-lg">
              From classic steamed favourites and saucy Jhol to extra-crunchy Kurkure and
              wholesome millet-based wrappers, pick the style that matches your craving.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter momo varieties"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#14110F] text-white shadow-sm'
                      : 'bg-white text-[#14110F]/75 hover:bg-[#14110F]/5 border border-[#14110F]/10'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="group bg-white rounded-3xl overflow-hidden border border-[#14110F]/8 shadow-[0_2px_16px_rgba(20,17,15,0.04)] hover:shadow-[0_16px_40px_rgba(20,17,15,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#14110F]">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3.5 left-3.5 rounded-full px-3 py-1 text-xs font-bold bg-[#FFFDF9]/95 text-[#14110F] backdrop-blur-sm shadow-sm">
                  {item.tag}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#14110F]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#14110F]/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#14110F]/8 flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#2E6F40]">
                    Freshly Prepared
                  </span>
                  <a
                    href={buildWhatsAppOrderUrl(item.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9381E] hover:text-[#14110F] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Order
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
