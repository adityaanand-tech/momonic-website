import { useState, useEffect } from 'react';
import { X, Expand } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/momonicData';

export function GallerySection() {
  const [selected, setSelected] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#14110F] text-[#FFFDF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
              Atmosphere &amp; Gallery
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Fresh From Our Steamer &amp; Store
            </h2>
            <p className="mt-3 text-white/70 text-base sm:text-lg">
              A glimpse of our handcrafted momos, golden crunch, and evening vibe in Jamshedpur.
            </p>
          </div>
          <p className="text-xs text-white/50 uppercase tracking-wider font-semibold">
            Click any photo to enlarge
          </p>
        </div>

        {/* Responsive Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {GALLERY_PHOTOS.map((photo) => {
            const spanClasses =
              photo.span === 'wide'
                ? 'col-span-2 aspect-[16/10]'
                : photo.span === 'tall'
                  ? 'col-span-2 md:col-span-1 md:row-span-2 aspect-[4/5] md:aspect-auto'
                  : 'col-span-1 aspect-square';

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelected(photo)}
                className={`group relative rounded-2xl overflow-hidden bg-[#241A14] text-left focus:outline-none focus:ring-2 focus:ring-[#F59E0B] cursor-pointer ${spanClasses}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14110F]/85 via-transparent to-transparent opacity-75 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-2">
                  <span className="text-sm font-semibold text-white drop-shadow-sm">
                    {photo.caption}
                  </span>
                  <Expand className="w-4 h-4 text-[#F59E0B] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.caption}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-[#14110F] rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-[#D9381E] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selected.src}
              alt={selected.alt}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="px-5 py-4 flex items-center justify-between">
              <p className="font-display text-lg font-bold text-white">{selected.caption}</p>
              <p className="text-xs text-white/60">{selected.alt}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
