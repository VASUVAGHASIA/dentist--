import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CalendarCheck, Cpu, HeartHandshake, ClipboardCheck } from 'lucide-react';
import heroSmileImg from '../assets/images/hero-smile.jpg';

interface HeroProps {
  onBookClick: () => void;
  onExploreClick: () => void;
}

const TRUST_INDICATORS = [
  { icon: Cpu, label: 'Modern Dental Technology' },
  { icon: HeartHandshake, label: 'Patient-Centred Care' },
  { icon: ClipboardCheck, label: 'Personalised Treatment Plans' },
];

export const Hero: React.FC<HeroProps> = ({ onBookClick, onExploreClick }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F8FAF9] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      {/* Subtle organic atmospheric gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-[#EEF5F1] blur-3xl opacity-80"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-6 xl:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE6E0] bg-white px-3.5 py-1.5 text-xs font-semibold tracking-[0.16em] text-[#174F43] uppercase shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#83B7A1]" aria-hidden="true" />
              <span>Your Smile, Our Priority</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-[#202D2A] sm:text-5xl lg:text-[54px]">
              Confident Smiles.
              <br />
              <span className="text-[#174F43]">Thoughtful Dental Care.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#737F79] sm:text-lg">
              Experience modern dentistry in a comfortable environment, with personalised treatment
              plans and a team dedicated to your oral health.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-[50px] whitespace-nowrap items-center justify-center gap-2.5 rounded-xl bg-[#174F43] px-5 xl:px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition-all hover:bg-[#123F35] hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Book Your Appointment</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex min-h-[50px] whitespace-nowrap items-center justify-center gap-2 rounded-xl border border-[#DCE6E0] bg-white px-5 xl:px-6 py-3.5 text-sm font-semibold text-[#202D2A] transition-all hover:border-[#83B7A1] hover:bg-[#EEF5F1]/60 cursor-pointer"
              >
                <span>Explore Our Treatments</span>
              </button>
            </div>

            {/* Three Small Trust Indicators */}
            <ul className="mt-9 grid gap-3 border-t border-[#DCE6E0] pt-6 sm:grid-cols-3 sm:gap-4">
              {TRUST_INDICATORS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label} className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EEF5F1] text-[#174F43]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold leading-snug text-[#202D2A]">
                      {item.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Right Column: Editorial Photography + Floating Appointment Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="relative lg:col-span-6 xl:col-span-6"
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Soft background accent frame */}
              <div
                aria-hidden="true"
                className="absolute -right-3 -bottom-3 h-full w-full rounded-2xl border border-[#83B7A1]/40 bg-[#EEF5F1]/60 hidden sm:block"
              />

              <div className="relative overflow-hidden rounded-2xl border border-[#DCE6E0] bg-[#EEF5F1] shadow-soft aspect-[4/4.6] sm:aspect-[4/4.3]">
                <img
                  src={heroSmileImg}
                  alt="Smiling patient having a relaxed, thoughtful consultation with a dentist in a sunlit modern dental studio"
                  className="h-full w-full object-cover object-center"
                  fetchPriority="high"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#202D2A]/25 to-transparent"
                />
              </div>

              {/* Floating Appointment Card */}
              <motion.button
                type="button"
                onClick={onBookClick}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                className="group absolute bottom-4 left-4 right-4 sm:right-auto sm:bottom-6 sm:-left-6 flex items-center gap-3.5 rounded-xl border border-[#DCE6E0] bg-white/95 p-4 text-left backdrop-blur-md shadow-soft transition-colors hover:border-[#83B7A1] cursor-pointer"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#174F43] text-white transition-transform group-hover:scale-105">
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-[#202D2A]">
                    Your smile journey starts here.
                  </span>
                  <span className="mt-0.5 flex items-center gap-1 text-xs font-medium text-[#174F43]">
                    <span>Book your consultation.</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
