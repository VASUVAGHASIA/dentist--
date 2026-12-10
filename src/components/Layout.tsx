import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { MobileActionBar } from './MobileActionBar';

interface LayoutProps {
  children: React.ReactNode;
  onBookClick: (treatment?: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, onBookClick }) => {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAF9] text-[#202D2A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-xl focus:bg-[#174F43] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar onBookClick={onBookClick} />

      <main id="main-content" className="flex-1 pb-16 md:pb-0">
        {children}
      </main>

      <div className="pb-16 md:pb-0">
        <Footer />
      </div>

      <MobileActionBar onBookClick={() => onBookClick()} />
    </div>
  );
};
