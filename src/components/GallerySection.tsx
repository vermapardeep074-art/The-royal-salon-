import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/salonData';
import { ResilientImage } from './ResilientImage';

type GalleryCategory = 'All' | GalleryItem['category'];

const GALLERY_FILTERS: GalleryCategory[] = [
  'All',
  'Hair Artistry',
  'Bridal & Skin',
  'Spa & Sanctuaries',
];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null && visibleItems[lightboxIndex] ? visibleItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-20 md:py-28 bg-[#0C0C0C] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] font-medium mb-3">
              Editorial Portfolio
            </p>
            <h2
              className="font-display font-medium text-[#F4F1EA] leading-[1.1]"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3.15rem)' }}
            >
              The Royal Studio Lookbook
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter gallery works"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#141414] border border-white/10 self-start"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#D4AF37] text-[#080808]'
                      : 'text-[#C9C3B8] hover:text-[#F4F1EA]'
                  }`}
                >
                  {filter === 'All' ? 'All Works' : filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Media-First Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {visibleItems.map((item, idx) => {
            const colSpanClass =
              activeFilter === 'All' && item.aspect === 'wide'
                ? 'md:col-span-7'
                : activeFilter === 'All'
                ? 'md:col-span-5'
                : 'md:col-span-6';

            return (
              <div
                key={item.id}
                className={`${colSpanClass} group relative bg-[#121212] border border-white/10 hover:border-[#D4AF37]/50 overflow-hidden transition-colors`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open full view of ${item.title}`}
                  className="block w-full text-left focus-visible:outline-none"
                >
                  <div className="relative h-72 sm:h-80 lg:h-96 overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      objectPosition={item.objectPosition}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/25 to-transparent"
                    />

                    <div className="absolute top-4 right-4 w-9 h-9 bg-[#080808]/75 border border-white/15 flex items-center justify-center text-[#F4F1EA] group-hover:border-[#D4AF37] group-hover:text-[#D4AF37] transition-colors">
                      <Expand className="w-4 h-4" aria-hidden="true" />
                    </div>

                    <div className="absolute bottom-5 left-5 right-5">
                      <p className="text-[11px] tracking-[0.16em] uppercase text-[#D4AF37] mb-1">
                        {item.category} · {item.credit}
                      </p>
                      <h3 className="font-display text-2xl text-[#F4F1EA] font-medium">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#C9C3B8] mt-1 line-clamp-2">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close gallery preview"
            className="absolute top-5 right-5 w-11 h-11 bg-[#141414] border border-white/20 text-[#F4F1EA] hover:border-[#D4AF37] hover:text-[#D4AF37] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 bg-[#0E0E0E] border border-white/15 overflow-hidden max-h-[75vh]">
              <ResilientImage
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                objectPosition={activeLightboxItem.objectPosition}
                fallbackTitle={activeLightboxItem.title}
                className="w-full h-full max-h-[75vh] object-contain mx-auto"
              />
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs tracking-[0.16em] uppercase text-[#D4AF37] mb-2">
                  {activeLightboxItem.category}
                </p>
                <h3 className="font-display text-3xl text-[#F4F1EA] font-medium mb-3">
                  {activeLightboxItem.title}
                </h3>
                <p className="text-sm text-[#C9C3B8] leading-relaxed mb-4">
                  {activeLightboxItem.caption}
                </p>
                <p className="text-xs text-[#A39E93]">{activeLightboxItem.credit}</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <span className="text-xs text-[#A39E93] tabular-nums">
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous gallery item"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    className="w-10 h-10 border border-white/20 text-[#F4F1EA] hover:border-[#D4AF37] hover:text-[#D4AF37] flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next gallery item"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                    }
                    className="w-10 h-10 border border-white/20 text-[#F4F1EA] hover:border-[#D4AF37] hover:text-[#D4AF37] flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
