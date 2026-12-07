import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, Bug, ChevronDown, Info, MessageCircle, Sprout } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { CropVisualIcon, DiseaseSymptomDiagram } from '../components/VisualBadges';
import { useAppData } from '../context/AppDataContext';
import { useWhatsApp } from '../context/WhatsAppContext';
import { useLang } from '../hooks/useLang';

export const CropDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { state } = useAppData();
  const { openProductEnquiry } = useWhatsApp();
  const { t, pick, pickList } = useLang();

  const crop = state.crops.find((c) => c.slug === slug);

  if (!crop) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-[#17251B]">{t('common.noResults')}</h1>
        <Link
          to="/crops"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#237A43] px-5 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t('common.backToList')}</span>
        </Link>
      </div>
    );
  }

  const relatedProducts = state.products.filter((p) => p.cropSlug === crop.slug);
  const relatedDiseases = state.diseases.filter((d) => d.cropSlug === crop.slug);
  const stages = pickList(crop.growthStages);

  const textSections = [
    { id: 'intro', title: t('cropGuide.sections.intro'), body: pick(crop.introduction) },
    { id: 'climate', title: t('cropGuide.sections.climate'), body: pick(crop.suitableClimate) },
    { id: 'sowingSeason', title: t('cropGuide.sections.sowingSeason'), body: pick(crop.bestSowingSeason) },
    { id: 'soil', title: t('cropGuide.sections.soil'), body: pick(crop.soilRequirements) },
    { id: 'fieldPrep', title: t('cropGuide.sections.fieldPrep'), body: pick(crop.fieldPreparation) },
    { id: 'seedQty', title: t('cropGuide.sections.seedQty'), body: pick(crop.seedQuantity) },
    { id: 'seedTreatment', title: t('cropGuide.sections.seedTreatment'), body: pick(crop.seedTreatment) },
    { id: 'sowingMethod', title: t('cropGuide.sections.sowingMethod'), body: pick(crop.sowingMethods) },
    { id: 'spacing', title: t('cropGuide.sections.spacing'), body: pick(crop.plantSpacing) },
    { id: 'irrigation', title: t('cropGuide.sections.irrigation'), body: pick(crop.irrigationSchedule) },
    { id: 'fertilizer', title: t('cropGuide.sections.fertilizer'), body: pick(crop.fertilizerRequirements) },
    { id: 'weed', title: t('cropGuide.sections.weed'), body: pick(crop.weedManagement) },
    { id: 'pests', title: t('cropGuide.sections.pests'), body: pick(crop.pestIdentification) },
    { id: 'diseases', title: t('cropGuide.sections.diseases'), body: pick(crop.diseaseIdentification) },
    { id: 'protection', title: t('cropGuide.sections.protection'), body: pick(crop.cropProtection) },
    { id: 'harvesting', title: t('cropGuide.sections.harvesting'), body: pick(crop.harvestingTime) },
    { id: 'storage', title: t('cropGuide.sections.storage'), body: pick(crop.storageMethods) },
    { id: 'prosCons', title: t('cropGuide.sections.prosCons'), body: pick(crop.advantagesAndLimitations) },
  ];

  return (
    <div className="bg-[#FAFCF8] min-h-screen">
      {/* Hero Banner */}
      <section className="bg-white border-b border-[#E5EFE4] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            to="/crops"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#237A43] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t('nav.allCrops')}</span>
          </Link>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <CropVisualIcon slug={crop.slug} category={crop.category} accent={crop.accentColor} />
                <div>
                  <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#17251B]">
                    {pick(crop.name)}
                  </h1>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[#68766B]">
                    <span>
                      <strong className="text-[#17251B]">{t('cropGuide.scientificLabel')}:</strong>{' '}
                      <em>{crop.scientificName}</em>
                    </span>
                    <span>•</span>
                    <span className="rounded-full bg-[#EAF5E9] px-2.5 py-0.5 font-semibold text-[#164B30]">
                      {t('cropGuide.seasonLabel')}:{' '}
                      {crop.season === 'all' ? t('common.all') : t(`common.${crop.season}`)}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-base text-[#68766B] leading-relaxed">{pick(crop.shortTagline)}</p>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openProductEnquiry(pick(crop.name))}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#237A43] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#164B30] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t('common.whatsappOrder')}</span>
                </button>
                <Link
                  to="/calendar"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#DCEAD9] bg-[#FAFCF8] px-5 py-2.5 text-xs font-semibold text-[#164B30] hover:bg-[#EAF5E9]"
                >
                  <span>{t('nav.calendar')}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-3xl border border-[#DCEAD9] bg-[#EAF5E9] shadow-sm">
                <img src={crop.image} alt={pick(crop.name)} className="h-52 w-full object-cover" />
              </div>
            </div>
          </div>

          {/* Regional ICAR/KVK Disclaimer */}
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#DCEAD9] bg-[#EAF5E9]/70 p-4 text-xs text-[#164B30] leading-relaxed">
            <Info className="h-4 w-4 text-[#237A43] shrink-0 mt-0.5" />
            <div>{pick(crop.regionalDisclaimer)}</div>
          </div>
        </div>
      </section>

      {/* Main Content with Sticky Sidebar TOC */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* TOC Sidebar */}
        <aside className="lg:col-span-4 xl:col-span-3">
          <div className="sticky top-28 rounded-3xl border border-[#DCEAD9] bg-white p-5 shadow-xs">
            <div className="flex items-center gap-2 font-display text-sm font-bold text-[#17251B]">
              <BookOpen className="h-4 w-4 text-[#237A43]" />
              <span>{t('cropGuide.tocTitle')}</span>
            </div>
            <nav className="mt-3 max-h-[68vh] overflow-y-auto space-y-1 pr-1">
              {[
                { id: 'intro', label: t('cropGuide.sections.intro') },
                { id: 'varieties', label: t('cropGuide.sections.varieties') },
                ...textSections.slice(1, 15).map((s) => ({ id: s.id, label: s.title })),
                { id: 'growthStages', label: t('cropGuide.sections.growthStages') },
                ...textSections.slice(15).map((s) => ({ id: s.id, label: s.title })),
                { id: 'faqs', label: t('cropGuide.sections.faqs') },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block rounded-lg px-2.5 py-1.5 text-xs text-[#68766B] hover:bg-[#EAF5E9] hover:text-[#164B30] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* 21 A-to-Z Sections */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-6">
          {/* 1. Intro */}
          <div id="intro" className="scroll-mt-28 rounded-3xl border border-[#DCEAD9] bg-white p-6">
            <h2 className="font-display text-lg font-bold text-[#164B30]">{t('cropGuide.sections.intro')}</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#17251B]">{pick(crop.introduction)}</p>
          </div>

          {/* 2. Popular Varieties */}
          <div id="varieties" className="scroll-mt-28 rounded-3xl border border-[#DCEAD9] bg-white p-6">
            <h2 className="font-display text-lg font-bold text-[#164B30]">{t('cropGuide.sections.varieties')}</h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {crop.popularVarieties.map((v) => (
                <div key={v.name} className="rounded-2xl border border-[#E5EFE4] bg-[#FAFCF8] p-4">
                  <div className="flex items-center gap-2 font-display text-sm font-bold text-[#237A43]">
                    <Sprout className="h-4 w-4 shrink-0" />
                    <span>{v.name}</span>
                  </div>
                  <div className="mt-1.5 text-xs font-semibold text-[#17251B]">{pick(v.regionNote)}</div>
                  <p className="mt-1 text-xs text-[#68766B]">{pick(v.traits)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 3–16 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {textSections.slice(1, 15).map((sec) => (
              <div key={sec.id} id={sec.id} className="scroll-mt-28 rounded-3xl border border-[#DCEAD9] bg-white p-6">
                <h2 className="font-display text-base font-bold text-[#164B30]">{sec.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#17251B]">{sec.body}</p>
              </div>
            ))}
          </div>

          {/* 17. Growth Stages Timeline Visual */}
          <div id="growthStages" className="scroll-mt-28 rounded-3xl border border-[#DCEAD9] bg-white p-6">
            <h2 className="font-display text-lg font-bold text-[#164B30]">{t('cropGuide.sections.growthStages')}</h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {stages.map((st, idx) => (
                <div key={st} className="flex items-center gap-3 rounded-2xl border border-[#E5EFE4] bg-[#EAF5E9]/50 p-3.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#237A43] text-xs font-bold text-white shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-semibold text-[#17251B]">{st}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 18–20 */}
          <div className="grid grid-cols-1 gap-5">
            {textSections.slice(15).map((sec) => (
              <div key={sec.id} id={sec.id} className="scroll-mt-28 rounded-3xl border border-[#DCEAD9] bg-white p-6">
                <h2 className="font-display text-base font-bold text-[#164B30]">{sec.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#17251B]">{sec.body}</p>
              </div>
            ))}
          </div>

          {/* 21. Crop FAQs */}
          <div id="faqs" className="scroll-mt-28 rounded-3xl border border-[#DCEAD9] bg-white p-6">
            <h2 className="font-display text-lg font-bold text-[#164B30]">{t('cropGuide.sections.faqs')}</h2>
            <div className="mt-4 space-y-3">
              {crop.faqs.map((f, idx) => (
                <details key={idx} className="group rounded-2xl border border-[#E5EFE4] bg-[#FAFCF8] p-4" open={idx === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-[#17251B]">
                    <span>{pick(f.question)}</span>
                    <ChevronDown className="h-4 w-4 text-[#237A43] shrink-0" />
                  </summary>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#68766B]">{pick(f.answer)}</p>
                </details>
              ))}
            </div>
          </div>

          {/* Related Diseases */}
          {relatedDiseases.length > 0 && (
            <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-[#17251B] flex items-center gap-2">
                  <Bug className="h-5 w-5 text-[#237A43]" />
                  <span>{t('cropGuide.relatedDiseases')}</span>
                </h2>
                <Link to="/diseases" className="text-xs font-semibold text-[#237A43] hover:underline">
                  {t('common.exploreMore')}
                </Link>
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedDiseases.map((d) => (
                  <Link
                    key={d.id}
                    to={`/diseases?slug=${d.slug}`}
                    className="rounded-2xl border border-[#E5EFE4] bg-[#FAFCF8] p-4 hover:border-[#237A43] transition-colors"
                  >
                    <DiseaseSymptomDiagram pattern={d.visualPattern} type={d.type} />
                    <h3 className="mt-3 font-display text-sm font-bold text-[#17251B]">{pick(d.name)}</h3>
                    <p className="mt-1 text-xs text-[#68766B] line-clamp-2">{pick(d.symptoms)}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div>
              <h2 className="font-display text-xl font-bold text-[#17251B] mb-4">
                {t('cropGuide.relatedProducts')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
