import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Phone, X, Calendar } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { DentoraLogo } from './DentoraLogo';
import { CLINIC_CONFIG } from '../data/clinic';

interface NavbarProps {
  onBookClick: (treatment?: string) => void;
}

interface NavItem {
  label: string;
  to: string;
  sectionId?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/', sectionId: 'home' },
  { label: 'About Us', to: '/about', sectionId: 'about' },
  { label: 'Treatments', to: '/treatments', sectionId: 'treatments' },
  { label: 'Our Doctors', to: '/#our-doctors', sectionId: 'our-doctors' },
  { label: 'Patient Stories', to: '/#patient-stories', sectionId: 'patient-stories' },
  { label: 'Contact', to: '/contact', sectionId: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onBookClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);

      if (location.pathname === '/') {
        const sections = ['home', 'about', 'treatments', 'our-doctors', 'patient-stories', 'contact'];
        const scrollPos = window.scrollY + 140;
        let current = 'home';
        for (const id of sections) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= scrollPos) {
            current = id;
          }
        }
        setActiveSection(current);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (e: React.MouseEvent, item: NavItem) => {
    setMobileOpen(false);

    if (item.to.startsWith('/#')) {
      e.preventDefault();
      const targetId = item.sectionId!;
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (item.to === '/' && location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isItemActive = (item: NavItem) => {
    if (location.pathname === '/') {
      return activeSection === item.sectionId;
    }
    return location.pathname === item.to;
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#DCE6E0] shadow-xs'
          : 'bg-[#F8FAF9]/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          aria-label="Dentora Dental Studio Home"
          className="rounded-lg py-1 transition-opacity hover:opacity-90"
        >
          <DentoraLogo />
        </Link>

        {/* Desktop Centre Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-0.5 xl:gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item);
            return (
              <Link
                key={item.label}
                to={item.to}
                onClick={(e) => handleNavClick(e, item)}
                className={`relative whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] xl:px-3.5 xl:text-sm font-medium transition-colors ${
                  active
                    ? 'text-[#174F43] bg-[#EEF5F1]'
                    : 'text-[#202D2A]/80 hover:text-[#174F43] hover:bg-[#EEF5F1]/60'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-2.5 xl:gap-4 lg:flex shrink-0">
          <a
            href={CLINIC_CONFIG.contact.phoneHref}
            aria-label={`Call ${CLINIC_CONFIG.contact.phoneDisplay}`}
            title={CLINIC_CONFIG.contact.phoneDisplay}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#202D2A] transition-colors hover:text-[#174F43]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EEF5F1] text-[#174F43]">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="hidden whitespace-nowrap xl:inline">
              {CLINIC_CONFIG.contact.phoneDisplay}
            </span>
          </a>

          <button
            type="button"
            onClick={() => onBookClick()}
            className="inline-flex shrink-0 whitespace-nowrap items-center gap-2 rounded-xl bg-[#174F43] px-4 py-2.5 xl:px-5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#123F35] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Book Appointment</span>
          </button>
        </div>

        {/* Tablet/Mobile Right Controls */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <button
            type="button"
            onClick={() => onBookClick()}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[#174F43] px-4 py-2 text-sm font-semibold text-white"
          >
            Book Appointment
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCE6E0] bg-white text-[#202D2A] transition-colors hover:bg-[#EEF5F1]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#DCE6E0] bg-white lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="mx-auto max-w-7xl space-y-1 px-4 py-4">
              {NAV_ITEMS.map((item) => {
                const active = isItemActive(item);
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-base font-medium transition-colors ${
                      active
                        ? 'bg-[#EEF5F1] text-[#174F43] font-semibold'
                        : 'text-[#202D2A] hover:bg-[#F8FAF9]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-3 border-t border-[#DCE6E0] pt-3 space-y-2.5">
                <a
                  href={CLINIC_CONFIG.contact.phoneHref}
                  className="flex min-h-[44px] items-center gap-3 rounded-xl px-4 py-2 text-sm font-medium text-[#202D2A] hover:bg-[#F8FAF9]"
                >
                  <Phone className="h-4 w-4 text-[#174F43]" aria-hidden="true" />
                  <span>{CLINIC_CONFIG.contact.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookClick();
                  }}
                  className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#174F43] px-5 py-3 text-sm font-semibold text-white"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book Appointment</span>
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
