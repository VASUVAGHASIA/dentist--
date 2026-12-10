import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '../data/faq';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);
  const shouldReduceMotion = useReducedMotion();

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-[#F8FAF9] py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold tracking-[0.18em] text-[#174F43] uppercase">
            Frequently Asked Questions
          </span>
          <h2 className="mt-3 text-3xl font-bold text-[#202D2A] sm:text-4xl">
            Clear Answers Before Your Visit.
          </h2>
          <p className="mt-4 text-base text-[#737F79]">
            General guidance on visiting Dentora Dental Studio. Specific clinical recommendations are
            always discussed in person after an examination.
          </p>
        </div>

        <div className="mt-12 space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            return (
              <div
                key={faq.id}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-[#83B7A1] bg-white shadow-card'
                    : 'border-[#DCE6E0] bg-white hover:border-[#83B7A1]/70'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => toggle(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full min-h-[60px] items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 cursor-pointer"
                  >
                    <span className="text-sm font-bold text-[#202D2A] sm:text-base">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isOpen
                          ? 'bg-[#174F43] text-white'
                          : 'bg-[#EEF5F1] text-[#174F43]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#DCE6E0]/70 px-5 py-4 text-sm leading-relaxed text-[#737F79] sm:px-6">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
