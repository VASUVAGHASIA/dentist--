import React from 'react';
import { SEO } from '../components/SEO';
import { About } from '../components/About';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Doctors } from '../components/Doctors';
import { ClinicGallery } from '../components/ClinicGallery';
import { PatientJourney } from '../components/PatientJourney';

interface AboutPageProps {
  onBookClick: (treatment?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onBookClick }) => {
  return (
    <>
      <SEO
        title="About Us | Dentora Dental Studio — Ahmedabad"
        description="Learn about Dentora Dental Studio in Ahmedabad, our patient-first philosophy, clinical hygiene protocols, and our dental team."
      />

      <section className="border-b border-[#DCE6E0] bg-[#EEF5F1] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-[0.18em] text-[#174F43] uppercase">
            About Dentora Dental Studio
          </span>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold text-[#202D2A] sm:text-5xl">
            Thoughtful Dentistry Built Around Trust &amp; Comfort.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#737F79] sm:text-lg">
            A Healthier Smile Begins Here — discover how our Ahmedabad dental studio combines
            structured clinical hygiene, calm surroundings, and transparent consultations.
          </p>
        </div>
      </section>

      <About />
      <WhyChooseUs />
      <Doctors onBookDoctor={() => onBookClick()} />
      <ClinicGallery />
      <PatientJourney />
    </>
  );
};
