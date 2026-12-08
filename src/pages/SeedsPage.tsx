import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpDown,
  Building2,
  IndianRupee,
  Info,
  Layers,
  LayoutGrid,
  PackageCheck,
  Search,
  Sprout,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useAppData } from '../context/AppDataContext';
import {
  PRICE_ESTIMATE_NOTICE,
  formatInr,
  getSeedCommercialInfo,
  matchesPackCategory,
  matchesPriceRange,
  type PackSizeFilter,
  type PriceRangeFilter,
  type ProductSortOption,
} from '../data/productPricingCatalog';
import { SEED_CATALOGUE } from '../data/seedCatalogueData';
import { SEED_CATALOGUE_CATEGORIES } from '../data/seedCatalogueCategories';
import { useLang } from '../hooks/useLang';
import type { CatalogueCategoryId, SeedCatalogueEntry, SeedVarietyType } from '../types/agriculture';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const SeedCatalogueCard: React.FC<{ seed: SeedCatalogueEntry }> = ({ seed }) => {
  const { t, pick } = useLang();
  const [packIdx, setPackIdx] = useState(0);
  const seedTitle = pick(seed.name);
  const commercial = useMemo(() => getSeedCommercialInfo(seed), [seed]);
  const activePack = commercial.packVariants[packIdx] ?? commercial.packVariants[0];

  return (
    <div className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-[#E5E5E5] bg-white p-2.5 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#056035]/50 hover:shadow-xl">
      <Link to={`/seeds/${seed.slug}`} className="relative aspect-[3/2] overflow-hidden rounded-[1.25rem] bg-[#F9F6EE]">
        <img
          src={seed.image}
          alt={pick(seed.altText)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute left-2.5 top-2.5 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-[#056035] shadow-2xs backdrop-blur-sm">
            {seed.season === 'perennial' ? t('seedsPage.perennial') : t(`common.${seed.season}`)}
          </span>
          <span className="rounded-full bg-[#2B2B2B]/80 px-2.5 py-0.5 text-[10px] font-bold text-[#F59E0B] backdrop-blur-sm">
            {t(`seedsPage.types.${seed.varietyType}`)}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-3.5 pt-4">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#056035]">
          <Building2 className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{pick(commercial.brand)}</span>
        </div>

        <Link to={`/seeds/${seed.slug}`} className="mt-1">
          <h3 className="font-display text-base font-bold text-[#2B2B2B] group-hover:text-[#056035] transition-colors leading-snug">
            {seedTitle}
          </h3>
        </Link>
        <p className="text-[11px] italic text-[#4F4F4F] mt-0.5">{seed.scientificName}</p>
        <p className="mt-2 flex-1 text-xs leading-relaxed text-[#4F4F4F] line-clamp-2">
          {pick(seed.shortSummary)}
        </p>

        <div className="mt-3 pt-2.5 border-t border-[#F0F0F0] flex items-center justify-between gap-2">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#68766B]">
              {t('common.estPriceShort')}
            </div>
            <div className="flex items-center gap-0.5 font-display text-base font-extrabold text-[#056035]">
              <IndianRupee className="h-3.5 w-3.5 shrink-0" />
              <span>{activePack ? formatInr(activePack.estimatedInr).replace('₹', '') : '—'}</span>
            </div>
          </div>
          {activePack && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F3] border border-[#E5E5E5] px-2.5 py-1 text-[11px] font-bold text-[#2B2B2B]">
              <PackageCheck className="h-3 w-3 text-[#056035]" />
              {activePack.size}
            </span>
          )}
        </div>

        {commercial.packVariants.length > 1 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {commercial.packVariants.map((pv, idx) => (
              <button
                key={pv.size}
                type="button"
                onClick={() => setPackIdx(idx)}
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold transition-colors cursor-pointer ${
                  idx === packIdx
                    ? 'bg-[#056035] text-white'
                    : 'border border-[#E0E0E0] bg-[#FAF8F3] text-[#4F4F4F] hover:border-[#056035]'
                }`}
              >
                {pv.size}
              </button>
            ))}
          </div>
        )}

        <div className="mt-3.5 pt-2.5 border-t border-[#F0F0F0]">
          <Link
            to={`/seeds/${seed.slug}`}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#056035] px-4 py-2 text-xs font-bold text-white hover:bg-[#064B2E] transition-colors"
          >
            <span>{t('common.viewDetails')}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export const SeedsPage: React.FC = () => {
  const { state } = useAppData();
  const { lang, t, pick } = useLang();
  const [searchParams, setSearchParams] = useSearchParams();

  // Derive active category directly from URL searchParams so Navbar dropdown clicks always take effect immediately
  const rawCat = searchParams.get('category') || 'all';
  const selectedCat: CatalogueCategoryId | 'all' =
    rawCat === 'cereal' ? 'cereals' : (rawCat as CatalogueCategoryId | 'all');

  const [seasonFilter, setSeasonFilter] = useState<'all' | 'kharif' | 'rabi' | 'zaid' | 'perennial'>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | SeedVarietyType>('all');
  const [brandFilter, setBrandFilter] = useState<string>('all');
  const [priceFilter, setPriceFilter] = useState<PriceRangeFilter>('all');
  const [packFilter, setPackFilter] = useState<PackSizeFilter>('all');
  const [sortBy, setSortBy] = useState<ProductSortOption>('default');
  const [letterState, setLetterState] = useState<{ cat: string; letter: string }>({ cat: selectedCat, letter: 'ALL' });
  const letterFilter = letterState.cat === selectedCat ? letterState.letter : 'ALL';
  const setLetterFilter = (letter: string) => setLetterState({ cat: selectedCat, letter });
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [viewMode, setViewMode] = useState<'sections' | 'az'>('sections');
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});

  const allSeeds = useMemo(() => {
    const base = [...SEED_CATALOGUE, ...state.customSeeds];
    return base.sort((a, b) => a.name.en.localeCompare(b.name.en));
  }, [state.customSeeds]);

  const availableSeedBrands = useMemo(() => {
    const map = new Map<string, string>();
    for (const s of allSeeds) {
      const info = getSeedCommercialInfo(s);
      map.set(info.brand.en, pick(info.brand));
    }
    return Array.from(map.entries()).sort((a, b) => a[1].localeCompare(b[1]));
  }, [allSeeds, pick]);

  const handleCatSelect = (cat: CatalogueCategoryId | 'all') => {
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') {
      next.delete('category');
    } else {
      next.set('category', cat);
    }
    setSearchParams(next);
  };

  const filteredSeeds = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = allSeeds.filter((s) => {
      const catOk = selectedCat === 'all' || s.category === selectedCat;
      const seasonOk = seasonFilter === 'all' || s.season === seasonFilter;
      const typeOk = typeFilter === 'all' || s.varietyType === typeFilter;
      const letterOk =
        letterFilter === 'ALL' || s.name.en.toUpperCase().startsWith(letterFilter);

      const info = getSeedCommercialInfo(s);
      const minInr = Math.min(...info.packVariants.map((v) => v.estimatedInr));

      const brandOk = brandFilter === 'all' || info.brand.en === brandFilter;
      const priceOk = matchesPriceRange(minInr, priceFilter);
      const packOk = matchesPackCategory(info.packVariants, packFilter);

      const qOk =
        !q ||
        s.name.hi.toLowerCase().includes(q) ||
        s.name.en.toLowerCase().includes(q) ||
        info.brand.en.toLowerCase().includes(q) ||
        info.brand.hi.toLowerCase().includes(q) ||
        s.scientificName.toLowerCase().includes(q) ||
        s.shortSummary.hi.toLowerCase().includes(q) ||
        s.shortSummary.en.toLowerCase().includes(q) ||
        s.popularVarieties.some((v) => v.toLowerCase().includes(q));
      return catOk && seasonOk && typeOk && letterOk && brandOk && priceOk && packOk && qOk;
    });

    if (sortBy === 'default') return list;
    return [...list].sort((a, b) => {
      const aInfo = getSeedCommercialInfo(a);
      const bInfo = getSeedCommercialInfo(b);
      const aMin = Math.min(...aInfo.packVariants.map((v) => v.estimatedInr));
      const bMin = Math.min(...bInfo.packVariants.map((v) => v.estimatedInr));
      if (sortBy === 'price-asc') return aMin - bMin;
      if (sortBy === 'price-desc') return bMin - aMin;
      const aName = lang === 'hi' ? a.name.hi : a.name.en;
      const bName = lang === 'hi' ? b.name.hi : b.name.en;
      if (sortBy === 'name-desc') return bName.localeCompare(aName);
      return aName.localeCompare(bName);
    });
  }, [
    allSeeds,
    selectedCat,
    seasonFilter,
    typeFilter,
    brandFilter,
    priceFilter,
    packFilter,
    sortBy,
    letterFilter,
    query,
    lang,
  ]);

  const activeLetters = useMemo(() => {
    const set = new Set<string>();
    for (const s of allSeeds) {
      const ch = s.name.en.charAt(0).toUpperCase();
      if (ch >= 'A' && ch <= 'Z') set.add(ch);
    }
    return set;
  }, [allSeeds]);

  const forceFlatAz =
    viewMode === 'az' ||
    letterFilter !== 'ALL' ||
    query.trim().length > 0 ||
    seasonFilter !== 'all' ||
    typeFilter !== 'all' ||
    brandFilter !== 'all' ||
    priceFilter !== 'all' ||
    packFilter !== 'all' ||
    sortBy !== 'default';

  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      {/* Header & Search/Filter Controls */}
      <section className="bg-white border-b border-[#ECECEC] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF5E9] px-3.5 py-1 text-xs font-bold text-[#056035]">
                <Sprout className="h-3.5 w-3.5 text-[#056035]" />
                <span>
                  {t('seedsPage.totalSeedsCount')}: {allSeeds.length} • {SEED_CATALOGUE_CATEGORIES.length}{' '}
                  {t('seedsPage.categoriesTitle')}
                </span>
              </div>
              <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#2B2B2B]">
                {t('seedsPage.title')}
              </h1>
              <p className="mt-2 max-w-3xl text-sm sm:text-base text-[#4F4F4F]">
                {t('seedsPage.subtitle')}
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-[#E0E0E0] bg-[#FAF8F3] p-1">
              <button
                type="button"
                onClick={() => setViewMode('sections')}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  viewMode === 'sections' && !forceFlatAz
                    ? 'bg-[#056035] text-white'
                    : 'text-[#2B2B2B] hover:text-[#056035]'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>{t('seedsPage.sectionView')}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('az')}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  forceFlatAz ? 'bg-[#056035] text-white' : 'text-[#2B2B2B] hover:text-[#056035]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>{t('seedsPage.azGridView')}</span>
              </button>
            </div>
          </div>

          {/* Search & Dropdown Filters */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4F4F4F]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('seedsPage.searchPlaceholder')}
                className="w-full rounded-full border border-[#E0E0E0] bg-[#FAF8F3] py-2.5 pl-10 pr-4 text-sm text-[#2B2B2B] focus:border-[#056035] focus:bg-white focus:outline-none"
              />
            </div>

            <select
              value={selectedCat}
              onChange={(e) => handleCatSelect(e.target.value as CatalogueCategoryId | 'all')}
              className="rounded-full border border-[#E0E0E0] bg-[#FAF8F3] px-4 py-2.5 text-xs font-bold text-[#2B2B2B] focus:border-[#056035] focus:outline-none"
            >
              <option value="all">{t('nav.allCategories')} ({SEED_CATALOGUE_CATEGORIES.length})</option>
              {SEED_CATALOGUE_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {pick(cat.name)}
                </option>
              ))}
            </select>

            <select
              value={seasonFilter}
              onChange={(e) =>
                setSeasonFilter(e.target.value as 'all' | 'kharif' | 'rabi' | 'zaid' | 'perennial')
              }
              className="rounded-full border border-[#E0E0E0] bg-[#FAF8F3] px-4 py-2.5 text-xs font-bold text-[#2B2B2B] focus:border-[#056035] focus:outline-none"
            >
              <option value="all">{t('seedsPage.seasonFilter')}: {t('common.all')}</option>
              <option value="kharif">{t('common.kharif')}</option>
              <option value="rabi">{t('common.rabi')}</option>
              <option value="zaid">{t('common.zaid')}</option>
              <option value="perennial">{t('seedsPage.perennial')}</option>
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as 'all' | SeedVarietyType)}
              className="rounded-full border border-[#E0E0E0] bg-[#FAF8F3] px-4 py-2.5 text-xs font-bold text-[#2B2B2B] focus:border-[#056035] focus:outline-none"
            >
              <option value="all">{t('seedsPage.typeFilter')}: {t('seedsPage.types.all')}</option>
              <option value="traditional">{t('seedsPage.types.traditional')}</option>
              <option value="hybrid">{t('seedsPage.types.hybrid')}</option>
              <option value="organic">{t('seedsPage.types.organic')}</option>
            </select>
          </div>

          {/* Row 2: Brand, Price Range, Pack Size & Sorting */}
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="relative">
              <Building2 className="h-4 w-4 text-[#056035] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={brandFilter}
                onChange={(e) => setBrandFilter(e.target.value)}
                aria-label={t('agriCatalogue.allBrands')}
                className="w-full appearance-none rounded-full border border-[#E0E0E0] bg-[#FAF8F3] pl-10 pr-8 py-2.5 text-xs font-bold text-[#2B2B2B] focus:border-[#056035] focus:outline-none cursor-pointer"
              >
                <option value="all">{t('agriCatalogue.allBrands')}</option>
                {availableSeedBrands.map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <IndianRupee className="h-4 w-4 text-[#056035] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value as PriceRangeFilter)}
                aria-label={t('agriCatalogue.allPrices')}
                className="w-full appearance-none rounded-full border border-[#E0E0E0] bg-[#FAF8F3] pl-10 pr-8 py-2.5 text-xs font-bold text-[#2B2B2B] focus:border-[#056035] focus:outline-none cursor-pointer"
              >
                <option value="all">{t('agriCatalogue.allPrices')}</option>
                <option value="under-300">{t('agriCatalogue.priceUnder300')}</option>
                <option value="300-800">{t('agriCatalogue.price300to800')}</option>
                <option value="800-1500">{t('agriCatalogue.price800to1500')}</option>
                <option value="above-1500">{t('agriCatalogue.priceAbove1500')}</option>
              </select>
            </div>

            <div className="relative">
              <PackageCheck className="h-4 w-4 text-[#056035] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={packFilter}
                onChange={(e) => setPackFilter(e.target.value as PackSizeFilter)}
                aria-label={t('agriCatalogue.allSizes')}
                className="w-full appearance-none rounded-full border border-[#E0E0E0] bg-[#FAF8F3] pl-10 pr-8 py-2.5 text-xs font-bold text-[#2B2B2B] focus:border-[#056035] focus:outline-none cursor-pointer"
              >
                <option value="all">{t('agriCatalogue.allSizes')}</option>
                <option value="small">{t('agriCatalogue.sizeSmall')}</option>
                <option value="medium">{t('agriCatalogue.sizeMedium')}</option>
                <option value="large">{t('agriCatalogue.sizeLarge')}</option>
              </select>
            </div>

            <div className="relative">
              <ArrowUpDown className="h-4 w-4 text-[#056035] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as ProductSortOption)}
                aria-label={t('agriCatalogue.sortDefault')}
                className="w-full appearance-none rounded-full border border-[#E0E0E0] bg-[#FAF8F3] pl-10 pr-8 py-2.5 text-xs font-bold text-[#2B2B2B] focus:border-[#056035] focus:outline-none cursor-pointer"
              >
                <option value="default">{t('agriCatalogue.sortDefault')}</option>
                <option value="price-asc">{t('agriCatalogue.sortPriceAsc')}</option>
                <option value="price-desc">{t('agriCatalogue.sortPriceDesc')}</option>
                <option value="name-asc">{t('agriCatalogue.sortNameAsc')}</option>
                <option value="name-desc">{t('agriCatalogue.sortNameDesc')}</option>
              </select>
            </div>
          </div>

          {/* A–Z Alphabetical Navigation */}
          <div className="mt-5 pt-4 border-t border-[#F0F0F0]">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#4F4F4F] mb-2">
              {t('seedsPage.azFilter')}
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setLetterFilter('ALL')}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-colors cursor-pointer ${
                  letterFilter === 'ALL'
                    ? 'bg-[#056035] text-white'
                    : 'bg-[#FAF8F3] border border-[#E0E0E0] text-[#2B2B2B] hover:border-[#056035]'
                }`}
              >
                {t('common.all')}
              </button>
              {ALPHABET.map((letter) => {
                const hasAny = activeLetters.has(letter);
                return (
                  <button
                    key={letter}
                    type="button"
                    disabled={!hasAny}
                    onClick={() => setLetterFilter(letter)}
                    className={`h-7 w-7 rounded-full text-xs font-bold transition-colors ${
                      letterFilter === letter
                        ? 'bg-[#056035] text-white cursor-pointer'
                        : hasAny
                        ? 'bg-white border border-[#E0E0E0] text-[#2B2B2B] hover:border-[#056035] hover:text-[#056035] cursor-pointer'
                        : 'bg-gray-100 text-gray-300 cursor-not-allowed'
                    }`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 space-y-12">
        <div className="flex items-center gap-2 rounded-2xl bg-white border border-[#E5E5E5] px-4 py-2.5 text-xs text-[#4F4F4F]">
          <Info className="h-4 w-4 text-[#056035] shrink-0" />
          <span>{pick(PRICE_ESTIMATE_NOTICE)}</span>
        </div>

        {/* SECTION-WISE OR A–Z FILTERED DISPLAY */}
        {forceFlatAz ? (
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-2xl font-extrabold text-[#2B2B2B]">
                {t('seedsPage.azGridView')} ({filteredSeeds.length})
              </h2>
              {(letterFilter !== 'ALL' || query || seasonFilter !== 'all' || typeFilter !== 'all' || brandFilter !== 'all' || priceFilter !== 'all' || packFilter !== 'all' || sortBy !== 'default' || selectedCat !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setLetterFilter('ALL');
                    setQuery('');
                    setSeasonFilter('all');
                    setTypeFilter('all');
                    setBrandFilter('all');
                    setPriceFilter('all');
                    setPackFilter('all');
                    setSortBy('default');
                    handleCatSelect('all');
                    setViewMode('sections');
                  }}
                  className="text-xs font-bold text-[#056035] hover:underline cursor-pointer"
                >
                  {t('seedsPage.viewAllSeeds')}
                </button>
              )}
            </div>

            {filteredSeeds.length === 0 ? (
              <div className="rounded-3xl border border-[#E0E0E0] bg-white p-10 text-center text-sm text-[#4F4F4F]">
                {t('common.noResults')}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {filteredSeeds.map((seed) => (
                  <SeedCatalogueCard key={seed.id} seed={seed} />
                ))}
              </div>
            )}
          </section>
        ) : (
          <div className="space-y-16">
            {SEED_CATALOGUE_CATEGORIES.filter(
              (cat) => selectedCat === 'all' || cat.id === selectedCat
            ).map((cat) => {
              const catSeeds = allSeeds.filter((s) => s.category === cat.id);
              if (catSeeds.length === 0) return null;
              const isExpanded = Boolean(expandedCategories[cat.id]) || selectedCat === cat.id;
              const visibleSeeds = isExpanded ? catSeeds : catSeeds.slice(0, 4);

              return (
                <section key={cat.id} id={cat.slug} className="scroll-mt-28 space-y-6">
                  {/* Category Banner Header */}
                  <div className="relative overflow-hidden rounded-[2rem] border border-[#E5E5E5] bg-[#021A15] text-white shadow-lg">
                    <img
                      src={cat.bannerImage}
                      alt={pick(cat.name)}
                      className="h-44 sm:h-52 w-full object-cover opacity-55"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#021A15]/90 via-[#021A15]/60 to-transparent" />
                    <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
                      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div className="max-w-2xl">
                          <span className="inline-block rounded-full bg-[#056035] px-3 py-0.5 text-[11px] font-bold text-[#A3E635]">
                            {catSeeds.length} {t('seedsPage.cropsInCategory')}
                          </span>
                          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold">
                            {pick(cat.name)}
                          </h2>
                          <p className="mt-1.5 text-xs sm:text-sm text-white/85 leading-relaxed">
                            {pick(cat.description)}
                          </p>
                        </div>

                        {catSeeds.length > 4 && selectedCat !== cat.id && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedCategories((prev) => ({
                                ...prev,
                                [cat.id]: !prev[cat.id],
                              }))
                            }
                            className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#056035] hover:bg-[#A3E635] hover:text-[#021A15] transition-colors shrink-0 cursor-pointer"
                          >
                            <span>
                              {isExpanded
                                ? `${t('common.close')}`
                                : `${t('seedsPage.viewAllSeeds')} (${catSeeds.length})`}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Category Seed Cards */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {visibleSeeds.map((seed) => (
                      <SeedCatalogueCard key={seed.id} seed={seed} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        {/* Store Sample Products Section preserved seamlessly */}
        <section className="pt-8 border-t border-[#E5E5E5]">
          <div className="mb-6">
            <h2 className="font-display text-2xl font-extrabold text-[#2B2B2B]">
              {t('seedsPage.productsTitle')} ({state.products.length})
            </h2>
            <p className="mt-1 text-xs text-[#4F4F4F]">{t('home.productsDemoNote')}</p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {state.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
