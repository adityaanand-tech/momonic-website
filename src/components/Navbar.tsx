import { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin, MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/momonicData';

const NAV_LINKS = [
  { label: 'Varieties', href: '#varieties' },
  { label: 'Our Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit & Order', href: '#visit' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFFDF9]/92 backdrop-blur-lg shadow-[0_4px_24px_rgba(20,17,15,0.06)] border-b border-[#14110F]/8'
          : 'bg-[#FFFDF9]/80 backdrop-blur-md border-b border-[#14110F]/5'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between"
      >
        {/* Brand */}
        <a href="#top" className="flex items-center gap-3 group focus:outline-none">
          <img
            src="/images/logo.png"
            alt="Momonic — More Than Just Momo"
            className="h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <div className="leading-tight">
            <span className="block font-display text-xl font-bold text-[#14110F] tracking-tight">
              Momonic
            </span>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#D9381E] font-bold">
              More Than Just Momo
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#14110F]/75 hover:text-[#D9381E] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={BRAND_INFO.phoneHref}
            className="hidden lg:inline-flex items-center gap-1.5 text-sm font-semibold text-[#14110F]/80 hover:text-[#D9381E] px-3 py-2 transition-colors"
          >
            <Phone className="w-4 h-4 text-[#D9381E]" />
            <span>{BRAND_INFO.phoneDisplay}</span>
          </a>
          <a
            href={BRAND_INFO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#D9381E] hover:bg-[#B82C16] text-white px-5 py-2.5 text-sm font-semibold shadow-sm shadow-[#D9381E]/25 transition-all hover:-translate-y-0.5"
          >
            <MessageCircle className="w-4 h-4" />
            Order Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden p-2 rounded-xl text-[#14110F] hover:bg-[#14110F]/5 transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FFFDF9] border-t border-[#14110F]/10 px-4 py-5 space-y-4">
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-semibold text-[#14110F] py-2 px-3 rounded-xl hover:bg-[#F5EFE6] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-[#14110F]/10 flex flex-col gap-2.5">
            <a
              href={BRAND_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D9381E] text-white px-5 py-3 text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              Order on WhatsApp
            </a>
            <a
              href={BRAND_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#14110F]/15 text-[#14110F] px-5 py-2.5 text-sm font-semibold"
            >
              <MapPin className="w-4 h-4 text-[#D9381E]" />
              Visit Kadma Outlet
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
