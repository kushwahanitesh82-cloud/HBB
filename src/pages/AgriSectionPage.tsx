import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpDown,
  Building2,
  CheckCircle2,
  Filter,
  FlaskConical,
  IndianRupee,
  Info,
  Layers,
  PackageCheck,
  RotateCcw,
  Search,
  ShieldAlert,
  Sprout,
} from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { AGRI_SECTIONS_MAP, AGRI_SECTIONS_META, getProductsBySection } from '../data/agriCatalogueAll';
import {
  PRICE_ESTIMATE_NOTICE,
  formatInr,
  getAgroCommercialInfo,
  matchesPackCategory,
  matchesPriceRange,
  type PackSizeFilter,
  type PriceRangeFilter,
  type ProductSortOption,
} from '../data/productPricingCatalog';
import { useLang } from '../hooks/useLang';
import type { AgriCatalogueProduct, AgriSectionId } from '../types/agriculture';

const ALPHABET_KEYS = ['0-9', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

const CROP_TAG_LABELS: Record<string, { hi: string; en: string }> = {
  Paddy: { hi: 'धान (Paddy)', en: 'Paddy' },
  Wheat: { hi: 'गेहूँ (Wheat)', en: 'Wheat' },
  Maize: { hi: 'मक्का (Maize)', en: 'Maize' },
  Cotton: { hi: 'कपास (Cotton)', en: 'Cotton' },
  Sugarcane: { hi: 'गन्ना (Sugarcane)', en: 'Sugarcane' },
  Soybean: { hi: 'सोयाबीन (Soybean)', en: 'Soybean' },
  Mustard: { hi: 'सरसों (Mustard)', en: 'Mustard' },
  Groundnut: { hi: 'मूंगफली (Groundnut)', en: 'Groundnut' },
  Pulses: { hi: 'दलहन (Pulses)', en: 'Pulses' },
  Vegetables: { hi: 'सब्जियाँ (Vegetables)', en: 'Vegetables' },
  Fruits: { hi: 'फल व बागान (Fruits)', en: 'Fruits' },
  Potato: { hi: 'आलू (Potato)', en: 'Potato' },
  Spices: { hi: 'मसाले (Spices)', en: 'Spices' },
  Flowers: { hi: 'फूल (Flowers)', en: 'Flowers' },
  Melons: { hi: 'खरबूजा/तरबूज (Melons)', en: 'Melons' },
  Oilseeds: { hi: 'तिलहन (Oilseeds)', en: 'Oilseeds' },
  Plantation: { hi: 'बागान फसलें (Plantation)', en: 'Plantation' },
  Fodder: { hi: 'चारा (Fodder)', en: 'Fodder' },
};

function getInitialKey(nameEn: string): string {
  const ch = nameEn.trim().charAt(0).toUpperCase();
  if (ch >= '0' && ch <= '9') return '0-9';
  if (ch >= 'A' && ch <= 'Z') return ch;
  return 'A';
}

const AgriProductCard: React.FC<{ product: AgriCatalogueProduct; sectionShortName: string }> = ({
  product,
  sectionShortName,
}) => {
  const { lang, t, pick } = useLang();
  const [packIdx, setPackIdx] = useState(0);

  const primaryTitle = lang === 'hi' ? product.name.hi : product.name.en;
  const secondaryTitle = lang === 'hi' ? product.name.en : product.name.hi;
  const commercial = useMemo(() => getAgroCommercialInfo(product), [product]);
  const activePack = commercial.packVariants[packIdx] ?? commercial.packVariants[0];

  return (
    <article className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-[#DCEAD9] bg-white p-2.5 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#237A43]/60 hover:shadow-xl">
      <Link
        to={`/product/${product.slug}`}
        className="relative aspect-[3/2] overflow-hidden rounded-[1.25rem] bg-[#F5F9F5]"
      >
        <img
          src={product.image}
          alt={pick(product.altText)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute left-2.5 top-2.5 flex flex-wrap gap-1.5 max-w-[92%]">
          <span className="rounded-full bg-[#164B30]/90 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-2xs backdrop-blur-xs">
            {sectionShortName}
          </span>
          <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-[#237A43] shadow-2xs backdrop-blur-xs">
            {pick(product.subTypeLabel)}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-3.5 pt-4">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#056035]">
          <Building2 className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{pick(commercial.brand)}</span>
        </div>

        <Link to={`/product/${product.slug}`} className="mt-1">
          <h3 className="font-display text-base font-extrabold text-[#17251B] group-hover:text-[#237A43] transition-colors leading-snug">
            {primaryTitle}
          </h3>
          <div className="mt-0.5 text-xs font-semibold text-[#68766B]">{secondaryTitle}</div>
        </Link>

        {/* Active ingredient */}
        <div className="mt-2.5 rounded-xl bg-[#FAFCF8] border border-[#E6F0E4] px-2.5 py-1.5 text-[11px] text-[#17251B]">
          <span className="font-bold text-[#237A43]">{t('agriCatalogue.activeIngredient')}: </span>
          <span className="font-medium line-clamp-1">{pick(product.activeIngredient)}</span>
        </div>

        {/* Suitable crops */}
        <div className="mt-2.5 flex items-start gap-1.5 text-[11px] text-[#3E4F41] flex-1">
          <Sprout className="h-3.5 w-3.5 shrink-0 text-[#237A43] mt-0.5" />
          <span className="line-clamp-2">
            <strong className="font-semibold text-[#164B30]">{t('agriCatalogue.suitableCrops')}: </strong>
            {pick(product.suitableCrops)}
          </span>
        </div>

        {/* Price & Packaging */}
        <div className="mt-3 pt-2.5 border-t border-[#EDF4EC] flex items-center justify-between gap-2">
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
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F3] border border-[#DCEAD9] px-2.5 py-1 text-[11px] font-bold text-[#17251B]">
              <PackageCheck className="h-3 w-3 text-[#237A43]" />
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
                    : 'border border-[#DCEAD9] bg-[#FAFCF8] text-[#4F5D52] hover:border-[#056035]'
                }`}
              >
                {pv.size}
              </button>
            ))}
          </div>
        )}

        {/* View Details Button (Non-ecommerce Catalogue) */}
        <div className="mt-3.5 pt-2.5 border-t border-[#EDF4EC]">
          <Link
            to={`/product/${product.slug}`}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#056035] px-4 py-2 text-xs font-bold text-white hover:bg-[#064B2E] transition-colors"
          >
            <span>{t('common.viewDetails')}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
};

interface AgriSectionPageProps {
  sectionId: AgriSectionId;
}

interface FilterState {
  sectionId: AgriSectionId;
  query: string;
  subType: string;
  cropTag: string;
  brand: string;
  priceRange: PriceRangeFilter;
  packSize: PackSizeFilter;
  sortBy: ProductSortOption;
  letter: string;
}

export const AgriSectionPage: React.FC<AgriSectionPageProps> = ({ sectionId }) => {
  const { state } = useAppData();
  const { lang, t, pick, pickList } = useLang();

  const [filters, setFilters] = useState<FilterState>({
    sectionId,
    query: '',
    subType: 'all',
    cropTag: 'all',
    brand: 'all',
    priceRange: 'all',
    packSize: 'all',
    sortBy: 'default',
    letter: 'all',
  });

  // Derive active filter values reset automatically whenever sectionId changes via route
  const isSameSec = filters.sectionId === sectionId;
  const activeQuery = isSameSec ? filters.query : '';
  const activeSubType = isSameSec ? filters.subType : 'all';
  const activeCropTag = isSameSec ? filters.cropTag : 'all';
  const activeBrand = isSameSec ? filters.brand : 'all';
  const activePriceRange = isSameSec ? filters.priceRange : 'all';
  const activePackSize = isSameSec ? filters.packSize : 'all';
  const activeSortBy = isSameSec ? filters.sortBy : 'default';
  const activeLetter = isSameSec ? filters.letter : 'all';

  const setFilterField = <K extends keyof Omit<FilterState, 'sectionId'>>(
    key: K,
    value: FilterState[K]
  ) => {
    setFilters((prev) => ({
      sectionId,
      query: prev.sectionId === sectionId ? prev.query : '',
      subType: prev.sectionId === sectionId ? prev.subType : 'all',
      cropTag: prev.sectionId === sectionId ? prev.cropTag : 'all',
      brand: prev.sectionId === sectionId ? prev.brand : 'all',
      priceRange: prev.sectionId === sectionId ? prev.priceRange : 'all',
      packSize: prev.sectionId === sectionId ? prev.packSize : 'all',
      sortBy: prev.sectionId === sectionId ? prev.sortBy : 'default',
      letter: prev.sectionId === sectionId ? prev.letter : 'all',
      [key]: value,
    }));
  };

  const resetAllFilters = () => {
    setFilters({
      sectionId,
      query: '',
      subType: 'all',
      cropTag: 'all',
      brand: 'all',
      priceRange: 'all',
      packSize: 'all',
      sortBy: 'default',
      letter: 'all',
    });
  };

  const sectionMeta = AGRI_SECTIONS_MAP[sectionId];
  const allProducts = useMemo(
    () => getProductsBySection(sectionId, state.customAgriProducts || []),
    [sectionId, state.customAgriProducts]
  );

  // Distinct subTypes for tabs
  const subTypeOptions = useMemo(() => {
    const map = new Map<string, { id: string; label: string; count: number }>();
    for (const p of allProducts) {
      const existing = map.get(p.subType);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(p.subType, { id: p.subType, label: pick(p.subTypeLabel), count: 1 });
      }
    }
    return Array.from(map.values());
  }, [allProducts, pick]);

  // Distinct cropTags for filter dropdown
  const availableCropTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of allProducts) {
      for (const c of p.cropTags) {
        counts.set(c, (counts.get(c) || 0) + 1);
      }
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [allProducts]);

  // Distinct brands for filter dropdown
  const availableBrands = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of allProducts) {
      const info = getAgroCommercialInfo(p);
      map.set(info.brand.en, pick(info.brand));
    }
    return Array.from(map.entries()).sort((a, b) => a[1].localeCompare(b[1]));
  }, [allProducts, pick]);

  // Available A-Z initials in this section
  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    for (const p of allProducts) {
      set.add(getInitialKey(p.name.en));
    }
    return set;
  }, [allProducts]);

  const filteredProducts = useMemo(() => {
    const q = activeQuery.trim().toLowerCase();
    const list = allProducts.filter((p) => {
      if (activeSubType !== 'all' && p.subType !== activeSubType) return false;
      if (activeCropTag !== 'all' && !p.cropTags.includes(activeCropTag)) return false;
      if (activeLetter !== 'all' && getInitialKey(p.name.en) !== activeLetter) return false;

      const info = getAgroCommercialInfo(p);
      const minInr = Math.min(...info.packVariants.map((v) => v.estimatedInr));

      if (activeBrand !== 'all' && info.brand.en !== activeBrand) return false;
      if (!matchesPriceRange(minInr, activePriceRange)) return false;
      if (!matchesPackCategory(info.packVariants, activePackSize)) return false;

      if (!q) return true;
      const haystack = [
        p.name.en,
        p.name.hi,
        info.brand.en,
        info.brand.hi,
        info.manufacturer,
        p.activeIngredient.en,
        p.activeIngredient.hi,
        p.subTypeLabel.en,
        p.subTypeLabel.hi,
        p.targetPestsOrDiseases.en,
        p.targetPestsOrDiseases.hi,
        p.suitableCrops.en,
        p.suitableCrops.hi,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    if (activeSortBy === 'default') return list;
    return [...list].sort((a, b) => {
      const aInfo = getAgroCommercialInfo(a);
      const bInfo = getAgroCommercialInfo(b);
      const aMin = Math.min(...aInfo.packVariants.map((v) => v.estimatedInr));
      const bMin = Math.min(...bInfo.packVariants.map((v) => v.estimatedInr));
      if (activeSortBy === 'price-asc') return aMin - bMin;
      if (activeSortBy === 'price-desc') return bMin - aMin;
      const aName = lang === 'hi' ? a.name.hi : a.name.en;
      const bName = lang === 'hi' ? b.name.hi : b.name.en;
      if (activeSortBy === 'name-desc') return bName.localeCompare(aName);
      return aName.localeCompare(bName);
    });
  }, [
    allProducts,
    activeQuery,
    activeSubType,
    activeCropTag,
    activeBrand,
    activePriceRange,
    activePackSize,
    activeSortBy,
    activeLetter,
    lang,
  ]);

  // Optional Soil-Test Nutrient Reference panel preserved on Fertilizers page
  const [refSlug, setRefSlug] = useState<string>(state.fertilizers[0]?.slug || '');
  const activeRefItem = state.fertilizers.find((f) => f.slug === refSlug) || state.fertilizers[0];

  const hasActiveFilters =
    activeQuery.trim() !== '' ||
    activeSubType !== 'all' ||
    activeCropTag !== 'all' ||
    activeBrand !== 'all' ||
    activePriceRange !== 'all' ||
    activePackSize !== 'all' ||
    activeSortBy !== 'default' ||
    activeLetter !== 'all';

  return (
    <div className="bg-[#FAFCF8] min-h-screen">
      {/* Category Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#DCEAD9] bg-white">
        <div className="relative h-56 sm:h-64 md:h-72 w-full overflow-hidden">
          <img
            src={sectionMeta.bannerImage}
            alt={pick(sectionMeta.name)}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#164B30]/92 via-[#164B30]/75 to-[#164B30]/40" />
          <div className="absolute inset-0 mx-auto max-w-7xl px-4 sm:px-6 flex flex-col justify-center">
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold text-[#EABF45] backdrop-blur-md">
              <Layers className="h-3.5 w-3.5" />
              <span>{t('agriCatalogue.allSectionsTitle')}</span>
              <span className="rounded-full bg-[#EABF45] px-2 py-0.5 text-[10px] text-[#17251B]">
                {allProducts.length}
              </span>
            </div>
            <h1 className="mt-3 font-display text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight max-w-3xl">
              {pick(sectionMeta.name)}
            </h1>
            <p className="mt-2.5 max-w-2xl text-xs sm:text-sm md:text-base text-white/90 leading-relaxed">
              {pick(sectionMeta.description)}
            </p>
          </div>
        </div>

        {/* CIB&RC / Safety Advisory Strip */}
        <div className="bg-[#FFFBEB] border-t border-[#FDE68A] px-4 py-3 sm:px-6">
          <div className="mx-auto max-w-7xl flex items-start gap-2.5 text-xs text-[#78350F]">
            <ShieldAlert className="h-4 w-4 shrink-0 text-[#D97706] mt-0.5" />
            <p className="leading-relaxed">
              <strong className="font-bold">{t('agriCatalogue.cibrcNoticeTitle')}: </strong>
              {pick(sectionMeta.safetyNote)}
            </p>
          </div>
        </div>
      </section>

      {/* Quick Cross-Section Switcher Strip */}
      <div className="bg-white border-b border-[#E5EFE4]">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {AGRI_SECTIONS_META.map((sec) => {
              const isCur = sec.id === sectionId;
              return (
                <Link
                  key={sec.id}
                  to={sec.route}
                  className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    isCur
                      ? 'bg-[#237A43] text-white shadow-xs'
                      : 'bg-[#F4F8F3] text-[#17251B] hover:bg-[#EAF5E9] hover:text-[#164B30]'
                  }`}
                >
                  {pick(sec.shortName)}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Search, Crop Filter, Product Type Tabs & A-Z Alphabetical Strip */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="rounded-3xl border border-[#DCEAD9] bg-white p-4 sm:p-6 shadow-xs space-y-5">
          {/* Row 1: Search Input + Crop Dropdown + Count / Reset */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-3.5">
            <div className="flex-1 relative">
              <Search className="h-4 w-4 text-[#68766B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={activeQuery}
                onChange={(e) => setFilterField('query', e.target.value)}
                placeholder={t('agriCatalogue.searchPlaceholder')}
                className="w-full rounded-2xl border border-[#DCEAD9] bg-[#FAFCF8] pl-11 pr-4 py-3 text-sm text-[#17251B] placeholder:text-[#68766B] focus:border-[#237A43] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#237A43]/15"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-wrap">
              {subTypeOptions.length > 1 && (
                <div className="w-full sm:w-56 relative shrink-0">
                  <Layers className="h-4 w-4 text-[#237A43] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={activeSubType}
                    onChange={(e) => setFilterField('subType', e.target.value)}
                    aria-label={t('agriCatalogue.filterByType')}
                    className="w-full appearance-none rounded-2xl border border-[#DCEAD9] bg-[#FAFCF8] pl-11 pr-8 py-3 text-sm font-medium text-[#17251B] focus:border-[#237A43] focus:bg-white focus:outline-none cursor-pointer"
                  >
                    <option value="all">
                      {t('agriCatalogue.allTypes')} ({allProducts.length})
                    </option>
                    {subTypeOptions.map((st) => (
                      <option key={st.id} value={st.id}>
                        {st.label} ({st.count})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="w-full sm:w-56 relative shrink-0">
                <Filter className="h-4 w-4 text-[#237A43] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={activeCropTag}
                  onChange={(e) => setFilterField('cropTag', e.target.value)}
                  aria-label={t('agriCatalogue.filterByCrop')}
                  className="w-full appearance-none rounded-2xl border border-[#DCEAD9] bg-[#FAFCF8] pl-11 pr-8 py-3 text-sm font-medium text-[#17251B] focus:border-[#237A43] focus:bg-white focus:outline-none cursor-pointer"
                >
                  <option value="all">{t('agriCatalogue.allCrops')}</option>
                  {availableCropTags.map(([tag, count]) => {
                    const lbl = CROP_TAG_LABELS[tag] ? CROP_TAG_LABELS[tag][lang] : tag;
                    return (
                      <option key={tag} value={tag}>
                        {lbl} ({count})
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                <span className="text-xs font-bold text-[#164B30] bg-[#EAF5E9] px-3.5 py-2.5 rounded-xl whitespace-nowrap">
                  {t('agriCatalogue.showingCount', { count: filteredProducts.length })}
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    title={t('agriCatalogue.clearFilters')}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#DCEAD9] px-2.5 py-2.5 text-xs font-semibold text-[#68766B] hover:text-[#17251B] hover:bg-[#FAFCF8] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Row 2: Brand, Price Range, Pack Size & Sorting */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-[#EFF5EE]">
            <div className="relative">
              <Building2 className="h-4 w-4 text-[#237A43] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={activeBrand}
                onChange={(e) => setFilterField('brand', e.target.value)}
                aria-label={t('agriCatalogue.allBrands')}
                className="w-full appearance-none rounded-2xl border border-[#DCEAD9] bg-[#FAFCF8] pl-11 pr-8 py-2.5 text-xs font-semibold text-[#17251B] focus:border-[#237A43] focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="all">{t('agriCatalogue.allBrands')}</option>
                {availableBrands.map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <IndianRupee className="h-4 w-4 text-[#237A43] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={activePriceRange}
                onChange={(e) => setFilterField('priceRange', e.target.value as PriceRangeFilter)}
                aria-label={t('agriCatalogue.allPrices')}
                className="w-full appearance-none rounded-2xl border border-[#DCEAD9] bg-[#FAFCF8] pl-11 pr-8 py-2.5 text-xs font-semibold text-[#17251B] focus:border-[#237A43] focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="all">{t('agriCatalogue.allPrices')}</option>
                <option value="under-300">{t('agriCatalogue.priceUnder300')}</option>
                <option value="300-800">{t('agriCatalogue.price300to800')}</option>
                <option value="800-1500">{t('agriCatalogue.price800to1500')}</option>
                <option value="above-1500">{t('agriCatalogue.priceAbove1500')}</option>
              </select>
            </div>

            <div className="relative">
              <PackageCheck className="h-4 w-4 text-[#237A43] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={activePackSize}
                onChange={(e) => setFilterField('packSize', e.target.value as PackSizeFilter)}
                aria-label={t('agriCatalogue.allSizes')}
                className="w-full appearance-none rounded-2xl border border-[#DCEAD9] bg-[#FAFCF8] pl-11 pr-8 py-2.5 text-xs font-semibold text-[#17251B] focus:border-[#237A43] focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="all">{t('agriCatalogue.allSizes')}</option>
                <option value="small">{t('agriCatalogue.sizeSmall')}</option>
                <option value="medium">{t('agriCatalogue.sizeMedium')}</option>
                <option value="large">{t('agriCatalogue.sizeLarge')}</option>
              </select>
            </div>

            <div className="relative">
              <ArrowUpDown className="h-4 w-4 text-[#237A43] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={activeSortBy}
                onChange={(e) => setFilterField('sortBy', e.target.value as ProductSortOption)}
                aria-label={t('agriCatalogue.sortDefault')}
                className="w-full appearance-none rounded-2xl border border-[#DCEAD9] bg-[#FAFCF8] pl-11 pr-8 py-2.5 text-xs font-semibold text-[#17251B] focus:border-[#237A43] focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="default">{t('agriCatalogue.sortDefault')}</option>
                <option value="price-asc">{t('agriCatalogue.sortPriceAsc')}</option>
                <option value="price-desc">{t('agriCatalogue.sortPriceDesc')}</option>
                <option value="name-asc">{t('agriCatalogue.sortNameAsc')}</option>
                <option value="name-desc">{t('agriCatalogue.sortNameDesc')}</option>
              </select>
            </div>
          </div>

          {/* Row 3: A-Z Alphabetical Filter */}
          <div className="pt-2 border-t border-[#EFF5EE]">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-bold text-[#68766B] mr-1.5">
                {t('agriCatalogue.filterByLetter')}:
              </span>
              <button
                type="button"
                onClick={() => setFilterField('letter', 'all')}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer transition-colors ${
                  activeLetter === 'all'
                    ? 'bg-[#164B30] text-white'
                    : 'bg-[#F4F8F3] text-[#17251B] hover:bg-[#EAF5E9]'
                }`}
              >
                {t('agriCatalogue.allLetters')}
              </button>
              {ALPHABET_KEYS.filter((k) => availableLetters.has(k)).map((ltr) => (
                <button
                  key={ltr}
                  type="button"
                  onClick={() => setFilterField('letter', ltr === activeLetter ? 'all' : ltr)}
                  className={`rounded-lg min-w-[28px] px-2 py-1 text-xs font-bold cursor-pointer transition-colors ${
                    activeLetter === ltr
                      ? 'bg-[#237A43] text-white shadow-xs'
                      : 'bg-[#FAFCF8] border border-[#DCEAD9] text-[#17251B] hover:bg-[#EAF5E9]'
                  }`}
                >
                  {ltr}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Price & Reference Notice */}
        <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 rounded-2xl bg-[#FAF8F3] border border-[#E5E5E5] px-4 py-2.5 text-xs text-[#4F4F4F]">
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 text-[#056035] shrink-0" />
            <span>{pick(PRICE_ESTIMATE_NOTICE)}</span>
          </div>
          <span className="hidden sm:inline text-[#D0D0D0]">|</span>
          <span className="text-[#68766B]">{t('agriCatalogue.genericImageNotice')}</span>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <AgriProductCard
                key={product.id}
                product={product}
                sectionShortName={pick(sectionMeta.shortName)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-dashed border-[#BBD6BA] bg-white p-12 text-center">
            <AlertTriangle className="mx-auto h-10 w-10 text-[#D97706]" />
            <p className="mt-3 text-base font-bold text-[#17251B]">{t('agriCatalogue.noResults')}</p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#237A43] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#164B30] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t('agriCatalogue.clearFilters')}</span>
            </button>
          </div>
        )}

        {/* Preserved Detailed Soil-Test Fertilizer Reference Section on /fertilizers */}
        {sectionId === 'fertilizers' && activeRefItem && (
          <section className="mt-14 pt-10 border-t border-[#DCEAD9]">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#237A43]">
              <FlaskConical className="h-4 w-4" />
              <span>{t('fertilizersPage.title')}</span>
            </div>
            <p className="mt-1 text-sm text-[#68766B]">{t('fertilizersPage.subtitle')}</p>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4 space-y-2">
                {state.fertilizers.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRefSlug(item.slug)}
                    className={`w-full text-left rounded-2xl border p-3.5 transition-all cursor-pointer ${
                      activeRefItem.slug === item.slug
                        ? 'border-[#237A43] bg-white shadow-sm ring-2 ring-[#237A43]/15'
                        : 'border-[#DCEAD9] bg-white/80 hover:bg-white'
                    }`}
                  >
                    <div className="font-display text-sm font-bold text-[#17251B]">{pick(item.name)}</div>
                    <div className="mt-0.5 text-xs text-[#237A43] font-medium">{pick(item.nutrientComposition)}</div>
                  </button>
                ))}
              </div>
              <div className="lg:col-span-8">
                <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 shadow-xs space-y-5">
                  <div>
                    <span className="inline-flex rounded-full bg-[#EAF5E9] px-3 py-1 text-xs font-bold text-[#164B30]">
                      {t(`fertilizersPage.types.${activeRefItem.type}`)}
                    </span>
                    <h2 className="mt-2 font-display text-xl sm:text-2xl font-extrabold text-[#17251B]">
                      {pick(activeRefItem.name)}
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-[#237A43]">
                      {pick(activeRefItem.nutrientComposition)}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-[#FAFCF8] border border-[#E5EFE4] p-4">
                      <div className="text-xs font-bold uppercase text-[#164B30] mb-1.5">
                        {t('fertilizersPage.fields.whatItIs')}
                      </div>
                      <p className="text-xs sm:text-sm text-[#17251B] leading-relaxed">{pick(activeRefItem.whatItIs)}</p>
                    </div>
                    <div className="rounded-2xl bg-[#FAFCF8] border border-[#E5EFE4] p-4">
                      <div className="text-xs font-bold uppercase text-[#164B30] mb-1.5">
                        {t('fertilizersPage.fields.method')}
                      </div>
                      <p className="text-xs sm:text-sm text-[#17251B] leading-relaxed">{pick(activeRefItem.applicationMethod)}</p>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#EAF5E9]/60 border border-[#CFE4CE] p-4">
                    <div className="text-xs font-bold uppercase text-[#164B30] mb-2">{t('fertilizersPage.fields.benefits')}</div>
                    <ul className="space-y-1.5">
                      {pickList(activeRefItem.benefits).map((b, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#17251B]">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#237A43] mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-[#FEF3C7] border border-[#FDE68A] p-4 flex items-start gap-2.5 text-xs text-[#78350F]">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-[#D97706] mt-0.5" />
                    <div>
                      <span className="font-bold">{t('fertilizersPage.fields.overuse')}: </span>
                      {pick(activeRefItem.overuseRisks)} — {pick(activeRefItem.safetyPrecautions)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
