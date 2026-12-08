import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  ChevronDown,
  IndianRupee,
  Info,
  PackageCheck,
  Sprout,
} from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { AGRI_SECTIONS_MAP, getMergedAgriProducts } from '../data/agriCatalogueAll';
import {
  PRICE_ESTIMATE_NOTICE,
  formatInr,
  getAgroCommercialInfo,
  getSeedCommercialInfo,
} from '../data/productPricingCatalog';
import { SEED_CATALOGUE } from '../data/seedCatalogueData';
import { SEED_CATALOGUE_CATEGORIES } from '../data/seedCatalogueCategories';
import { useLang } from '../hooks/useLang';

export const SeedDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { state } = useAppData();
  const { t, pick } = useLang();

  const allSeeds = useMemo(() => [...SEED_CATALOGUE, ...state.customSeeds], [state.customSeeds]);
  const seed = allSeeds.find((s) => s.slug === slug);
  const [selectedImgIdx, setSelectedImgIdx] = useState(0);
  const [packState, setPackState] = useState<{ slug: string; idx: number }>({
    slug: slug || '',
    idx: 0,
  });

  const commercial = useMemo(() => (seed ? getSeedCommercialInfo(seed) : null), [seed]);

  const relatedSeeds = useMemo(() => {
    if (!seed) return [];
    return allSeeds
      .filter((s) => s.slug !== seed.slug && s.category === seed.category)
      .slice(0, 4);
  }, [allSeeds, seed]);

  const relatedInputs = useMemo(() => {
    if (!seed) return [];
    const nameKey = seed.name.en.toLowerCase();
    return getMergedAgriProducts(state.customAgriProducts || [])
      .filter((p) => {
        const cropsText = `${p.suitableCrops.en} ${p.cropTags.join(' ')}`.toLowerCase();
        return cropsText.includes(nameKey);
      })
      .slice(0, 4);
  }, [seed, state.customAgriProducts]);

  if (!seed || !commercial) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-[#2B2B2B]">{t('common.noResults')}</h1>
        <Link
          to="/seeds"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#056035] px-6 py-3 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t('seedsPage.seedDetail.backToCatalogue')}</span>
        </Link>
      </div>
    );
  }

  const category = SEED_CATALOGUE_CATEGORIES.find((c) => c.id === seed.category);
  const matchingCropGuide = state.crops.find((c) => c.slug === seed.slug);
  const activeImg = seed.galleryImages[selectedImgIdx] || seed.image;
  const activePackIdx = packState.slug === seed.slug ? packState.idx : 0;
  const activePack = commercial.packVariants[activePackIdx] ?? commercial.packVariants[0];

  const detailCards = [
    { key: 'climate', label: t('seedsPage.seedDetail.fields.climate'), val: pick(seed.suitableClimate) },
    { key: 'soil', label: t('seedsPage.seedDetail.fields.soil'), val: pick(seed.suitableSoil) },
    { key: 'bestSeason', label: t('seedsPage.seedDetail.fields.bestSeason'), val: pick(seed.bestSowingSeason) },
    { key: 'sowingTime', label: t('seedsPage.seedDetail.fields.sowingTime'), val: pick(seed.sowingTime) },
    { key: 'landPrep', label: t('seedsPage.seedDetail.fields.landPrep'), val: pick(seed.landPreparation) },
    { key: 'seedRate', label: t('seedsPage.seedDetail.fields.seedRate'), val: pick(seed.seedRatePerAcre) },
    { key: 'seedTreatment', label: t('seedsPage.seedDetail.fields.seedTreatment'), val: pick(seed.seedTreatment) },
    { key: 'sowingMethod', label: t('seedsPage.seedDetail.fields.sowingMethod'), val: pick(seed.sowingMethod) },
    { key: 'rowSpacing', label: t('seedsPage.seedDetail.fields.rowSpacing'), val: pick(seed.rowSpacing) },
    { key: 'plantSpacing', label: t('seedsPage.seedDetail.fields.plantSpacing'), val: pick(seed.plantSpacing) },
    { key: 'irrigation', label: t('seedsPage.seedDetail.fields.irrigation'), val: pick(seed.irrigationSchedule) },
    { key: 'fertilizer', label: t('seedsPage.seedDetail.fields.fertilizer'), val: pick(seed.fertilizerRequirements) },
    { key: 'weed', label: t('seedsPage.seedDetail.fields.weed'), val: pick(seed.weedManagement) },
    { key: 'diseases', label: t('seedsPage.seedDetail.fields.diseases'), val: pick(seed.commonDiseases) },
    { key: 'pests', label: t('seedsPage.seedDetail.fields.pests'), val: pick(seed.commonPests) },
    { key: 'prevention', label: t('seedsPage.seedDetail.fields.prevention'), val: pick(seed.diseasePrevention) },
    { key: 'protection', label: t('seedsPage.seedDetail.fields.protection'), val: pick(seed.recommendedCropProtection) },
    { key: 'harvesting', label: t('seedsPage.seedDetail.fields.harvesting'), val: pick(seed.harvestingTime) },
    { key: 'expectedYield', label: t('seedsPage.seedDetail.fields.expectedYield'), val: pick(seed.expectedYield) },
    { key: 'benefitsDisadvantages', label: t('seedsPage.seedDetail.fields.benefitsDisadvantages'), val: pick(seed.benefitsAndDisadvantages) },
  ];

  return (
    <div className="bg-[#FAF8F3] min-h-screen pb-16">
      {/* Header */}
      <section className="bg-white border-b border-[#ECECEC] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            to="/seeds"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#056035] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t('seedsPage.seedDetail.backToCatalogue')}</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Gallery Left */}
            <div className="lg:col-span-5 space-y-3">
              <div className="overflow-hidden rounded-[2rem] border border-[#E5E5E5] bg-[#F9F6EE] shadow-md aspect-[3/2]">
                <img
                  src={activeImg}
                  alt={pick(seed.altText)}
                  className="h-full w-full object-cover"
                />
              </div>
              {seed.galleryImages.length > 1 && (
                <div className="flex gap-2.5">
                  {seed.galleryImages.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setSelectedImgIdx(i)}
                      className={`h-16 w-24 overflow-hidden rounded-xl border-2 cursor-pointer ${
                        selectedImgIdx === i ? 'border-[#056035]' : 'border-transparent opacity-70'
                      }`}
                    >
                      <img src={img} alt={pick(seed.altText)} className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info Right */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {category && (
                  <Link
                    to={`/seeds?category=${category.id}`}
                    className="rounded-full bg-[#EAF5E9] px-3.5 py-1 text-xs font-bold text-[#056035] hover:bg-[#056035] hover:text-white transition-colors"
                  >
                    {pick(category.name)}
                  </Link>
                )}
                <span className="rounded-full bg-[#FFFBEB] border border-[#FDE68A] px-3 py-1 text-xs font-bold text-[#B45309]">
                  {t(`seedsPage.types.${seed.varietyType}`)}
                </span>
                <span className="rounded-full bg-[#FAF8F3] border border-[#E0E0E0] px-3 py-1 text-xs font-bold text-[#2B2B2B]">
                  {seed.season === 'perennial' ? t('seedsPage.perennial') : t(`common.${seed.season}`)}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#2B2B2B]">
                {pick(seed.name)}
              </h1>
              <div className="text-sm text-[#4F4F4F]">
                <span className="font-semibold text-[#2B2B2B]">{seed.name.en}</span> •{' '}
                <span>{seed.name.hi}</span> • <em>{seed.scientificName}</em>
              </div>

              <p className="text-sm sm:text-base text-[#4F4F4F] leading-relaxed">
                {pick(seed.shortSummary)}
              </p>

              {/* Brand, Seed Form, Packaging Size & Estimated INR Price */}
              <div className="rounded-2xl border border-[#DCEAD9] bg-[#FAF8F3] p-4 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="font-bold uppercase tracking-wider text-[#68766B]">
                      {t('common.brandLabel')}
                    </span>
                    <div className="mt-0.5 flex items-center gap-1.5 font-display text-sm font-extrabold text-[#056035]">
                      <Building2 className="h-4 w-4 shrink-0" />
                      <span>{pick(commercial.brand)}</span>
                    </div>
                  </div>
                  <div>
                    <span className="font-bold uppercase tracking-wider text-[#68766B]">
                      {t('common.formulationLabel')}
                    </span>
                    <div className="mt-0.5 text-sm font-bold text-[#2B2B2B]">
                      {pick(commercial.formulation)}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E5EFE4] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#68766B]">
                      {t('agriCatalogue.detailFields.packAndPrice')}
                    </div>
                    <div className="mt-1 flex items-center gap-1 font-display text-2xl font-extrabold text-[#056035]">
                      <IndianRupee className="h-5 w-5 shrink-0" />
                      <span>{activePack ? formatInr(activePack.estimatedInr).replace('₹', '') : '—'}</span>
                      <span className="ml-1.5 rounded-full bg-white border border-[#DCEAD9] px-2.5 py-0.5 text-xs font-bold text-[#2B2B2B]">
                        / {activePack?.size}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {commercial.packVariants.map((pv, idx) => (
                      <button
                        key={pv.size}
                        type="button"
                        onClick={() => setPackState({ slug: seed.slug, idx })}
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                          idx === activePackIdx
                            ? 'bg-[#056035] text-white shadow-xs'
                            : 'bg-white border border-[#DCEAD9] text-[#2B2B2B] hover:border-[#056035]'
                        }`}
                      >
                        <PackageCheck className="h-3.5 w-3.5" />
                        <span>{pv.size}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <p className="text-[11px] text-[#68766B] flex items-center gap-1.5">
                  <Info className="h-3.5 w-3.5 text-[#056035] shrink-0" />
                  <span>{pick(PRICE_ESTIMATE_NOTICE)}</span>
                </p>
              </div>

              {/* Popular Varieties */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#056035] mb-2">
                  {t('seedsPage.seedDetail.fields.varieties')}
                </div>
                <div className="flex flex-wrap gap-2">
                  {seed.popularVarieties.map((v) => (
                    <span
                      key={v}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E0E0E0] bg-[#FAF8F3] px-3 py-1 text-xs font-semibold text-[#2B2B2B]"
                    >
                      <Sprout className="h-3.5 w-3.5 text-[#056035]" />
                      <span>{v}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-[#056035] px-6 py-3 text-xs font-bold text-white shadow-sm hover:bg-[#064B2E]"
                >
                  <span>{t('agriCatalogue.allSectionsTitle')}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {matchingCropGuide && (
                  <Link
                    to={`/crops/${matchingCropGuide.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E0E0E0] bg-white px-5 py-3 text-xs font-bold text-[#2B2B2B] hover:border-[#056035] hover:text-[#056035]"
                  >
                    <BookOpen className="h-4 w-4 text-[#056035]" />
                    <span>{t('common.viewGuide')} (21 Sections)</span>
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* General vs Regional Disclaimer */}
          <div className="mt-7 flex items-start gap-3 rounded-2xl border border-[#DCEAD9] bg-[#EAF5E9]/70 p-4 text-xs text-[#164B30] leading-relaxed">
            <Info className="h-4 w-4 text-[#056035] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">{t('seedsPage.seedDetail.generalVsRegional')}</p>
              <p className="mt-1">{pick(seed.regionalNote)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 24-Section Structured Details Grid */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {detailCards.map((item, idx) => (
            <div
              key={item.key}
              className="rounded-3xl border border-[#E5E5E5] bg-white p-6 shadow-xs"
            >
              <div className="flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-wider text-[#056035]">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EAF5E9] text-[11px] font-bold">
                  {idx + 4}
                </span>
                <span>{item.label}</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#2B2B2B]">{item.val}</p>
            </div>
          ))}
        </div>

        {/* 24. FAQs */}
        <div className="rounded-3xl border border-[#E5E5E5] bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="font-display text-xl font-bold text-[#056035]">
            24. {t('seedsPage.seedDetail.fields.faqs')}
          </h2>
          <div className="mt-4 space-y-3">
            {seed.faqs.map((f, i) => (
              <details
                key={i}
                className="rounded-2xl border border-[#EAEAEA] bg-[#FAF8F3] p-4"
                open={i === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-bold text-[#2B2B2B]">
                  <span>{pick(f.question)}</span>
                  <ChevronDown className="h-4 w-4 text-[#056035] shrink-0" />
                </summary>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#4F4F4F]">
                  {pick(f.answer)}
                </p>
              </details>
            ))}
          </div>
        </div>
        {/* Related Seeds & Crop Protection/Fertilizer Inputs */}
        {relatedInputs.length > 0 && (
          <div>
            <h2 className="font-display text-xl font-extrabold text-[#2B2B2B]">
              {t('agriCatalogue.sameCropProducts')}
            </h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedInputs.map((item) => {
                const info = getAgroCommercialInfo(item);
                const firstPack = info.packVariants[0];
                return (
                  <Link
                    key={item.id}
                    to={`/product/${item.slug}`}
                    className="group rounded-2xl border border-[#E5E5E5] bg-white p-3 hover:border-[#056035] hover:shadow-md transition-all"
                  >
                    <div className="aspect-[3/2] overflow-hidden rounded-xl bg-[#FAF8F3]">
                      <img
                        src={item.image}
                        alt={pick(item.altText)}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <div className="mt-2 text-[10px] font-bold text-[#056035]">
                      {pick(AGRI_SECTIONS_MAP[item.section].shortName)} • {pick(info.brand)}
                    </div>
                    <div className="mt-0.5 font-display text-sm font-bold text-[#2B2B2B] group-hover:text-[#056035]">
                      {pick(item.name)}
                    </div>
                    {firstPack && (
                      <div className="mt-1 text-xs font-extrabold text-[#056035]">
                        {formatInr(firstPack.estimatedInr)} / {firstPack.size}
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {relatedSeeds.length > 0 && (
          <div>
            <h2 className="font-display text-xl font-extrabold text-[#2B2B2B]">
              {t('agriCatalogue.relatedProducts')}
            </h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedSeeds.map((rel) => {
                const relInfo = getSeedCommercialInfo(rel);
                const relPack = relInfo.packVariants[0];
                return (
                  <Link
                    key={rel.id}
                    to={`/seeds/${rel.slug}`}
                    className="group rounded-2xl border border-[#E5E5E5] bg-white p-3 hover:border-[#056035] hover:shadow-md transition-all"
                  >
                    <div className="aspect-[3/2] overflow-hidden rounded-xl bg-[#FAF8F3]">
                      <img
                        src={rel.image}
                        alt={pick(rel.altText)}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <div className="mt-2 text-[10px] font-bold text-[#056035]">
                      {pick(relInfo.brand)}
                    </div>
                    <div className="mt-0.5 font-display text-sm font-bold text-[#2B2B2B] group-hover:text-[#056035]">
                      {pick(rel.name)}
                    </div>
                    {relPack && (
                      <div className="mt-1 text-xs font-extrabold text-[#056035]">
                        {formatInr(relPack.estimatedInr)} / {relPack.size}
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
