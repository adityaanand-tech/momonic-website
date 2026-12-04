import { MapPin, Phone, Clock, Mail, MessageCircle, ExternalLink } from 'lucide-react';
import { BRAND_INFO } from '../data/momonicData';

export function VisitOrderSection() {
  return (
    <section id="visit" className="py-16 sm:py-24 bg-[#FFFDF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#F5EFE6]/70 border border-[#14110F]/10 shadow-xl shadow-[#14110F]/5 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Info & Conversion Actions */}
            <div className="lg:col-span-7 p-8 sm:p-12 space-y-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9381E]">
                  Visit or Order
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#14110F] tracking-tight">
                  Craving Momonic Tonight?
                </h2>
                <p className="mt-3 text-[#14110F]/70 text-base sm:text-lg">
                  Drop by our Kadma outlet for fresh-off-the-steamer plates, message us on
                  WhatsApp, or find us on Swiggy and Zomato across Jamshedpur.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white text-[#D9381E] shadow-xs shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#14110F] text-sm">Kadma Outlet</h3>
                    <p className="mt-1 text-sm text-[#14110F]/70 leading-relaxed">
                      {BRAND_INFO.address}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#D9381E]">
                      {BRAND_INFO.secondaryArea}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white text-[#D9381E] shadow-xs shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#14110F] text-sm">Opening Hours</h3>
                    <p className="mt-1 text-sm text-[#14110F]/70">
                      {BRAND_INFO.hoursNote}
                    </p>
                    <p className="mt-1 text-xs text-[#14110F]/55">
                      Call ahead for bulk or party orders
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white text-[#D9381E] shadow-xs shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#14110F] text-sm">Call Us</h3>
                    <a
                      href={BRAND_INFO.phoneHref}
                      className="mt-1 inline-block text-sm font-semibold text-[#14110F] hover:text-[#D9381E] transition-colors"
                    >
                      {BRAND_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white text-[#D9381E] shadow-xs shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#14110F] text-sm">Email</h3>
                    <a
                      href={`mailto:${BRAND_INFO.email}`}
                      className="mt-1 inline-block text-sm font-semibold text-[#14110F] hover:text-[#D9381E] transition-colors"
                    >
                      {BRAND_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={BRAND_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#D9381E] hover:bg-[#B82C16] text-white px-7 py-3.5 text-sm font-semibold shadow-md shadow-[#D9381E]/20 transition-all hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order on WhatsApp
                </a>

                <a
                  href={BRAND_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#14110F] hover:text-white text-[#14110F] border border-[#14110F]/15 px-6 py-3.5 text-sm font-semibold transition-colors"
                >
                  Open in Google Maps
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Delivery Platforms */}
              <div className="pt-4 border-t border-[#14110F]/10 flex flex-wrap items-center gap-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#14110F]/55">
                  Also Available On
                </span>
                <div className="flex items-center gap-4">
                  <img
                    src="/images/swiggy_logo.png"
                    alt="Available on Swiggy"
                    className="h-7 w-auto object-contain"
                  />
                  <img
                    src="/images/Zomato_logo.png"
                    alt="Available on Zomato"
                    className="h-6 w-auto object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Right Interactive Map View */}
            <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-full bg-[#14110F]">
              <iframe
                title="Momonic Kadma Outlet Location on Google Maps"
                src="https://maps.google.com/maps?q=Momonic,22.8033018,86.1707196&z=17&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="w-full h-full min-h-[380px] border-0"
              />
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 rounded-2xl bg-[#14110F]/90 backdrop-blur-md p-4 text-white border border-white/10 shadow-lg flex items-center justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-[#F59E0B] text-[#14110F] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider mb-1">
                    Kadma · Jamshedpur
                  </span>
                  <p className="font-display text-sm sm:text-base font-bold leading-snug">
                    Ganesh Puja Maidan, BH Area
                  </p>
                </div>
                <a
                  href={BRAND_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#D9381E] hover:bg-[#B82C16] text-white px-3.5 py-2 text-xs font-semibold transition-colors"
                >
                  Directions
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
