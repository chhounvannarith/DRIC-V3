import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, X, Maximize2 } from 'lucide-react';
import {
  formatDisplayDate,
  GALLERY_ITEMS,
  UI_COPY,
} from '../data/institutionalData';
import { GalleryCategory, Language } from '../types/institution';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  lang: Language;
}

export function GallerySection({ lang }: GallerySectionProps) {
  const [category, setCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories: GalleryCategory[] = [
    'all',
    'activities',
    'ceremonies',
    'meetings',
    'community',
    'videos',
  ];

  const filteredItems =
    category === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="py-16 lg:py-24 bg-[#F5F7FA] border-y border-slate-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Header & Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#c71511] mb-2">
              {UI_COPY.gallerySection.kicker[lang]}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#03409b] leading-tight">
              {UI_COPY.gallerySection.heading[lang]}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'km' ? 'តម្រងរូបភាព និងវីដេអូ' : 'Media filter'}
            className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-lg border border-slate-200"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => {
                  setCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  category === cat
                    ? 'bg-[#03409b] text-white'
                    : 'text-[#667085] hover:text-[#202B3C] hover:bg-[#F5F7FA]'
                }`}
              >
                {UI_COPY.gallerySection.categories[cat][lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Media Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group text-left bg-white rounded-lg border border-slate-200 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <ResilientImage
                  src={item.image}
                  alt={item.title[lang]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#202B3C]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-end p-4">
                  <span className="h-9 w-9 rounded-md bg-white/95 text-[#03409b] inline-flex items-center justify-center shadow-sm">
                    {item.mediaType === 'video' ? (
                      <Play className="w-4 h-4 fill-current" />
                    ) : (
                      <Maximize2 className="w-4 h-4" />
                    )}
                  </span>
                </div>
                {item.mediaType === 'video' && (
                  <div className="absolute top-3 right-3 bg-[#c71511] text-white text-[11px] font-mono font-semibold px-2.5 py-1 rounded flex items-center gap-1.5">
                    <Play className="w-3 h-3 fill-current" />
                    <span>{item.duration}</span>
                  </div>
                )}
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex items-center gap-2 text-xs text-[#667085] mb-1.5">
                  <span className="font-semibold text-[#03409b]">
                    {UI_COPY.gallerySection.categories[item.category][lang]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={item.date} className="tabular-nums">
                    {formatDisplayDate(item.date, lang)}
                  </time>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-[#202B3C] leading-snug">
                  {item.title[lang]}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#101827]/85 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="bg-white rounded-lg max-w-4xl w-full overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4">
              <div className="text-xs text-[#667085] font-mono tabular-nums">
                {lightboxIndex + 1} / {filteredItems.length} ·{' '}
                {formatDisplayDate(activeItem.date, lang)}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={lang === 'km' ? 'បិទ' : 'Close'}
                className="h-8 w-8 inline-flex items-center justify-center rounded-md text-[#667085] hover:bg-[#F5F7FA] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative bg-[#0B1424] aspect-[16/9]">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.title[lang]}
                className="w-full h-full object-contain"
              />
              {activeItem.mediaType === 'video' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#03409b]/35 text-white p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#c71511] flex items-center justify-center shadow-lg mb-3">
                    <Play className="w-7 h-7 fill-current ml-0.5" />
                  </div>
                  <p className="text-sm font-semibold">
                    {lang === 'km'
                      ? 'វីដេអូសង្ខេបផ្លូវការ · រយៈពេល ' + activeItem.duration
                      : 'Official Video Documentary · Duration ' + activeItem.duration}
                  </p>
                </div>
              )}

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    aria-label="Previous"
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-md bg-white/90 text-[#202B3C] hover:bg-white inline-flex items-center justify-center shadow-md cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    aria-label="Next"
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-md bg-white/90 text-[#202B3C] hover:bg-white inline-flex items-center justify-center shadow-md cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6">
              <h3
                id="lightbox-title"
                className="text-lg font-bold text-[#202B3C] mb-1"
              >
                {activeItem.title[lang]}
              </h3>
              <p className="text-sm text-[#667085]">{activeItem.caption[lang]}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
