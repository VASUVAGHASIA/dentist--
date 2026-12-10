import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, Cpu, Heart, Sparkles } from 'lucide-react';
import { CLINIC_CONFIG } from '../data/clinic';

const ICONS = {
  team: Award,
  equipment: Cpu,
  care: Heart,
  environment: Sparkles,
};

export const TrustBar: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section aria-label="Clinic trust highlights" className="border-y border-[#DCE6E0] bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CLINIC_CONFIG.trustIndicators.map((item, idx) => {
            const Icon = ICONS[item.id as keyof typeof ICONS] ?? Sparkles;
            return (
              <motion.div
                key={item.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex items-start gap-3.5 rounded-xl border border-[#DCE6E0]/80 bg-[#F8FAF9] p-4 transition-colors hover:border-[#83B7A1]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF5F1] text-[#174F43]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#202D2A]">{item.title}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#737F79]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
