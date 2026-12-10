import React, { useEffect } from 'react';
import { SEO } from '../components/SEO';
import { Hero } from '../components/Hero';
import { TrustBar } from '../components/TrustBar';
import { About } from '../components/About';
import { Treatments } from '../components/Treatments';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Doctors } from '../components/Doctors';
import { ClinicGallery } from '../components/ClinicGallery';
import { PatientJourney } from '../components/PatientJourney';
import { Testimonials } from '../components/Testimonials';
import { AppointmentForm } from '../components/AppointmentForm';
import { FAQ } from '../components/FAQ';
import { Contact } from '../components/Contact';

interface HomeProps {
  preselectedTreatment?: string;
  onBookClick: (treatment?: string) => void;
}

export const Home: React.FC<HomeProps> = ({ preselectedTreatment, onBookClick }) => {
  useEffect(() => {
    if (preselectedTreatment) {
      document.getElementById('appointment-booking')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [preselectedTreatment]);

  const scrollToTreatments = () => {
    document.getElementById('treatments')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SEO
        title="Dentora Dental Studio | Dental Clinic in Ahmedabad, Gujarat"
        description="Dentora Dental Studio in Ahmedabad, Gujarat — A Healthier Smile Begins Here. Modern general dentistry, cosmetic dentistry, orthodontics, dental implants, and paediatric care."
      />
      <Hero onBookClick={() => onBookClick()} onExploreClick={scrollToTreatments} />
      <TrustBar />
      <About />
      <Treatments onBookTreatment={(option) => onBookClick(option)} />
      <WhyChooseUs />
      <Doctors onBookDoctor={() => onBookClick()} />
      <ClinicGallery />
      <PatientJourney />
      <Testimonials />
      <AppointmentForm preselectedTreatment={preselectedTreatment} />
      <FAQ />
      <Contact />
    </>
  );
};
