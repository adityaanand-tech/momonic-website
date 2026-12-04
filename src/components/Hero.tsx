import { useRef, useState } from 'react';
import { ArrowRight, MapPin, Play, Pause, Sparkles } from 'lucide-react';
import { BRAND_INFO } from '../data/momonicData';

export function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FFFDF9] pt-8 pb-16 sm:pt-12 sm:pb-24"
    >
      {/* Ambient warm accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 w-[520px] h-[520px] rounded-full bg-[#F59E0B]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[380px] h-[380px] rounded-full bg-[#D9381E]/6 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F5EFE6] border border-[#14110F]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#14110F]/80">
              <Sparkles className="w-3.5 h-3.5 text-[#D9381E]" />
              <span>Est. {BRAND_INFO.founded} · {BRAND_INFO.city}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold text-[#14110F] leading-[1.06] tracking-tight">
              Steamed Fresh.{' '}
              <span className="text-[#D9381E]">Crisped Bold.</span>{' '}
              More Than Just Momo.
            </h1>

            <p className="text-base sm:text-lg text-[#14110F]/72 leading-relaxed max-w-xl">
              From soft, juicy classics and rich house Jhol to extra-crunchy Kurkure, smoky
              Tandoori, and wholesome Ragi Aata &amp; Palak twists — every plate at Momonic is
              crafted to satisfy your evening cravings in Jamshedpur.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#varieties"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#D9381E] hover:bg-[#B82C16] text-white px-7 py-3.5 text-sm sm:text-base font-semibold shadow-lg shadow-[#D9381E]/20 transition-all hover:-translate-y-0.5"
              >
                Explore Momo Varieties
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={BRAND_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F5EFE6] hover:bg-[#EBE2D5] text-[#14110F] px-6 py-3.5 text-sm sm:text-base font-semibold transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#D9381E]" />
                Visit Kadma Outlet
              </a>
            </div>

            {/* Verified Brand Metrics */}
            <div className="pt-5 grid grid-cols-3 gap-4 border-t border-[#14110F]/10 max-w-lg">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#14110F]">10+</p>
                <p className="text-xs text-[#14110F]/65 font-medium mt-0.5">Momo Varieties</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#14110F]">Kadma</p>
                <p className="text-xs text-[#14110F]/65 font-medium mt-0.5">&amp; Bistupur Area</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#14110F]">6 PM+</p>
                <p className="text-xs text-[#14110F]/65 font-medium mt-0.5">Evening Kitchen</p>
              </div>
            </div>
          </div>

          {/* Right Video + Food Photography Showcase */}
          <div className="lg:col-span-6">
            <div className="relative grid grid-cols-12 gap-3.5 sm:gap-4 items-stretch">
              {/* Main Live Kitchen Video Card */}
              <div className="col-span-8 relative rounded-3xl overflow-hidden shadow-2xl shadow-[#14110F]/15 aspect-[4/5] bg-[#14110F] group">
                <video
                  ref={videoRef}
                  src="/videos/kitchen-fire.mp4"
                  poster="/images/sli.webp"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14110F]/85 via-[#14110F]/15 to-transparent pointer-events-none" />

                {/* Video Play/Pause Toggle */}
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause kitchen video' : 'Play kitchen video'}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-black/50 hover:bg-[#D9381E] text-white backdrop-blur-md transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B] text-[#14110F] px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                    Live Kitchen Heat
                  </span>
                  <p className="mt-2 text-white font-display text-lg sm:text-xl font-bold leading-snug">
                    Hand-Pleated &amp; Served Piping Hot
                  </p>
                </div>
              </div>

              {/* Right Column Stacked Food & Store Cards */}
              <div className="col-span-4 flex flex-col gap-3.5 sm:gap-4">
                <div className="flex-1 rounded-2xl overflow-hidden shadow-lg bg-[#14110F] relative group">
                  <img
                    src="/images/sli.webp"
                    alt="Momonic signature platter"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3">
                    <p className="text-xs font-semibold text-white">Signature Platter</p>
                  </div>
                </div>
                <div className="flex-1 rounded-2xl overflow-hidden shadow-lg bg-[#14110F] relative group">
                  <img
                    src="/images/gmaps-momonic-1.jpg"
                    alt="Momonic store and food in Kadma"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3">
                    <p className="text-xs font-semibold text-white">Kadma Outlet</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
