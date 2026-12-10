import React from 'react';
import { SEO } from '../components/SEO';
import { CLINIC_CONFIG } from '../data/clinic';

export const TermsPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Terms & Conditions | Dentora Dental Studio"
        description="Terms and Conditions template for Dentora Dental Studio website and appointment enquiries."
      />
      <section className="bg-[#F8FAF9] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <span className="rounded-full border border-[#DCE6E0] bg-white px-3 py-1 text-xs font-semibold text-[#174F43]">
            Template Document — Customise Before Launch
          </span>
          <h1 className="mt-4 text-3xl font-bold text-[#202D2A] sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm text-[#737F79]">
            Applies to demonstration site for {CLINIC_CONFIG.fullName} ({CLINIC_CONFIG.locationLabel}).
          </p>

          <div className="mt-8 space-y-6 rounded-2xl border border-[#DCE6E0] bg-white p-6 text-sm leading-relaxed text-[#737F79] sm:p-8">
            <div>
              <h2 className="text-lg font-bold text-[#202D2A]">1. Informational Purpose Only</h2>
              <p className="mt-2">
                Content on this website provides general educational information about dental care
                and does not constitute medical diagnosis, personalised dental advice, or a
                guarantee of clinical outcomes.
              </p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#202D2A]">2. Appointment Enquiries</h2>
              <p className="mt-2">
                Submitting the online booking form sends an appointment enquiry and does not
                automatically confirm an appointment slot. Bookings are confirmed once clinic staff
                contacts you directly.
              </p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#202D2A]">3. Clinical Suitability</h2>
              <p className="mt-2">
                Treatment suitability, timelines, and fees are determined solely by the treating
                dentist after an in-person clinical examination.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
