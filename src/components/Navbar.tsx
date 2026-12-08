import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Globe,
  Menu,
  Search,
  Sprout,
  X,
} from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { SEED_CATALOGUE_CATEGORIES } from '../data/seedCatalogueCategories';
import { useLang } from '../hooks/useLang';

export const Navbar: React.FC<{ onOpenSearch: () => void }> = ({ onOpenSearch }) => {
  const { lang, t, pick, toggleLang } = useLang();
  const { state } = useAppData();
  const location = useLocation();

  const [mobileOpenForPath, setMobileOpenForPath] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const mobileOpen = mobileOpenForPath === location.pathname;
  const setMobileOpen = (open: boolean | ((prev: boolean) => boolean)) => {
    const next = typeof open === 'function' ? open(mobileOpen) : open;
    setMobileOpenForPath(next ? location.pathname : null);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const popularCrops = state.crops.filter((c) => c.isPopularHome).slice(0, 8);
  const isHome = location.pathname === '/';

  const navLinkClass = (path: string) =>
    `px-2 2xl:px-2.5 py-1.5 rounded-full text-[11.5px] 2xl:text-[12.5px] font-semibold transition-all whitespace-nowrap shrink-0 ${
      location.pathname === path
        ? 'bg-[#056035] text-white shadow-xs'
        : 'text-[#2B2B2B] hover:text-[#056035] hover:bg-black/5'
    }`;

  const isCropProtectionActive = ['/insecticides', '/fungicides', '/herbicides', '/biopesticides', '/diseases'].includes(
    location.pathname
  );
  const isNutritionCareActive = [
    '/pgr',
    '/micronutrients',
    '/soil-conditioners',
    '/seed-treatment',
    '/spray-adjuvants',
  ].includes(location.pathname);

  const groupLinkClass = (active: boolean) =>
    `px-2 2xl:px-2.5 py-1.5 rounded-full text-[11.5px] 2xl:text-[12.5px] font-semibold transition-all whitespace-nowrap shrink-0 inline-flex items-center gap-1 ${
      active
        ? 'bg-[#056035] text-white shadow-xs'
        : 'text-[#2B2B2B] hover:text-[#056035] hover:bg-black/5'
    }`;

  return (
    <header
      className={`${
        isHome ? 'fixed' : 'sticky'
      } top-0 left-0 right-0 z-40 flex justify-center pt-3 sm:pt-4 px-3 sm:px-6 lg:px-8 pointer-events-none transition-all duration-300`}
    >
      <div
        className={`pointer-events-auto w-full max-w-7xl transition-all duration-300 ${
          scrolled || !isHome
            ? 'rounded-full bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-[#E5E5E5] py-2.5 px-4 sm:px-6'
            : 'rounded-full bg-transparent border border-transparent py-2.5 px-1 sm:px-2'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
            {/* Left Zone: Brand Logo + Divider + Locale Pill */}
          <div className="flex items-center gap-2 shrink-0">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#056035] text-white shadow-sm group-hover:scale-105 transition-transform">
                <Sprout className="h-4.5 w-4.5 text-[#F59E0B]" />
              </div>
              <div className="leading-none flex items-center gap-1">
                <span className="font-display text-xs sm:text-sm font-extrabold tracking-tight text-[#2B2B2B]">
                  {lang === 'hi' ? 'हिन्दुस्तान बीज' : 'HINDUSTAN BIJ'}
                </span>
                <span className="hidden 2xl:inline font-display text-xs sm:text-sm font-extrabold tracking-tight text-[#056035]">
                  {lang === 'hi' ? 'भंडार' : 'BHANDAR'}
                </span>
              </div>
            </Link>

            <span className="hidden sm:inline-block h-5 w-px bg-[#E0E0E0]" />

            {/* Language Pill Switcher */}
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#E0E0E0] bg-white/90 px-2.5 text-xs font-bold text-[#2B2B2B] shadow-2xs hover:border-[#056035] hover:text-[#056035] transition-colors cursor-pointer"
              title="Switch Language (हिन्दी / English)"
            >
              <Globe className="h-3.5 w-3.5 text-[#056035]" />
              <span>{lang === 'hi' ? 'HI ▾ EN' : 'EN ▾ HI'}</span>
            </button>
          </div>

          {/* Center Zone: Header Navigation Links */}
          <nav
            className="hidden xl:flex items-center gap-0.5 rounded-full bg-white/85 backdrop-blur-md border border-[#E5E5E5]/80 px-2 py-1 shadow-xs"
            aria-label="Primary Navigation"
          >
            <Link to="/" className={navLinkClass('/')}>
              {t('nav.home')}
            </Link>

            {/* Seeds Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('seeds')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link to="/seeds" className={`${navLinkClass('/seeds')} inline-flex items-center gap-1`}>
                <span>{t('nav.seeds')}</span>
                <ChevronDown className="h-3 w-3 opacity-70" />
              </Link>
              {openDropdown === 'seeds' && (
                <div className="absolute left-0 top-full pt-2 w-80 z-50">
                  <div className="rounded-3xl border border-[#E5E5E5] bg-white p-2.5 shadow-xl max-h-[70vh] overflow-y-auto">
                    <Link
                      to="/seeds"
                      onClick={() => setOpenDropdown(null)}
                      className={`block rounded-2xl px-3.5 py-2 text-xs font-bold transition-colors ${
                        location.pathname === '/seeds' && !location.search
                          ? 'bg-[#056035] text-white'
                          : 'bg-[#EAF5ED] text-[#056035] hover:bg-[#056035] hover:text-white'
                      }`}
                    >
                      {t('seedsPage.viewAllSeeds')}
                    </Link>
                    <div className="my-1.5 border-t border-[#F0F0F0]" />
                    <div className="grid grid-cols-1 gap-0.5">
                      {SEED_CATALOGUE_CATEGORIES.map((cat) => {
                        const isCatActive =
                          location.pathname === '/seeds' &&
                          new URLSearchParams(location.search).get('category') === cat.id;
                        return (
                          <Link
                            key={cat.id}
                            to={`/seeds?category=${cat.id}`}
                            onClick={() => setOpenDropdown(null)}
                            className={`block rounded-2xl px-3.5 py-1.5 text-xs transition-colors ${
                              isCatActive
                                ? 'bg-[#EAF5ED] font-bold text-[#056035]'
                                : 'font-medium text-[#2B2B2B] hover:bg-[#EAF5ED] hover:text-[#056035]'
                            }`}
                          >
                            {pick(cat.name)}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link to="/fertilizers" className={navLinkClass('/fertilizers')}>
              {t('nav.fertilizers')}
            </Link>

            {/* Pesticides & Agro Inputs Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('care')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                to="/products"
                className={groupLinkClass(isCropProtectionActive || isNutritionCareActive || location.pathname === '/products')}
              >
                <span>{lang === 'hi' ? 'कीटनाशक व दवाइयां' : 'Pesticides'}</span>
                <ChevronDown className="h-3 w-3 opacity-70" />
              </Link>
              {openDropdown === 'care' && (
                <div className="absolute left-0 top-full pt-2 w-64 z-50">
                  <div className="rounded-3xl border border-[#E5E5E5] bg-white p-2.5 shadow-xl space-y-0.5">
                    <Link to="/products" onClick={() => setOpenDropdown(null)} className="block rounded-2xl px-3.5 py-2 text-xs font-bold bg-[#EAF5ED] text-[#056035] hover:bg-[#056035] hover:text-white">
                      {t('agriCatalogue.allSectionsTitle')}
                    </Link>
                    <div className="my-1 border-t border-[#F0F0F0]" />
                    <Link to="/insecticides" onClick={() => setOpenDropdown(null)} className="block rounded-2xl px-3.5 py-1.5 text-xs font-bold text-[#056035] hover:bg-[#EAF5ED]">
                      {t('nav.insecticides')}
                    </Link>
                    <Link to="/fungicides" onClick={() => setOpenDropdown(null)} className="block rounded-2xl px-3.5 py-1.5 text-xs font-bold text-[#056035] hover:bg-[#EAF5ED]">
                      {t('nav.fungicides')}
                    </Link>
                    <Link to="/herbicides" onClick={() => setOpenDropdown(null)} className="block rounded-2xl px-3.5 py-1.5 text-xs font-bold text-[#056035] hover:bg-[#EAF5ED]">
                      {t('nav.herbicides')}
                    </Link>
                    <Link to="/pgr" onClick={() => setOpenDropdown(null)} className="block rounded-2xl px-3.5 py-1.5 text-xs font-bold text-[#056035] hover:bg-[#EAF5ED]">
                      {t('nav.pgr')}
                    </Link>
                    <Link to="/micronutrients" onClick={() => setOpenDropdown(null)} className="block rounded-2xl px-3.5 py-1.5 text-xs font-medium text-[#2B2B2B] hover:bg-[#EAF5ED]">
                      {t('nav.micronutrients')}
                    </Link>
                    <Link to="/biopesticides" onClick={() => setOpenDropdown(null)} className="block rounded-2xl px-3.5 py-1.5 text-xs font-medium text-[#2B2B2B] hover:bg-[#EAF5ED]">
                      {t('nav.biopesticides')}
                    </Link>
                    <Link to="/soil-conditioners" onClick={() => setOpenDropdown(null)} className="block rounded-2xl px-3.5 py-1.5 text-xs font-medium text-[#2B2B2B] hover:bg-[#EAF5ED]">
                      {t('nav.soilConditioners')}
                    </Link>
                    <Link to="/seed-treatment" onClick={() => setOpenDropdown(null)} className="block rounded-2xl px-3.5 py-1.5 text-xs font-medium text-[#2B2B2B] hover:bg-[#EAF5ED]">
                      {t('nav.seedTreatment')}
                    </Link>
                    <Link to="/spray-adjuvants" onClick={() => setOpenDropdown(null)} className="block rounded-2xl px-3.5 py-1.5 text-xs font-medium text-[#2B2B2B] hover:bg-[#EAF5ED]">
                      {t('nav.sprayAdjuvants')}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link to="/organic" className={navLinkClass('/organic')}>
              {lang === 'hi' ? 'जैविक उत्पाद' : 'Organic Products'}
            </Link>

            {/* Crop Guide Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('crops')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link to="/crops" className={`${navLinkClass('/crops')} inline-flex items-center gap-1`}>
                <span>{t('nav.crops')}</span>
                <ChevronDown className="h-3 w-3 opacity-70" />
              </Link>
              {openDropdown === 'crops' && (
                <div className="absolute left-0 top-full pt-2 w-72 z-50">
                  <div className="rounded-3xl border border-[#E5E5E5] bg-white p-3 shadow-xl">
                    <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#4F4F4F]">
                      {t('nav.popularCrops')}
                    </div>
                    <div className="grid grid-cols-2 gap-1 mt-1">
                      {popularCrops.map((crop) => (
                        <Link
                          key={crop.id}
                          to={`/crops/${crop.slug}`}
                          onClick={() => setOpenDropdown(null)}
                          className="rounded-xl px-2.5 py-1.5 text-xs font-medium text-[#2B2B2B] hover:bg-[#EAF5ED] hover:text-[#056035] truncate"
                        >
                          {pick(crop.name)}
                        </Link>
                      ))}
                    </div>
                    <div className="mt-2 pt-2 border-t border-[#F0F0F0] grid grid-cols-2 gap-1.5">
                      <Link
                        to="/crops"
                        onClick={() => setOpenDropdown(null)}
                        className="block rounded-full bg-[#056035] px-3 py-2 text-center text-[11px] font-bold text-white hover:bg-[#064B2E]"
                      >
                        {t('nav.allCrops')}
                      </Link>
                      <Link
                        to="/calendar"
                        onClick={() => setOpenDropdown(null)}
                        className="block rounded-full border border-[#DCEAD9] bg-[#FAF8F3] px-3 py-2 text-center text-[11px] font-bold text-[#056035] hover:bg-[#EAF5ED]"
                      >
                        {t('nav.calendar')}
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link to="/diseases" className={navLinkClass('/diseases')}>
              {t('nav.diseases')}
            </Link>

            <Link to="/about" className={navLinkClass('/about')}>
              {t('nav.about')}
            </Link>
          </nav>

          {/* Right Zone: Search Pill + Mobile Hamburger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={t('common.search')}
              className="inline-flex h-9 w-9 sm:w-auto sm:px-4 items-center justify-center gap-1.5 rounded-full border border-[#E0E0E0] bg-white/95 text-xs font-bold text-[#2B2B2B] hover:border-[#056035] hover:text-[#056035] transition-colors cursor-pointer"
            >
              <Search className="h-4 w-4 text-[#056035]" />
              <span className="hidden md:inline">{t('common.search')}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="xl:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E0E0E0] bg-white text-[#2B2B2B] shadow-2xs cursor-pointer"
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden mt-3 rounded-3xl border border-[#E5E5E5] bg-white p-4 shadow-2xl max-h-[78vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { to: '/', label: t('nav.home') },
                { to: '/products', label: t('agriCatalogue.allSectionsTitle') },
                { to: '/seeds', label: t('nav.seeds') },
                { to: '/fertilizers', label: t('nav.fertilizers') },
                { to: '/insecticides', label: t('nav.insecticides') },
                { to: '/fungicides', label: t('nav.fungicides') },
                { to: '/herbicides', label: t('nav.herbicides') },
                { to: '/pgr', label: t('nav.pgr') },
                { to: '/micronutrients', label: t('nav.micronutrients') },
                { to: '/biopesticides', label: t('nav.biopesticides') },
                { to: '/organic', label: lang === 'hi' ? 'जैविक उत्पाद' : 'Organic Products' },
                { to: '/crops', label: t('nav.crops') },
                { to: '/diseases', label: t('nav.diseases') },
                { to: '/calendar', label: t('nav.calendar') },
                { to: '/tips', label: t('nav.tips') },
                { to: '/about', label: t('nav.about') },
                { to: '/contact', label: t('nav.contact') },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-2xl px-3 py-2.5 text-xs font-semibold ${
                    location.pathname === item.to
                      ? 'bg-[#056035] text-white'
                      : 'bg-[#FAF8F3] text-[#2B2B2B] hover:bg-[#EAF5ED]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
