import React from 'react';
import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { CLINIC_CONFIG } from '../data/clinic';

export const Contact: React.FC = () => {
  const whatsappUrl = `https://wa.me/${CLINIC_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${CLINIC_CONFIG.fullName}, I have a question about visiting your clinic in Ahmedabad.`
  )}`;

  return (
    <section id="contact" className="bg-white py-20 sm:py-24 border-t border-[#DCE6E0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold tracking-[0.18em] text-[#174F43] uppercase">
            Location &amp; Contact
          </span>
          <h2 className="mt-3 text-3xl font-bold text-[#202D2A] sm:text-4xl">
            Visit Dentora Dental Studio in Ahmedabad.
          </h2>
          <p className="mt-4 text-base text-[#737F79]">
            Reach our reception desk for consultations, directions, or scheduling enquiries. Clinic
            contact details below are configurable demo placeholders.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Information Cards */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-[#DCE6E0] bg-[#F8FAF9] p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF5F1] text-[#174F43]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#202D2A]">Clinic Address (Placeholder)</h3>
                  <address className="mt-1.5 not-italic text-sm leading-relaxed text-[#737F79]">
                    {CLINIC_CONFIG.contact.addressLine1}
                    <br />
                    {CLINIC_CONFIG.contact.addressLine2}
                    <br />
                    {CLINIC_CONFIG.contact.addressCityPin}
                  </address>
                </div>
              </div>

              <div className="mt-5 grid gap-4 border-t border-[#DCE6E0] pt-5 sm:grid-cols-2 lg:grid-cols-1">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF5F1] text-[#174F43]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#737F79]">Phone Number</p>
                    <a
                      href={CLINIC_CONFIG.contact.phoneHref}
                      className="text-sm font-bold text-[#202D2A] hover:text-[#174F43]"
                    >
                      {CLINIC_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF5F1] text-[#174F43]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#737F79]">Email Address</p>
                    <a
                      href={`mailto:${CLINIC_CONFIG.contact.email}`}
                      className="text-sm font-bold text-[#202D2A] hover:text-[#174F43] break-all"
                    >
                      {CLINIC_CONFIG.contact.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="rounded-2xl border border-[#DCE6E0] bg-[#EEF5F1]/60 p-6">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-[#174F43]" aria-hidden="true" />
                <h3 className="text-sm font-bold text-[#202D2A]">Opening Hours (Placeholder)</h3>
              </div>
              <dl className="mt-4 space-y-2.5">
                {CLINIC_CONFIG.openingHours.map((row) => (
                  <div
                    key={row.days}
                    className="flex items-center justify-between gap-4 border-b border-[#DCE6E0]/70 pb-2 text-sm last:border-0 last:pb-0"
                  >
                    <dt className="font-medium text-[#202D2A]">{row.days}</dt>
                    <dd className="font-semibold text-[#174F43]">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={CLINIC_CONFIG.contact.googleMapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#174F43] px-5 py-3 text-sm font-semibold text-white hover:bg-[#123F35]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#DCE6E0] bg-white px-5 py-3 text-sm font-semibold text-[#174F43] hover:border-[#83B7A1] hover:bg-[#EEF5F1]/60"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Clinic</span>
              </a>
            </div>
          </div>

          {/* Map Embed Column */}
          <div className="lg:col-span-7">
            <div className="flex h-full min-h-[340px] flex-col overflow-hidden rounded-2xl border border-[#DCE6E0] bg-[#EEF5F1] shadow-card">
              <div className="flex items-center justify-between border-b border-[#DCE6E0] bg-white px-5 py-3">
                <span className="text-xs font-semibold text-[#202D2A]">
                  Ahmedabad Location Map (Demo Coordinates — Replace with Google Maps Embed)
                </span>
                <a
                  href={CLINIC_CONFIG.contact.googleMapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#174F43] underline underline-offset-2"
                >
                  Open in Google Maps
                </a>
              </div>
              <iframe
                title="Dentora Dental Studio Location Map in Ahmedabad"
                src={CLINIC_CONFIG.contact.googleMapsEmbedUrl}
                loading="lazy"
                className="h-full min-h-[320px] w-full flex-1 border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
