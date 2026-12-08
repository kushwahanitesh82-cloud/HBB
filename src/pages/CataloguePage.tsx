import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpDown,
  Building2,
  Filter,
  Info,
  Layers,
  Package,
  RotateCcw,
  Search,
  Tag,
} from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { AGRI_SECTIONS_MAP, AGRI_SECTIONS_META, getMergedAgriProducts } from '../data/agriCatalogueAll';
import {
  formatInr,
  getAgroCommercialInfo,
  getSeedCommercialInfo,
  matchesPackCategory,
  matchesPriceRange,
  PRICE_ESTIMATE_NOTICE,
  type PackSizeFilter,
  type PackVariant,
  type PriceRangeFilter,
  type ProductSortOption,
} from '../data/productPricingCatalog';
import { SEED_CATALOGUE_CATEGORIES } from '../data/seedCatalogueCategories';
import { SEED_CATALOGUE } from '../data/seedCatalogueData';
import { useLang } from '../hooks/useLang';
import type { AgriCatalogueProduct, SeedCatalogueEntry } from '../types/agriculture';

interface UnifiedCatalogueRow {
  uid: string;
  route: string;
  categoryKey: string;
  categoryLabelHi: string;
  categoryLabelEn: string;
  subCategoryKey: string;
  subCategoryLabelHi: string;
  subCategoryLabelEn: string;
  nameHi: string;
  nameEn: string;
  altHi: string;
  altEn: string;
  image: string;
  brandHi: string;
  brandEn: string;
  manufacturer: string;
  packs: PackVariant[];
  minPrice: number;
  searchText: string;
}

function fromAgro(item: AgriCatalogueProduct): UnifiedCatalogueRow {
  const sec = AGRI_SECTIONS_MAP[item.section];
  const comm = getAgroCommercialInfo(item);
  const minPrice = Math.min(...comm.packVariants.map((p) => p.estimatedInr));
  return {
    uid: item.id,
    route: `/product/${item.slug}`,
    categoryKey: item.section,
    categoryLabelHi: sec.shortName.hi,
    categoryLabelEn: sec.shortName.en,
    subCategoryKey: item.subType,
    subCategoryLabelHi: item.subTypeLabel.hi,
    subCategoryLabelEn: item.subTypeLabel.en,
    nameHi: item.name.hi,
    nameEn: item.name.en,
    altHi: item.altText.hi,
    altEn: item.altText.en,
    image: item.image,
    brandHi: comm.brand.hi,
    brandEn: comm.brand.en,
    manufacturer: comm.manufacturer,
    packs: comm.packVariants,
    minPrice,
    searchText: [
      item.name.hi,
      item.name.en,
      item.activeIngredient.hi,
      item.activeIngredient.en,
      item.suitableCrops.hi,
      item.suitableCrops.en,
      item.targetPestsOrDiseases.hi,
      item.targetPestsOrDiseases.en,
      comm.brand.hi,
      comm.brand.en,
      comm.manufacturer,
    ]
      .join(' ')
      .toLowerCase(),
  };
}

function fromSeed(seed: SeedCatalogueEntry): UnifiedCatalogueRow {
  const catMeta = SEED_CATALOGUE_CATEGORIES.find((c) => c.id === seed.category);
  const comm = getSeedCommercialInfo(seed);
  const minPrice = Math.min(...comm.packVariants.map((p) => p.estimatedInr));
  return {
    uid: seed.id,
    route: `/seeds/${seed.slug}`,
    categoryKey: 'seeds',
    categoryLabelHi: 'बीज (Seeds)',
    categoryLabelEn: 'Seeds',
    subCategoryKey: seed.category,
    subCategoryLabelHi: catMeta?.name.hi || seed.category,
    subCategoryLabelEn: catMeta?.name.en || seed.category,
    nameHi: seed.name.hi,
    nameEn: seed.name.en,
    altHi: seed.altText.hi,
    altEn: seed.altText.en,
    image: seed.image,
    brandHi: comm.brand.hi,
    brandEn: comm.brand.en,
    manufacturer: comm.manufacturer,
    packs: comm.packVariants,
    minPrice,
    searchText: [
      seed.name.hi,
      seed.name.en,
      seed.scientificName,
      seed.popularVarieties.join(' '),
      catMeta?.name.hi || '',
      catMeta?.name.en || '',
      comm.brand.hi,
      comm.brand.en,
      comm.manufacturer,
    ]
      .join(' ')
      .toLowerCase(),
  };
}

export const CataloguePage: React.FC = () => {
  const { state } = useAppData();
  const { lang, t, pick } = useLang();

  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [subCategoryFilter, setSubCategoryFilter] = useState<string>('all');
  const [brandFilter, setBrandFilter] = useState<string>('all');
  const [priceFilter, setPriceFilter] = useState<PriceRangeFilter>('all');
  const [packFilter, setPackFilter] = useState<PackSizeFilter>('all');
  const [sortBy, setSortBy] = useState<ProductSortOption>('default');
  const [visibleLimit, setVisibleLimit] = useState<number>(36);

  const allItems = useMemo<UnifiedCatalogueRow[]>(() => {
    const seeds = [...SEED_CATALOGUE, ...state.customSeeds].map(fromSeed);
    const agros = getMergedAgriProducts(state.customAgriProducts || []).map(fromAgro);
    return [...seeds, ...agros];
  }, [state.customSeeds, state.customAgriProducts]);

  const subCategoryOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const item of allItems) {
      if (categoryFilter !== 'all' && item.categoryKey !== categoryFilter) continue;
      if (!map.has(item.subCategoryKey)) {
        map.set(item.subCategoryKey, lang === 'hi' ? item.subCategoryLabelHi : item.subCategoryLabelEn);
      }
    }
    return Array.from(map.entries());
  }, [allItems, categoryFilter, lang]);

  const brandOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of allItems) {
      if (categoryFilter !== 'all' && item.categoryKey !== categoryFilter) continue;
      counts.set(item.manufacturer, (counts.get(item.manufacturer) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [allItems, categoryFilter]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = allItems.filter((item) => {
      if (categoryFilter !== 'all' && item.categoryKey !== categoryFilter) return false;
      if (subCategoryFilter !== 'all' && item.subCategoryKey !== subCategoryFilter) return false;
      if (brandFilter !== 'all' && item.manufacturer !== brandFilter) return false;
      if (!matchesPriceRange(item.minPrice, priceFilter)) return false;
      if (!matchesPackCategory(item.packs, packFilter)) return false;
      if (q && !item.searchText.includes(q)) return false;
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.minPrice - b.minPrice);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.minPrice - a.minPrice);
    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => (lang === 'hi' ? a.nameHi.localeCompare(b.nameHi) : a.nameEn.localeCompare(b.nameEn)));
    }
    if (sortBy === 'name-desc') {
      return [...list].sort((a, b) => (lang === 'hi' ? b.nameHi.localeCompare(a.nameHi) : b.nameEn.localeCompare(a.nameEn)));
    }
    return list;
  }, [allItems, query, categoryFilter, subCategoryFilter, brandFilter, priceFilter, packFilter, sortBy, lang]);

  const visibleItems = filtered.slice(0, visibleLimit);

  const resetFilters = () => {
    setQuery('');
    setCategoryFilter('all');
    setSubCategoryFilter('all');
    setBrandFilter('all');
    setPriceFilter('all');
    setPackFilter('all');
    setSortBy('default');
    setVisibleLimit(36);
  };

  return (
    <div className="bg-[#FAF8F3] min-h-screen pb-16">
      {/* Header Banner */}
      <section className="bg-white border-b border-[#E5EFE4] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF5ED] px-3.5 py-1 text-xs font-bold text-[#056035]">
            <Layers className="h-3.5 w-3.5" />
            <span>{lang === 'hi' ? 'संपूर्ण कृषि उत्पाद कैटलॉग' : 'Complete Agricultural Product Catalogue'}</span>
            <span className="rounded-full bg-[#056035] px-2 py-0.5 text-[10px] text-white">{allItems.length}</span>
          </div>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#2B2B2B]">
            {t('home.heroCtaSeeds')}
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-[#4F4F4F]">
            {pick(PRICE_ESTIMATE_NOTICE)}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        {/* Complete Filter & Sort Bar (Section 13) */}
        <div className="rounded-3xl border border-[#DCEAD9] bg-white p-5 shadow-xs space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 relative">
              <Search className="h-4 w-4 text-[#4F4F4F] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleLimit(36);
                }}
                placeholder={t('agriCatalogue.searchPlaceholder')}
                className="w-full rounded-2xl border border-[#DCEAD9] bg-[#FAF8F3] pl-11 pr-4 py-3 text-sm text-[#2B2B2B] focus:border-[#056035] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="md:col-span-3 relative">
              <Filter className="h-4 w-4 text-[#056035] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setSubCategoryFilter('all');
                  setVisibleLimit(36);
                }}
                className="w-full rounded-2xl border border-[#DCEAD9] bg-[#FAF8F3] pl-10 pr-4 py-3 text-xs font-bold text-[#2B2B2B] focus:border-[#056035] focus:outline-none cursor-pointer"
              >
                <option value="all">{t('agriCatalogue.allCategories')}</option>
                <option value="seeds">{t('nav.seeds')}</option>
                {AGRI_SECTIONS_META.map((sec) => (
                  <option key={sec.id} value={sec.id}>
                    {pick(sec.shortName)}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3 relative">
              <ArrowUpDown className="h-4 w-4 text-[#056035] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as ProductSortOption)}
                className="w-full rounded-2xl border border-[#DCEAD9] bg-[#FAF8F3] pl-10 pr-4 py-3 text-xs font-bold text-[#2B2B2B] focus:border-[#056035] focus:outline-none cursor-pointer"
              >
                <option value="default">{t('agriCatalogue.sortDefault')}</option>
                <option value="price-asc">{t('agriCatalogue.sortPriceAsc')}</option>
                <option value="price-desc">{t('agriCatalogue.sortPriceDesc')}</option>
                <option value="name-asc">{t('agriCatalogue.sortNameAsc')}</option>
                <option value="name-desc">{t('agriCatalogue.sortNameDesc')}</option>
              </select>
            </div>
          </div>

          {/* Secondary Filters Row: Subcategory, Brand, Price Range, Pack Size */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-[#F0F0F0]">
            <select
              value={subCategoryFilter}
              onChange={(e) => setSubCategoryFilter(e.target.value)}
              className="rounded-xl border border-[#DCEAD9] bg-[#FAF8F3] px-3.5 py-2.5 text-xs font-semibold text-[#2B2B2B] focus:border-[#056035] focus:outline-none cursor-pointer"
            >
              <option value="all">{t('agriCatalogue.allTypes')}</option>
              {subCategoryOptions.map(([k, lbl]) => (
                <option key={k} value={k}>
                  {lbl}
                </option>
              ))}
            </select>

            <div className="relative">
              <Building2 className="h-3.5 w-3.5 text-[#056035] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={brandFilter}
                onChange={(e) => setBrandFilter(e.target.value)}
                className="w-full rounded-xl border border-[#DCEAD9] bg-[#FAF8F3] pl-8 pr-3 py-2.5 text-xs font-semibold text-[#2B2B2B] focus:border-[#056035] focus:outline-none cursor-pointer"
              >
                <option value="all">{t('agriCatalogue.allBrands')}</option>
                {brandOptions.map(([b, count]) => (
                  <option key={b} value={b}>
                    {b} ({count})
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <Tag className="h-3.5 w-3.5 text-[#056035] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value as PriceRangeFilter)}
                className="w-full rounded-xl border border-[#DCEAD9] bg-[#FAF8F3] pl-8 pr-3 py-2.5 text-xs font-semibold text-[#2B2B2B] focus:border-[#056035] focus:outline-none cursor-pointer"
              >
                <option value="all">{t('agriCatalogue.allPrices')}</option>
                <option value="under-300">{t('agriCatalogue.priceUnder300')}</option>
                <option value="300-800">{t('agriCatalogue.price300to800')}</option>
                <option value="800-1500">{t('agriCatalogue.price800to1500')}</option>
                <option value="above-1500">{t('agriCatalogue.priceAbove1500')}</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Package className="h-3.5 w-3.5 text-[#056035] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={packFilter}
                  onChange={(e) => setPackFilter(e.target.value as PackSizeFilter)}
                  className="w-full rounded-xl border border-[#DCEAD9] bg-[#FAF8F3] pl-8 pr-3 py-2.5 text-xs font-semibold text-[#2B2B2B] focus:border-[#056035] focus:outline-none cursor-pointer"
                >
                  <option value="all">{t('agriCatalogue.allSizes')}</option>
                  <option value="small">{t('agriCatalogue.sizeSmall')}</option>
                  <option value="medium">{t('agriCatalogue.sizeMedium')}</option>
                  <option value="large">{t('agriCatalogue.sizeLarge')}</option>
                </select>
              </div>
              <button
                type="button"
                onClick={resetFilters}
                title={t('agriCatalogue.clearFilters')}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#DCEAD9] bg-[#FAF8F3] text-[#4F4F4F] hover:text-[#056035] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4F4F4F]">
            <span className="font-bold text-[#056035] bg-[#EAF5ED] px-3 py-1 rounded-full">
              {t('agriCatalogue.showingCount', { count: filtered.length })}
            </span>
            <span className="flex items-center gap-1.5 text-[11px]">
              <Info className="h-3.5 w-3.5 text-[#056035]" />
              <span>{t('common.estPriceNotice')}</span>
            </span>
          </div>
        </div>

        {/* Catalogue Product Cards (Image, Name, Brand, Pack Size, Estimated Price ₹, View Details) */}
        {visibleItems.length > 0 ? (
          <>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {visibleItems.map((item) => (
                <article
                  key={item.uid}
                  className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-[#DCEAD9] bg-white p-2.5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#056035]/50 hover:shadow-xl"
                >
                  <Link
                    to={item.route}
                    className="relative aspect-[3/2] overflow-hidden rounded-[1.25rem] bg-[#FAF8F3]"
                  >
                    <img
                      src={item.image}
                      alt={lang === 'hi' ? item.altHi : item.altEn}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-[#064B2E]/90 px-2.5 py-0.5 text-[10px] font-bold text-white">
                      {lang === 'hi' ? item.categoryLabelHi : item.categoryLabelEn}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col p-3.5 pt-4">
                    <div className="text-[11px] font-bold text-[#056035] line-clamp-1">
                      {lang === 'hi' ? item.brandHi : item.brandEn}
                    </div>
                    <Link to={item.route}>
                      <h2 className="mt-1 font-display text-base font-extrabold text-[#2B2B2B] group-hover:text-[#056035] transition-colors leading-snug line-clamp-2">
                        {lang === 'hi' ? item.nameHi : item.nameEn}
                      </h2>
                    </Link>
                    <div className="mt-0.5 text-[11px] text-[#68766B] line-clamp-1">
                      {lang === 'hi' ? item.nameEn : item.nameHi}
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-[#EDF4EC] flex items-center justify-between gap-2 text-xs">
                      <span className="rounded-lg bg-[#FAF8F3] border border-[#DCEAD9] px-2 py-1 font-bold text-[#2B2B2B]">
                        {item.packs[0]?.size}
                      </span>
                      <div className="text-right">
                        <div className="font-display text-base font-extrabold text-[#056035]">
                          {formatInr(item.minPrice)}
                        </div>
                        <div className="text-[9px] font-semibold text-[#68766B]">
                          {t('common.estPriceShort')}
                        </div>
                      </div>
                    </div>

                    <Link
                      to={item.route}
                      className="mt-3.5 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#EAF5ED] px-4 py-2.5 text-xs font-bold text-[#056035] hover:bg-[#056035] hover:text-white transition-colors"
                    >
                      <span>{t('common.viewDetails')}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {filtered.length > visibleLimit && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleLimit((v) => v + 36)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#056035] px-8 py-3.5 text-xs font-bold text-white shadow-sm hover:bg-[#064B2E] cursor-pointer"
                >
                  <span>
                    {lang === 'hi'
                      ? `और उत्पाद देखें (${filtered.length - visibleLimit} शेष)`
                      : `Load More Products (${filtered.length - visibleLimit} remaining)`}
                  </span>
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-8 rounded-3xl border border-dashed border-[#BBD6BA] bg-white p-12 text-center">
            <p className="text-base font-bold text-[#2B2B2B]">{t('agriCatalogue.noResults')}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#056035] px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t('agriCatalogue.clearFilters')}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
