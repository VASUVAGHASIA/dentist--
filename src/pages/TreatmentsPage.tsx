import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { Treatments } from '../components/Treatments';
import { PatientJourney } from '../components/PatientJourney';
import { AppointmentForm } from '../components/AppointmentForm';
import { TREATMENTS } from '../data/treatments';

interface TreatmentsPageProps {
  preselectedTreatment?: string;
  onBookClick: (treatment?: string) => void;
}

export const TreatmentsPage: React.FC<TreatmentsPageProps> = ({
  preselectedTreatment,
  onBookClick,
}) => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 80);
      }
    }
  }, [hash]);

  return (
    <>
      <SEO
        title="Dental Treatments in Ahmedabad | Dentora Dental Studio"
        description="Explore General Dentistry, Cosmetic Dentistry, Orthodontics, Dental Implants, Root Canal Treatment, and Paediatric Dentistry at Dentora Dental Studio, Ahmedabad."
      />

      <section className="border-b border-[#DCE6E0] bg-[#EEF5F1] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-[0.18em] text-[#174F43] uppercase">
            Our Treatments
          </span>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold text-[#202D2A] sm:text-5xl">
            Personalised Dental Care Across Six Core Disciplines.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#737F79] sm:text-lg">
            From routine preventive check-ups to restorative and alignment consultations, every
            treatment plan begins with a clinical examination.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {TREATMENTS.map((t) => (
              <a
                key={t.id}
                href={`#${t.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(t.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="rounded-xl border border-[#DCE6E0] bg-white px-3.5 py-2 text-xs font-semibold text-[#174F43] transition-colors hover:border-[#83B7A1] hover:bg-[#F8FAF9]"
              >
                {t.number}. {t.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      <Treatments onBookTreatment={(option) => onBookClick(option)} />
      <PatientJourney />
      <AppointmentForm preselectedTreatment={preselectedTreatment} />
    </>
  );
};
