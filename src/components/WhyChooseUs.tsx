import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ClipboardList,
  Cpu,
  Heart,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CLINIC_CONFIG } from '../data/clinic';

const ICON_MAP = {
  heart: Heart,
  cpu: Cpu,
  shield: ShieldCheck,
  clipboard: ClipboardList,
  message: MessageSquareText,
  sparkles: Sparkles,
};

export const WhyChooseUs: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-[#EEF5F1] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold tracking-[0.18em] text-[#174F43] uppercase">
            Why Choose Dentora
          </span>
          <h2 className="mt-3 text-3xl font-bold text-[#202D2A] sm:text-4xl">
            Your Comfort Matters As Much As Your Smile.
          </h2>
          <p className="mt-4 text-base text-[#737F79]">
            Thoughtful clinical workflows paired with an atmosphere designed to make every step
            transparent, gentle, and reassuring.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CLINIC_CONFIG.whyChooseUs.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <motion.div
                key={item.number}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                className="group rounded-2xl border border-[#DCE6E0] bg-white p-6 shadow-card transition-all duration-300 hover:border-[#83B7A1] hover:shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF5F1] text-[#174F43] transition-colors group-hover:bg-[#174F43] group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="font-[var(--font-heading)] text-sm font-bold text-[#83B7A1]">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#202D2A]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#737F79]">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
