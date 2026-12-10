import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Info, X } from 'lucide-react';
import { CLINIC_GALLERY, GALLERY_DEMO_NOTE } from '../data/gallery';

export const ClinicGallery: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % CLINIC_GALLERY.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + CLINIC_GALLERY.length) % CLINIC_GALLERY.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const activePhoto = activeIndex !== null ? CLINIC_GALLERY[activeIndex] : null;

  return (
    <section id="clinic-experience" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#174F43] uppercase">
              The Clinic Experience
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[#202D2A] sm:text-4xl">
              Designed for Your Comfort.
            </h2>
            <p className="mt-4 text-base text-[#737F79]">
              Step inside our studio before your first visit. Every space is planned for natural
              light, clinical cleanliness, and quiet peace of mind.
            </p>
          </div>

          <p className="flex max-w-sm items-start gap-2 rounded-xl border border-[#DCE6E0] bg-[#F8FAF9] px-3.5 py-2.5 text-xs text-[#737F79]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#174F43]" aria-hidden="true" />
            <span>{GALLERY_DEMO_NOTE}</span>
          </p>
        </div>

        {/* Asymmetrical Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {CLINIC_GALLERY.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className={`group relative overflow-hidden rounded-2xl border border-[#DCE6E0] bg-[#EEF5F1] text-left cursor-pointer ${photo.gridClass}`}
              aria-label={`View ${photo.title} in gallery lightbox`}
            >
              <img
                src={photo.image}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#202D2A]/75 via-[#202D2A]/15 to-transparent opacity-85 transition-opacity group-hover:opacity-95"
              />
              <div className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-[#174F43] opacity-0 backdrop-blur-xs transition-all group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="inline-block rounded-md bg-white/20 px-2 py-0.5 text-[11px] font-semibold tracking-wider uppercase backdrop-blur-xs">
                  {photo.category}
                </span>
                <h3 className="mt-1.5 text-lg font-bold">{photo.title}</h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#202D2A]/90 p-4 backdrop-blur-sm"
            onClick={() => setActiveIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${activePhoto.title} lightbox preview`}
          >
            <div
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#202D2A] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-white">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-[#83B7A1] uppercase">
                    {activePhoto.category} • {activeIndex + 1} / {CLINIC_GALLERY.length}
                  </span>
                  <h3 className="text-base font-bold sm:text-lg">{activePhoto.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close lightbox"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative flex max-h-[68vh] items-center justify-center bg-black/40">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.alt}
                  className="max-h-[68vh] w-full object-contain"
                />

                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + CLINIC_GALLERY.length) % CLINIC_GALLERY.length
                    )
                  }
                  aria-label="Previous clinic photo"
                  className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#202D2A] shadow-lg transition-transform hover:scale-105 cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % CLINIC_GALLERY.length)}
                  aria-label="Next clinic photo"
                  className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#202D2A] shadow-lg transition-transform hover:scale-105 cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="px-5 py-4 text-sm text-white/85">{activePhoto.caption}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
