import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HomePage } from './pages/HomePage';
import { RoomsPage } from './pages/RoomsPage';
import {
  AboutUsPage,
  BookOnlinePage,
  ContactUsPage,
  DiningPage,
  ExperiencesPage,
  PackagesPage,
  ThingsToDoPage,
} from './pages/SubPages';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#F6F3EC] text-[#252320]">
        <SiteHeader />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/our-rooms" element={<RoomsPage />} />
            <Route path="/dining" element={<DiningPage />} />
            <Route path="/packages" element={<PackagesPage />} />
            <Route path="/experiences" element={<ExperiencesPage />} />
            <Route path="/about-us" element={<AboutUsPage />} />
            <Route path="/things-to-do" element={<ThingsToDoPage />} />
            <Route path="/contact-us" element={<ContactUsPage />} />
            <Route path="/book-online" element={<BookOnlinePage />} />

            {/* Clean redirects from older nested routes */}
            <Route path="/house-rules" element={<Navigate to="/our-rooms#house-rules" replace />} />
            <Route path="/rooms/:slug" element={<Navigate to="/our-rooms" replace />} />
            <Route path="/group-bookings" element={<Navigate to="/packages" replace />} />
            <Route path="/reviews" element={<Navigate to="/about-us" replace />} />
            <Route path="/getting-here" element={<Navigate to="/things-to-do" replace />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </div>
        <SiteFooter />
      </div>
    </BrowserRouter>
  );
}
