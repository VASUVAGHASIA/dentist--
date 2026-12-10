import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Info, Languages, X } from 'lucide-react';
import { DOCTORS, DOCTORS_DEMO_NOTE, type DoctorProfile } from '../data/doctors';

interface DoctorsProps {
  onBookDoctor: () => void;
}

export const Doctors: React.FC<DoctorsProps> = ({ onBookDoctor }) => {
  const [activeDoctor, setActiveDoctor] = useState<DoctorProfile | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDoctor(null);
    };
    if (activeDoctor) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDoctor]);

  return (
    <section id="our-doctors" className="bg-[#F8FAF9] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#174F43] uppercase">
              Meet Our Dentists
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[#202D2A] sm:text-4xl">
              Meet the People Behind Your Smile.
            </h2>
            <p className="mt-4 text-base text-[#737F79]">
              Approachable clinicians committed to clear explanations, gentle care, and ongoing
              patient comfort.
            </p>
          </div>

          <div
            role="note"
            className="flex max-w-md items-start gap-2.5 rounded-xl border border-[#DCE6E0] bg-white px-4 py-3 text-xs text-[#737F79]"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#174F43]" aria-hidden="true" />
            <span>{DOCTORS_DEMO_NOTE}</span>
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {DOCTORS.map((doc, idx) => (
            <motion.article
              key={doc.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE6E0] bg-white shadow-card transition-all duration-300 hover:border-[#83B7A1] hover:shadow-soft"
            >
              <div className="relative aspect-[3/3.4] overflow-hidden bg-[#EEF5F1]">
                <img
                  src={doc.image}
                  alt={doc.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {doc.isSampleProfile && (
                  <span className="absolute top-3.5 left-3.5 rounded-full border border-[#DCE6E0] bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#174F43] backdrop-blur-xs">
                    Sample Profile
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold tracking-wider text-[#174F43] uppercase">
                  {doc.specialisation}
                </p>
                <h3 className="mt-1.5 text-xl font-bold text-[#202D2A]">{doc.name}</h3>
                <p className="mt-1 text-xs font-medium text-[#737F79]">
                  {doc.qualificationPlaceholder}
                </p>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#737F79]">{doc.shortBio}</p>

                <button
                  type="button"
                  onClick={() => setActiveDoctor(doc)}
                  className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#DCE6E0] bg-[#F8FAF9] px-4 py-2.5 text-sm font-semibold text-[#174F43] transition-colors hover:border-[#83B7A1] hover:bg-[#EEF5F1] cursor-pointer"
                >
                  <span>View Profile</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Doctor Profile Modal */}
      <AnimatePresence>
        {activeDoctor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#202D2A]/55 p-4 backdrop-blur-xs"
            onClick={() => setActiveDoctor(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="doctor-modal-title"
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
                onClick={() => setActiveDoctor(null)}
                aria-label="Close dentist profile"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE6E0] bg-[#F8FAF9] text-[#202D2A] hover:bg-[#EEF5F1] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <img
                  src={activeDoctor.image}
                  alt={activeDoctor.imageAlt}
                  className="h-28 w-28 shrink-0 rounded-2xl border border-[#DCE6E0] object-cover object-top"
                />
                <div>
                  <span className="inline-block rounded-full bg-[#EEF5F1] px-2.5 py-0.5 text-[11px] font-semibold text-[#174F43]">
                    Sample Demonstration Profile
                  </span>
                  <h3 id="doctor-modal-title" className="mt-2 text-2xl font-bold text-[#202D2A]">
                    {activeDoctor.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#174F43]">
                    {activeDoctor.specialisation}
                  </p>
                  <p className="mt-0.5 text-xs text-[#737F79]">
                    {activeDoctor.qualificationPlaceholder}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#737F79]">
                {activeDoctor.shortBio}
              </p>

              <div className="mt-5 rounded-xl border border-[#DCE6E0] bg-[#F8FAF9] p-4">
                <h4 className="text-xs font-bold tracking-wider text-[#202D2A] uppercase">
                  Sample Consultation Focus
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {activeDoctor.consultationFocus.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-[#202D2A]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#174F43]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-[#737F79]">
                <Languages className="h-4 w-4 text-[#174F43]" aria-hidden="true" />
                <span>Languages: {activeDoctor.languages}</span>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setActiveDoctor(null);
                    onBookDoctor();
                  }}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#174F43] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#123F35] cursor-pointer"
                >
                  <span>Request a Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDoctor(null)}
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
