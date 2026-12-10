import React from 'react';
import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_CONFIG } from '../data/clinic';

interface MobileActionBarProps {
  onBookClick: () => void;
}

export const MobileActionBar: React.FC<MobileActionBarProps> = ({ onBookClick }) => {
  const whatsappUrl = `https://wa.me/${CLINIC_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    'Hello Dentora Dental Studio, I would like to enquire about booking a dental consultation.'
  )}`;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 border-t border-[#DCE6E0] bg-white/95 backdrop-blur-md px-3 py-2 shadow-[0_-8px_24px_rgba(23,79,67,0.08)] md:hidden"
      role="region"
      aria-label="Quick clinic actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={CLINIC_CONFIG.contact.phoneHref}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#DCE6E0] bg-[#F8FAF9] px-2 text-xs font-semibold text-[#202D2A] active:bg-[#EEF5F1]"
        >
          <Phone className="h-3.5 w-3.5 text-[#174F43]" aria-hidden="true" />
          <span>Call Clinic</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#83B7A1]/50 bg-[#EEF5F1] px-2 text-xs font-semibold text-[#174F43] active:bg-[#DCE6E0]"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={onBookClick}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#174F43] px-2 text-xs font-semibold text-white active:bg-[#123F35]"
        >
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Book</span>
        </button>
      </div>
    </div>
  );
};
