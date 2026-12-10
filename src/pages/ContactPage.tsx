import React from 'react';
import { SEO } from '../components/SEO';
import { AppointmentForm } from '../components/AppointmentForm';
import { Contact } from '../components/Contact';
import { FAQ } from '../components/FAQ';

interface ContactPageProps {
  preselectedTreatment?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ preselectedTreatment }) => {
  return (
    <>
      <SEO
        title="Contact & Book Appointment | Dentora Dental Studio, Ahmedabad"
        description="Request an appointment or contact Dentora Dental Studio in Ahmedabad, Gujarat via phone, WhatsApp, or our online enquiry form."
      />

      <section className="border-b border-[#DCE6E0] bg-[#EEF5F1] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-[0.18em] text-[#174F43] uppercase">
            Contact &amp; Appointments
          </span>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold text-[#202D2A] sm:text-5xl">
            Schedule Your Dental Consultation in Ahmedabad.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#737F79] sm:text-lg">
            Send an appointment request online, message us on WhatsApp, or visit our studio during
            clinic hours.
          </p>
        </div>
      </section>

      <AppointmentForm preselectedTreatment={preselectedTreatment} />
      <Contact />
      <FAQ />
    </>
  );
};
