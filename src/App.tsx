import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SearchModal } from './components/SearchModal';
import { WhatsAppModal } from './components/WhatsAppModal';
import { AppDataProvider, useAppData } from './context/AppDataContext';
import { WhatsAppProvider } from './context/WhatsAppContext';
import { useLang } from './hooks/useLang';
import { HomePage } from './pages/HomePage';

const SeedsPage = lazy(() => import('./pages/SeedsPage').then((m) => ({ default: m.SeedsPage })));
const SeedDetailPage = lazy(() => import('./pages/SeedDetailPage').then((m) => ({ default: m.SeedDetailPage })));
const CropsListPage = lazy(() => import('./pages/CropsListPage').then((m) => ({ default: m.CropsListPage })));
const CropDetailPage = lazy(() => import('./pages/CropDetailPage').then((m) => ({ default: m.CropDetailPage })));
const AgriSectionPage = lazy(() => import('./pages/AgriSectionPage').then((m) => ({ default: m.AgriSectionPage })));
const AgriProductDetailPage = lazy(() => import('./pages/AgriProductDetailPage').then((m) => ({ default: m.AgriProductDetailPage })));
const MedicinesPage = lazy(() => import('./pages/MedicinesPage').then((m) => ({ default: m.MedicinesPage })));
const DiseasesPage = lazy(() => import('./pages/DiseasesPage').then((m) => ({ default: m.DiseasesPage })));
const OrganicPage = lazy(() => import('./pages/OrganicPage').then((m) => ({ default: m.OrganicPage })));
const TipsPage = lazy(() => import('./pages/TipsPage').then((m) => ({ default: m.TipsPage })));
const CalendarPage = lazy(() => import('./pages/CalendarPage').then((m) => ({ default: m.CalendarPage })));
const AboutPage = lazy(() => import('./pages/AboutContactLegalPages').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/AboutContactLegalPages').then((m) => ({ default: m.ContactPage })));
const LegalPage = lazy(() => import('./pages/AboutContactLegalPages').then((m) => ({ default: m.LegalPage })));
const CataloguePage = lazy(() => import('./pages/CataloguePage').then((m) => ({ default: m.CataloguePage })));

const ScrollAndSeoManager: React.FC = () => {
  const { pathname, hash, search } = useLocation();
  const { state } = useAppData();
  const { pick } = useLang();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash, search]);

  useEffect(() => {
    document.title = pick(state.settings.seo.homeTitle);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', pick(state.settings.seo.homeDescription));
    }
  }, [state.settings.seo, pick]);

  return null;
};

const PageLoader: React.FC = () => {
  const { t } = useLang();
  return (
    <div className="flex min-h-[50vh] items-center justify-center text-sm font-medium text-[#237A43]">
      {t('common.loading')}
    </div>
  );
};

const AppShell: React.FC = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFCF8] text-[#17251B]">
      <ScrollAndSeoManager />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<CataloguePage />} />
            <Route path="/seeds" element={<SeedsPage />} />
            <Route path="/seeds/:slug" element={<SeedDetailPage />} />
            <Route path="/crops" element={<CropsListPage />} />
            <Route path="/crops/:slug" element={<CropDetailPage />} />
            <Route path="/fertilizers" element={<AgriSectionPage sectionId="fertilizers" />} />
            <Route path="/biofertilizers" element={<AgriSectionPage sectionId="fertilizers" />} />
            <Route path="/insecticides" element={<AgriSectionPage sectionId="insecticides" />} />
            <Route path="/fungicides" element={<AgriSectionPage sectionId="fungicides" />} />
            <Route path="/herbicides" element={<AgriSectionPage sectionId="herbicides" />} />
            <Route path="/pgr" element={<AgriSectionPage sectionId="pgr" />} />
            <Route path="/plant-growth-regulators" element={<AgriSectionPage sectionId="pgr" />} />
            <Route path="/micronutrients" element={<AgriSectionPage sectionId="micronutrients" />} />
            <Route path="/biopesticides" element={<AgriSectionPage sectionId="biopesticides" />} />
            <Route path="/soil-conditioners" element={<AgriSectionPage sectionId="soil-conditioners" />} />
            <Route path="/seed-treatment" element={<AgriSectionPage sectionId="seed-treatment" />} />
            <Route path="/spray-adjuvants" element={<AgriSectionPage sectionId="spray-adjuvants" />} />
            <Route path="/product/:slug" element={<AgriProductDetailPage />} />
            <Route path="/medicines" element={<MedicinesPage />} />
            <Route path="/diseases" element={<DiseasesPage />} />
            <Route path="/diseases/:slug" element={<DiseasesPage />} />
            <Route path="/organic" element={<OrganicPage />} />
            <Route path="/organic/:slug" element={<OrganicPage />} />
            <Route path="/tips" element={<TipsPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<LegalPage mode="privacy" />} />
            <Route path="/terms" element={<LegalPage mode="terms" />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <WhatsAppModal />
    </div>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <AppDataProvider>
        <WhatsAppProvider>
          <AppShell />
        </WhatsAppProvider>
      </AppDataProvider>
    </BrowserRouter>
  );
}

export default App;
