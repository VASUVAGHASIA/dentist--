import React from 'react';
import { SEO } from '../components/SEO';
import { CLINIC_CONFIG } from '../data/clinic';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Privacy Policy | Dentora Dental Studio"
        description="Privacy Policy template for Dentora Dental Studio appointment enquiries and patient communications."
      />
      <section className="bg-[#F8FAF9] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <span className="rounded-full border border-[#DCE6E0] bg-white px-3 py-1 text-xs font-semibold text-[#174F43]">
            Template Document — Customise Before Launch
          </span>
          <h1 className="mt-4 text-3xl font-bold text-[#202D2A] sm:text-4xl">Privacy Policy</h1>
          <p className="mt-3 text-sm text-[#737F79]">
            Applies to demonstration site for {CLINIC_CONFIG.fullName} ({CLINIC_CONFIG.locationLabel}).
          </p>

          <div className="mt-8 space-y-6 rounded-2xl border border-[#DCE6E0] bg-white p-6 text-sm leading-relaxed text-[#737F79] sm:p-8">
            <div>
              <h2 className="text-lg font-bold text-[#202D2A]">1. Information We Collect</h2>
              <p className="mt-2">
                When you submit an appointment enquiry, we only collect basic scheduling details
                such as your name, mobile number, optional email address, preferred treatment
                category, and preferred date/time. We ask that you do not share sensitive medical
                history or clinical reports through website enquiry forms.
              </p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#202D2A]">2. How Enquiries Are Used</h2>
              <p className="mt-2">
                Information submitted through this website is used strictly to respond to your
                appointment request and coordinate consultation scheduling.
              </p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#202D2A]">3. Data Confidentiality</h2>
              <p className="mt-2">
                Patient enquiry details are never sold or shared for third-party marketing. Before
                going live, the clinic should update this page with its verified data-protection
                contact email and clinical record retention practices.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
