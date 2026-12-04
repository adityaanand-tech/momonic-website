import { useState, useEffect } from 'react';
import { MessageCircle, ArrowUpRight, Check, X, Phone, Sparkles } from 'lucide-react';
import {
  MOMO_VARIETIES,
  MomoItem,
  VarietyCategory,
  BRAND_INFO,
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
  const [selectedItem, setSelectedItem] = useState<MomoItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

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
              Hover over any momo item to pop up its signature features, or click to view and order.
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
            <div key={item.id} className="relative group">
              {/* Base Card */}
              <article
                onClick={() => setSelectedItem(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedItem(item);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${item.name}`}
                className="bg-white rounded-3xl overflow-hidden border border-[#14110F]/8 shadow-[0_2px_16px_rgba(20,17,15,0.04)] focus:outline-none focus:ring-2 focus:ring-[#D9381E] transition-all duration-300 flex flex-col h-full cursor-pointer"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#14110F]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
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
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#D9381E]">
                      Order
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>

              {/* Floating Hover Pop-Up Card */}
              <div
                onClick={() => setSelectedItem(item)}
                className="hidden md:flex flex-col justify-between absolute -inset-3 z-30 rounded-3xl bg-[#FFFDF9] border border-[#14110F]/15 shadow-[0_28px_60px_rgba(20,17,15,0.28)] overflow-hidden opacity-0 translate-y-2 scale-[0.96] pointer-events-none will-change-transform group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:translate-y-0 group-focus-within:scale-100 group-focus-within:pointer-events-auto transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
              >
                <div className="relative h-40 overflow-hidden bg-[#14110F]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14110F]/85 via-[#14110F]/20 to-transparent" />
                  <div className="absolute bottom-3 left-5 right-5 flex items-end justify-between gap-2">
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F59E0B] text-[#14110F] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                        <Sparkles className="w-3 h-3" />
                        {item.tag}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold text-white">
                        {item.name}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3 bg-[#FFFDF9]">
                  <div className="space-y-2.5">
                    <p className="text-xs text-[#14110F]/75 leading-relaxed">
                      {item.description}
                    </p>
                    <ul className="grid grid-cols-2 gap-x-2 gap-y-1.5 pt-1">
                      {item.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-1.5 text-xs font-semibold text-[#14110F]"
                        >
                          <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#2E6F40]/15 text-[#2E6F40] shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span className="truncate">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-[#14110F]/10 flex items-center gap-2">
                    <a
                      href={buildWhatsAppOrderUrl(item.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#D9381E] hover:bg-[#B82C16] text-white px-4 py-2 text-xs font-semibold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Order on WhatsApp
                    </a>
                    <a
                      href={BRAND_INFO.phoneHref}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center justify-center gap-1 rounded-full bg-[#F5EFE6] hover:bg-[#EBE2D5] text-[#14110F] px-3.5 py-2 text-xs font-semibold transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#D9381E]" />
                      Call
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Click Detail Modal (for mobile tap or clicking card) */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="momo-modal-title"
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-[modalFadeIn_0.25s_ease-out]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full bg-[#FFFDF9] rounded-3xl overflow-hidden shadow-2xl border border-[#14110F]/10 animate-[modalPopIn_0.3s_cubic-bezier(0.22,1,0.36,1)]"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close momo details"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-[#D9381E] text-white backdrop-blur-sm transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto bg-[#14110F]">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EFE6] px-3 py-1 text-xs font-bold text-[#D9381E]">
                    <Sparkles className="w-3.5 h-3.5" />
                    {selectedItem.tag}
                  </span>

                  <h3
                    id="momo-modal-title"
                    className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#14110F]"
                  >
                    {selectedItem.name}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-base text-[#14110F]/75 leading-relaxed">
                    {selectedItem.description}
                  </p>

                  <div className="mt-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#14110F]/55 mb-2.5">
                      Signature Features
                    </p>
                    <ul className="grid grid-cols-1 gap-2">
                      {selectedItem.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2.5 text-sm font-semibold text-[#14110F]"
                        >
                          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#2E6F40]/15 text-[#2E6F40] shrink-0">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#14110F]/10 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppOrderUrl(selectedItem.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#D9381E] hover:bg-[#B82C16] text-white px-5 py-3 text-sm font-semibold shadow-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Order on WhatsApp
                  </a>
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F5EFE6] hover:bg-[#EBE2D5] text-[#14110F] px-4 py-3 text-sm font-semibold transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#D9381E]" />
                    Call
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
