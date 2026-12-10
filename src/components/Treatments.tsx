import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Info, X } from 'lucide-react';
import { TREATMENTS, TREATMENT_DISCLAIMER, type TreatmentCategory } from '../data/treatments';

interface TreatmentsProps {
  onBookTreatment: (bookingOption: string) => void;
}

export const Treatments: React.FC<TreatmentsProps> = ({ onBookTreatment }) => {
  const [selectedTreatment, setSelectedTreatment] = useState<TreatmentCategory | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedTreatment(null);
      }
    };
    if (selectedTreatment) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedTreatment]);

  return (
    <section id="treatments" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold tracking-[0.18em] text-[#174F43] uppercase">
            Dental Treatments
          </span>
          <h2 className="mt-3 text-3xl font-bold text-[#202D2A] sm:text-4xl">
            Complete Dental Care, Designed Around You.
          </h2>
          <p className="mt-4 text-base text-[#737F79]">
            Explore our core clinical care categories. Every recommendation starts with a gentle,
            thorough consultation tailored to your oral health.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map((treatment, idx) => (
            <motion.article
              key={treatment.id}
              id={treatment.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group flex scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-[#DCE6E0] bg-[#F8FAF9] transition-all duration-300 hover:border-[#83B7A1] hover:shadow-soft"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#EEF5F1]">
                <img
                  src={treatment.image}
                  alt={treatment.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3.5 left-3.5 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-bold tracking-wider text-[#174F43] backdrop-blur-sm shadow-2xs">
                  {treatment.number}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-[#202D2A]">{treatment.name}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#737F79]">
                  {treatment.shortDescription}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-[#DCE6E0]/80 pt-4">
                  {treatment.includes.map((sub) => (
                    <li key={sub} className="flex items-center gap-2 text-xs font-medium text-[#202D2A]">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#174F43]" aria-hidden="true" />
                      <span>{sub}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedTreatment(treatment)}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center rounded-xl border border-[#DCE6E0] bg-white px-3.5 py-2 text-xs font-semibold text-[#202D2A] transition-colors hover:border-[#83B7A1] hover:bg-[#EEF5F1]/60 cursor-pointer"
                  >
                    Learn More
                  </button>
                  <button
                    type="button"
                    onClick={() => onBookTreatment(treatment.bookingOption)}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#174F43] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#123F35] cursor-pointer"
                  >
                    <span>Book Consultation</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Clinical Suitability Disclaimer */}
        <div
          role="note"
          className="mt-12 flex items-start gap-3 rounded-xl border border-[#DCE6E0] bg-[#EEF5F1]/70 p-4 sm:p-5"
        >
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#174F43]" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-[#202D2A]/85 sm:text-sm">
            {TREATMENT_DISCLAIMER}
          </p>
        </div>
      </div>

      {/* Learn More Treatment Detail Modal */}
      <AnimatePresence>
        {selectedTreatment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#202D2A]/55 p-4 backdrop-blur-xs"
            onClick={() => setSelectedTreatment(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="treatment-modal-title"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#DCE6E0] bg-white p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedTreatment(null)}
                aria-label="Close treatment details"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE6E0] bg-[#F8FAF9] text-[#202D2A] transition-colors hover:bg-[#EEF5F1] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-block rounded-lg bg-[#EEF5F1] px-2.5 py-1 text-xs font-bold text-[#174F43]">
                Category {selectedTreatment.number}
              </span>
              <h3 id="treatment-modal-title" className="mt-3 text-2xl font-bold text-[#202D2A]">
                {selectedTreatment.name}
              </h3>

              <div className="mt-4 overflow-hidden rounded-xl border border-[#DCE6E0] aspect-[16/9]">
                <img
                  src={selectedTreatment.image}
                  alt={selectedTreatment.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#737F79]">
                {selectedTreatment.detailedOverview}
              </p>

              <div className="mt-5 rounded-xl border border-[#DCE6E0] bg-[#F8FAF9] p-4">
                <h4 className="text-xs font-bold tracking-wider text-[#202D2A] uppercase">
                  Included Consultations & Care
                </h4>
                <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {selectedTreatment.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-[#202D2A]">
                      <Check className="h-4 w-4 shrink-0 text-[#174F43]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#737F79]">
                <strong className="text-[#202D2A]">Clinical note:</strong>{' '}
                {selectedTreatment.consultationNote} Treatment suitability is confirmed by the
                treating dentist after examination.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    const option = selectedTreatment.bookingOption;
                    setSelectedTreatment(null);
                    onBookTreatment(option);
                  }}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#174F43] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#123F35] cursor-pointer"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedTreatment(null)}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-[#DCE6E0] px-5 py-2.5 text-sm font-semibold text-[#202D2A] hover:bg-[#F8FAF9] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
