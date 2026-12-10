import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import { DentoraLogo } from './DentoraLogo';
import { CLINIC_CONFIG } from '../data/clinic';
import { TREATMENTS } from '../data/treatments';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#174F43] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Dentora Dental Studio Home">
              <DentoraLogo variant="light" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/80">
              A modern, patient-focused dental studio in Ahmedabad offering thoughtful
              consultations, gentle care, and personalised treatment planning.
            </p>
            <p className="mt-4 text-sm font-semibold text-[#83B7A1]">
              “{CLINIC_CONFIG.footerTagline}”
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={CLINIC_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Dentora Dental Studio on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={CLINIC_CONFIG.contact.googleMapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Dentora Dental Studio on Google Maps"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-[0.16em] text-[#83B7A1] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/treatments" className="hover:text-white transition-colors">
                  Treatments
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Treatments */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.16em] text-[#83B7A1] uppercase">
              Treatments
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              {TREATMENTS.map((t) => (
                <li key={t.id}>
                  <Link
                    to={`/treatments#${t.id}`}
                    className="hover:text-white transition-colors"
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.16em] text-[#83B7A1] uppercase">
              Contact &amp; Hours
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#83B7A1]" aria-hidden="true" />
                <span>
                  {CLINIC_CONFIG.contact.addressLine1}, {CLINIC_CONFIG.contact.addressCityPin}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#83B7A1]" aria-hidden="true" />
                <a href={CLINIC_CONFIG.contact.phoneHref} className="hover:text-white">
                  {CLINIC_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#83B7A1]" aria-hidden="true" />
                <a
                  href={`mailto:${CLINIC_CONFIG.contact.email}`}
                  className="hover:text-white break-all"
                >
                  {CLINIC_CONFIG.contact.email}
                </a>
              </li>
            </ul>

            <div className="mt-5 border-t border-white/15 pt-4 text-xs text-white/75 space-y-1">
              {CLINIC_CONFIG.openingHours.map((row) => (
                <p key={row.days}>
                  <span className="font-semibold text-white">{row.days}:</span> {row.hours}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Demo Note & Bottom Legal Row */}
        <div className="mt-12 border-t border-white/15 pt-6">
          <p className="mb-4 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs text-white/75">
            {CLINIC_CONFIG.demoNotice}
          </p>
          <div className="flex flex-col items-start justify-between gap-4 text-xs text-white/75 sm:flex-row sm:items-center">
            <p>
              &copy; {year} {CLINIC_CONFIG.fullName}. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <Link to="/privacy-policy" className="hover:text-white underline-offset-2 hover:underline">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-white underline-offset-2 hover:underline">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
