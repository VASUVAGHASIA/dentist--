import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CLINIC_CONFIG } from '../data/clinic';
import aboutClinicImg from '../assets/images/about-clinic.jpg';

export const About: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="bg-[#F8FAF9] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Image */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#DCE6E0] bg-white p-2.5 shadow-soft">
              <div className="overflow-hidden rounded-xl aspect-[4/3]">
                <img
                  src={aboutClinicImg}
                  alt="Modern, bright interior of a contemporary dental clinic treatment room"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs text-[#737F79]">
                <span className="font-medium text-[#202D2A]">
                  {CLINIC_CONFIG.fullName} — {CLINIC_CONFIG.city}
                </span>
                <span>Calm, Hygiene-First Environment</span>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Copy */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <span className="text-xs font-semibold tracking-[0.18em] text-[#174F43] uppercase">
              About The Clinic
            </span>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#202D2A] sm:text-4xl">
              {CLINIC_CONFIG.about.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#737F79]">
              {CLINIC_CONFIG.about.lead}
            </p>

            <div className="mt-7 space-y-3.5">
              {CLINIC_CONFIG.about.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex items-start gap-3 rounded-xl border border-[#DCE6E0]/70 bg-white px-4 py-3 transition-colors hover:border-[#83B7A1]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#174F43]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-[#202D2A]">{pillar.title}</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#737F79]">{pillar.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#174F43] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#123F35] hover:-translate-y-0.5"
              >
                <span>Discover Our Clinic</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
