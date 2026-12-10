import React from 'react';
import { CLINIC_CONFIG } from '../data/clinic';

interface DentoraLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const DentoraLogo: React.FC<DentoraLogoProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const isLight = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="40"
          height="40"
          rx="11"
          fill={isLight ? '#FFFFFF' : '#174F43'}
          fillOpacity={isLight ? 0.14 : 1}
        />
        {isLight && (
          <rect
            x="0.5"
            y="0.5"
            width="39"
            height="39"
            rx="10.5"
            stroke="#83B7A1"
            strokeOpacity="0.45"
          />
        )}
        <path
          d="M13.2 13.8C13.2 11.4 15.1 9.5 17.5 9.5C18.7 9.5 19.6 10.1 20 10.5C20.4 10.1 21.3 9.5 22.5 9.5C24.9 9.5 26.8 11.4 26.8 13.8C26.8 17.5 24.9 21.8 24.1 26.8C23.8 28.4 22.8 29.5 21.8 29.5C20.9 29.5 20.5 27.6 20 27.6C19.5 27.6 19.1 29.5 18.2 29.5C17.2 29.5 16.2 28.4 15.9 26.8C15.1 21.8 13.2 17.5 13.2 13.8Z"
          stroke="#FFFFFF"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.8 14.3C16.8 15.3 18.4 15.7 20 15.7C21.6 15.7 23.2 15.3 24.2 14.3"
          stroke="#83B7A1"
          strokeWidth="1.85"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-[var(--font-heading)] text-[17px] font-bold tracking-[0.06em] ${
            isLight ? 'text-white' : 'text-[#202D2A]'
          }`}
        >
          {CLINIC_CONFIG.brandName}
        </span>
        <span
          className={`mt-1 text-[9.5px] font-semibold tracking-[0.22em] uppercase ${
            isLight ? 'text-[#83B7A1]' : 'text-[#737F79]'
          }`}
        >
          {CLINIC_CONFIG.brandSubname}
        </span>
      </span>
    </span>
  );
};
