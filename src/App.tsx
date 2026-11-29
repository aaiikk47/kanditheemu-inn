import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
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
  GettingHerePage,
  GroupBookingsPage,
  HouseRulesPage,
  PackagesPage,
  ReviewsPage,
  ThingsToDoPage,
} from './pages/SubPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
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
            <Route path="/rooms/:slug" element={<RoomsPage />} />
            <Route path="/dining" element={<DiningPage />} />
            <Route path="/experiences" element={<ExperiencesPage />} />
            <Route path="/group-bookings" element={<GroupBookingsPage />} />
            <Route path="/packages" element={<PackagesPage />} />
            <Route path="/things-to-do" element={<ThingsToDoPage />} />
            <Route path="/getting-here" element={<GettingHerePage />} />
            <Route path="/about-us" element={<AboutUsPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/house-rules" element={<HouseRulesPage />} />
            <Route path="/book-online" element={<BookOnlinePage />} />
            <Route path="/contact-us" element={<ContactUsPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </div>
        <SiteFooter />
      </div>
    </BrowserRouter>
  );
}
