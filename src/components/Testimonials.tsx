import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Info, Quote } from 'lucide-react';
import { TESTIMONIALS, TESTIMONIALS_DEMO_NOTE } from '../data/testimonials';

export const Testimonials: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="patient-stories" className="bg-[#EEF5F1] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#174F43] uppercase">
              Patient Stories
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[#202D2A] sm:text-4xl">
              Experiences That Make Us Smile.
            </h2>
            <p className="mt-4 text-base text-[#737F79]">
              Thoughtful communication and gentle consultations shape every visit.
            </p>
          </div>

          <div
            role="note"
            className="flex max-w-md items-start gap-2.5 rounded-xl border border-[#DCE6E0] bg-white px-4 py-3 text-xs text-[#737F79]"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#174F43]" aria-hidden="true" />
            <span>{TESTIMONIALS_DEMO_NOTE}</span>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-2xl border border-[#DCE6E0] bg-white p-6 shadow-card"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF5F1] text-[#174F43]">
                    <Quote className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {item.isSampleDemo && (
                    <span className="rounded-full border border-[#DCE6E0] bg-[#F8FAF9] px-2.5 py-1 text-[11px] font-semibold text-[#737F79]">
                      Sample Demonstration
                    </span>
                  )}
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#202D2A] sm:text-[15px]">
                  {item.quote}
                </p>
              </div>

              <div className="mt-6 border-t border-[#DCE6E0]/80 pt-4">
                <p className="text-sm font-bold text-[#202D2A]">{item.patientName}</p>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#174F43]">
                    {item.treatmentCategory}
                  </span>
                  {item.verifiedReviewUrl && (
                    <a
                      href={item.verifiedReviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#174F43] underline underline-offset-2"
                    >
                      <span>Verified Review</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
