import { CheckCircle2 } from 'lucide-react';
import { BRAND_INFO, BRAND_PILLARS } from '../data/momonicData';

export function StorySection() {
  return (
    <section id="story" className="py-16 sm:py-24 bg-[#FFFDF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visuals */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/5] bg-[#14110F]">
                <img
                  src="/images/about.jpeg"
                  alt="Momonic kitchen craftsmanship in Jamshedpur"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-6 -right-6 w-44 rounded-2xl overflow-hidden shadow-2xl border-4 border-[#FFFDF9] aspect-square bg-[#14110F]">
                <img
                  src="/images/jhol-momo.jpg"
                  alt="Signature Jhol Momos"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9381E]">
              About Momonic
            </span>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#14110F] leading-tight tracking-tight">
              Founded in {BRAND_INFO.founded} in Jamshedpur — Built Around Flavour &amp; Warmth
            </h2>

            <p className="text-[#14110F]/75 text-base sm:text-lg leading-relaxed">
              Momonic began with a clear vision: to bring together great taste, inventive momo
              styles, and warm hospitality across Jamshedpur. Whether you stop by our Kadma
              outlet near Ganesh Puja Maidan or order in around Bistupur, every plate is made
              to deliver consistent quality and memorable flavour.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {BRAND_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-[#F5EFE6]/60 p-5 border border-[#14110F]/8"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#D9381E] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-base font-bold text-[#14110F]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#14110F]/70 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
