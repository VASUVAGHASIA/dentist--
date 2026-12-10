import React, { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { AboutPage } from './pages/AboutPage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
};

const AppShell: React.FC = () => {
  const [preselectedTreatment, setPreselectedTreatment] = useState<string | undefined>(undefined);
  const navigate = useNavigate();
  const location = useLocation();

  const handleBookClick = useCallback(
    (treatment?: string) => {
      if (treatment) {
        setPreselectedTreatment(treatment);
      }
      const bookingEl = document.getElementById('appointment-booking');
      if (bookingEl) {
        bookingEl.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/contact');
        setTimeout(() => {
          document.getElementById('appointment-booking')?.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    },
    [navigate]
  );

  useEffect(() => {
    if (location.pathname === '/contact' && preselectedTreatment) {
      setTimeout(() => {
        document.getElementById('appointment-booking')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [location.pathname, preselectedTreatment]);

  return (
    <Layout onBookClick={handleBookClick}>
      <Routes>
        <Route
          path="/"
          element={
            <Home preselectedTreatment={preselectedTreatment} onBookClick={handleBookClick} />
          }
        />
        <Route path="/about" element={<AboutPage onBookClick={handleBookClick} />} />
        <Route
          path="/treatments"
          element={
            <TreatmentsPage
              preselectedTreatment={preselectedTreatment}
              onBookClick={handleBookClick}
            />
          }
        />
        <Route
          path="/contact"
          element={<ContactPage preselectedTreatment={preselectedTreatment} />}
        />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route
          path="*"
          element={
            <Home preselectedTreatment={preselectedTreatment} onBookClick={handleBookClick} />
          }
        />
      </Routes>
    </Layout>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
