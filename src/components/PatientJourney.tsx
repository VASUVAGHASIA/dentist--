import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarDays, ClipboardList, Smile, Stethoscope } from 'lucide-react';
import { CLINIC_CONFIG } from '../data/clinic';

const STEP_ICONS = [CalendarDays, Stethoscope, ClipboardList, Smile];

export const PatientJourney: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-[#F8FAF9] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold tracking-[0.18em] text-[#174F43] uppercase">
            Patient Journey
          </span>
          <h2 className="mt-3 text-3xl font-bold text-[#202D2A] sm:text-4xl">
            Getting Started Is Simple.
          </h2>
          <p className="mt-4 text-base text-[#737F79]">
            From your initial enquiry to a comfortable, informed treatment plan, we keep every step
            straightforward and unhurried.
          </p>
        </div>

        <div className="relative mt-14">
          {/* Animated Horizontal Connector Line on Desktop */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ originX: 0 }}
            className="pointer-events-none absolute top-12 right-[12%] left-[12%] hidden h-0.5 bg-gradient-to-r from-[#83B7A1]/40 via-[#174F43]/40 to-[#83B7A1]/40 lg:block"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CLINIC_CONFIG.patientJourney.map((item, idx) => {
              const Icon = STEP_ICONS[idx] ?? Smile;
              return (
                <motion.div
                  key={item.step}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative flex flex-col items-start rounded-2xl border border-[#DCE6E0] bg-white p-6 shadow-card lg:items-center lg:text-center"
                >
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#DCE6E0] bg-[#EEF5F1] text-[#174F43] shadow-2xs">
                    <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                    <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#174F43] text-[11px] font-bold text-white">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#202D2A]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#737F79]">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
