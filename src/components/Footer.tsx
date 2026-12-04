import { Facebook, Instagram, Phone, MapPin, Mail } from 'lucide-react';
import { BRAND_INFO } from '../data/momonicData';

export function Footer() {
  return (
    <footer className="bg-[#14110F] text-[#F5EFE6] pt-14 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="Momonic"
                className="h-12 w-auto object-contain bg-white rounded-xl p-1"
              />
              <div>
                <p className="font-display text-xl font-bold text-white">{BRAND_INFO.name}</p>
                <p className="text-xs text-[#F59E0B] font-semibold">{BRAND_INFO.tagline}</p>
              </div>
            </div>
            <p className="text-sm text-white/65 leading-relaxed">
              Founded in {BRAND_INFO.founded} in Jamshedpur, Momonic brings bold momo varieties,
              consistent quality, and warm hospitality to every evening plate.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={BRAND_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Momonic on Facebook"
                className="p-2.5 rounded-full bg-white/10 hover:bg-[#D9381E] text-white transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Momonic on Instagram"
                className="p-2.5 rounded-full bg-white/10 hover:bg-[#D9381E] text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-base font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-white/65">
              <li>
                <a href="#top" className="hover:text-[#F59E0B] transition-colors">Home</a>
              </li>
              <li>
                <a href="#varieties" className="hover:text-[#F59E0B] transition-colors">Momo Varieties</a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#F59E0B] transition-colors">Our Story</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#F59E0B] transition-colors">Gallery</a>
              </li>
              <li>
                <a href="#visit" className="hover:text-[#F59E0B] transition-colors">Visit &amp; Order</a>
              </li>
            </ul>
          </div>

          {/* Specialties */}
          <div>
            <h3 className="font-display text-base font-bold text-white mb-4">Our Specialties</h3>
            <ul className="space-y-2.5 text-sm text-white/65">
              <li><a href="#varieties" className="hover:text-[#F59E0B] transition-colors">Steam &amp; Fried Momos</a></li>
              <li><a href="#varieties" className="hover:text-[#F59E0B] transition-colors">Jhol Momos</a></li>
              <li><a href="#varieties" className="hover:text-[#F59E0B] transition-colors">Kurkure Momos</a></li>
              <li><a href="#varieties" className="hover:text-[#F59E0B] transition-colors">Tandoori Momos</a></li>
              <li><a href="#varieties" className="hover:text-[#F59E0B] transition-colors">Ragi Aata &amp; Palak Momos</a></li>
            </ul>
          </div>

          {/* Find Us */}
          <div>
            <h3 className="font-display text-base font-bold text-white mb-4">Find Us</h3>
            <ul className="space-y-3 text-sm text-white/65">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                <span>{BRAND_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <a href={BRAND_INFO.phoneHref} className="hover:text-[#F59E0B] transition-colors">
                  {BRAND_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <a href={`mailto:${BRAND_INFO.email}`} className="hover:text-[#F59E0B] transition-colors">
                  {BRAND_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>&copy; {new Date().getFullYear()} MOMONIC. All Rights Reserved.</p>
          <p>Kadma &amp; Bistupur, Jamshedpur, Jharkhand</p>
        </div>
      </div>
    </footer>
  );
}
