import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  Archive,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Clock,
  FlaskConical,
  HelpCircle,
  Info,
  Layers,
  MessageCircle,
  ShieldAlert,
  ShieldCheck,
  Sprout,
  Target,
  Wrench,
} from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useWhatsApp } from '../context/WhatsAppContext';
import { AGRI_SECTIONS_MAP, findAgriProductBySlug, getProductsBySection } from '../data/agriCatalogueAll';
import { useLang } from '../hooks/useLang';

export const AgriProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { state } = useAppData();
  const { openProductEnquiry } = useWhatsApp();
  const { lang, t, pick, pickList } = useLang();

  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  const product = slug ? findAgriProductBySlug(slug, state.customAgriProducts || []) : undefined;

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <AlertTriangle className="mx-auto h-12 w-12 text-[#D97706]" />
        <h1 className="mt-4 font-display text-2xl font-extrabold text-[#17251B]">
          {t('agriCatalogue.noResults')}
        </h1>
        <Link
          to="/fertilizers"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#237A43] px-6 py-3 text-sm font-bold text-white hover:bg-[#164B30]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t('agriCatalogue.backToSection')}</span>
        </Link>
      </div>
    );
  }

  const sectionMeta = AGRI_SECTIONS_MAP[product.section];
  const related = getProductsBySection(product.section, state.customAgriProducts || [])
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4);

  const gallery = product.galleryImages.length > 0 ? product.galleryImages : [product.image];
  const currentImg = gallery[activeImgIdx] || product.image;

  const enquiryText = `${t('agriCatalogue.enquiryMessagePrefix')}\n• ${product.name.en} (${product.name.hi})\n• ${pick(product.activeIngredient)}`;

  return (
    <div className="bg-[#FAFCF8] min-h-screen pb-16">
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-[#E5EFE4]">
        <div className="mx-auto max-w-7xl px-4 py-3.5 sm:px-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#68766B]">
            <Link to="/" className="hover:text-[#237A43]">{t('nav.home')}</Link>
            <span>/</span>
            <Link to={sectionMeta.route} className="hover:text-[#237A43] font-semibold text-[#164B30]">
              {pick(sectionMeta.shortName)}
            </Link>
            <span>/</span>
            <span className="text-[#17251B] font-bold">{pick(product.name)}</span>
          </div>
          <Link
            to={sectionMeta.route}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#237A43] hover:text-[#164B30]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t('agriCatalogue.backToSection')}</span>
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        {/* CIB&RC Regulatory Alert Banner (when present) */}
        {(product.registrationStatusNote || sectionMeta.safetyNote) && (
          <div className="mb-6 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-4 flex items-start gap-3 text-xs sm:text-sm text-[#78350F]">
            <ShieldAlert className="h-5 w-5 shrink-0 text-[#D97706] mt-0.5" />
            <div>
              <strong className="font-bold">{t('agriCatalogue.cibrcNoticeTitle')}: </strong>
              <span>
                {product.registrationStatusNote
                  ? pick(product.registrationStatusNote)
                  : pick(sectionMeta.safetyNote)}
              </span>
            </div>
          </div>
        )}

        {/* Top Summary Split Card: Gallery Left + Core Info & WhatsApp Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Product Image Gallery */}
          <div className="lg:col-span-5 space-y-3">
            <div className="overflow-hidden rounded-3xl border border-[#DCEAD9] bg-white p-2 shadow-sm">
              <div className="aspect-[3/2] overflow-hidden rounded-2xl bg-[#F5F9F5]">
                <img
                  src={currentImg}
                  alt={pick(product.altText)}
                  className="h-full w-full object-cover"
                />
              </div>
              {product.isGenericImage && (
                <div className="mt-2 flex items-center gap-2 rounded-xl bg-[#FAFCF8] px-3 py-2 text-[11px] text-[#68766B]">
                  <Info className="h-3.5 w-3.5 shrink-0 text-[#237A43]" />
                  <span>{t('agriCatalogue.genericImageNotice')}</span>
                </div>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {gallery.map((src, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    className={`h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 cursor-pointer ${
                      activeImgIdx === idx ? 'border-[#237A43]' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={src} alt={pick(product.altText)} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Names, Category, Active Ingredient, Descriptions, Purpose & Actions */}
          <div className="lg:col-span-7 rounded-3xl border border-[#DCEAD9] bg-white p-6 sm:p-8 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={sectionMeta.route}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF5E9] px-3.5 py-1 text-xs font-bold text-[#164B30] hover:bg-[#237A43] hover:text-white transition-colors"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>{pick(sectionMeta.shortName)}</span>
              </Link>
              <span className="rounded-full bg-[#FAFCF8] border border-[#DCEAD9] px-3 py-1 text-xs font-semibold text-[#237A43]">
                {pick(product.subTypeLabel)}
              </span>
            </div>

            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#17251B] leading-tight">
                {lang === 'hi' ? product.name.hi : product.name.en}
              </h1>
              <p className="mt-1 text-base font-bold text-[#68766B]">
                {lang === 'hi' ? product.name.en : product.name.hi}
              </p>
            </div>

            {/* Active Ingredient Box */}
            <div className="rounded-2xl bg-[#EAF5E9]/70 border border-[#CFE4CE] p-4 flex items-start gap-3">
              <FlaskConical className="h-5 w-5 shrink-0 text-[#237A43] mt-0.5" />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#164B30]">
                  {t('agriCatalogue.detailFields.activeIngredient')}
                </div>
                <div className="mt-0.5 text-sm font-bold text-[#17251B]">
                  {pick(product.activeIngredient)}
                </div>
              </div>
            </div>

            {/* Bilingual Description Cards (Hindi & English clearly shown) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="rounded-2xl bg-[#FAFCF8] border border-[#E6F0E4] p-4">
                <div className="text-[11px] font-bold uppercase text-[#237A43] mb-1">हिन्दी विवरण</div>
                <p className="text-xs sm:text-sm text-[#17251B] leading-relaxed">
                  {product.detailedDescription.hi}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAFCF8] border border-[#E6F0E4] p-4">
                <div className="text-[11px] font-bold uppercase text-[#237A43] mb-1">English Description</div>
                <p className="text-xs sm:text-sm text-[#17251B] leading-relaxed">
                  {product.detailedDescription.en}
                </p>
              </div>
            </div>

            {/* Purpose & Suitable Crops */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-2xl border border-[#E6F0E4] p-4">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#164B30]">
                  <Target className="h-4 w-4 text-[#237A43]" />
                  <span>{t('agriCatalogue.detailFields.purpose')}</span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-[#17251B] leading-relaxed">
                  {pick(product.purpose)}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E6F0E4] p-4">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#164B30]">
                  <Sprout className="h-4 w-4 text-[#237A43]" />
                  <span>{t('agriCatalogue.detailFields.suitableCrops')}</span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-[#17251B] leading-relaxed">
                  {pick(product.suitableCrops)}
                </p>
              </div>
            </div>

            {/* WhatsApp Order / Enquiry CTA */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openProductEnquiry(`${product.name.en} (${product.name.hi})`, enquiryText)}
                className="inline-flex items-center gap-2 rounded-full bg-[#237A43] px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#164B30] transition-colors cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t('agriCatalogue.whatsappEnquiry')}</span>
              </button>
              <Link
                to={sectionMeta.route}
                className="inline-flex items-center gap-2 rounded-full border border-[#DCEAD9] bg-[#FAFCF8] px-5 py-3.5 text-sm font-bold text-[#17251B] hover:bg-[#EAF5E9] transition-colors"
              >
                <span>{t('agriCatalogue.backToSection')}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* All Detailed Technical Fields Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Target Pests / Diseases / Deficiencies */}
          <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#164B30]">
              <Target className="h-5 w-5 text-[#237A43]" />
              <h2>{t('agriCatalogue.detailFields.targets')}</h2>
            </div>
            <p className="mt-3 text-sm text-[#17251B] leading-relaxed">
              {pick(product.targetPestsOrDiseases)}
            </p>
          </div>

          {/* Key Benefits */}
          <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#164B30]">
              <CheckCircle2 className="h-5 w-5 text-[#237A43]" />
              <h2>{t('agriCatalogue.detailFields.benefits')}</h2>
            </div>
            <ul className="mt-3 space-y-2">
              {pickList(product.benefits).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-[#17251B]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#237A43] mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Application Method */}
          <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#164B30]">
              <Wrench className="h-5 w-5 text-[#237A43]" />
              <h2>{t('agriCatalogue.detailFields.applicationMethod')}</h2>
            </div>
            <p className="mt-3 text-sm text-[#17251B] leading-relaxed">
              {pick(product.applicationMethod)}
            </p>
          </div>

          {/* Label-Approved Dosage */}
          <div className="rounded-3xl border border-[#CFE4CE] bg-[#EAF5E9]/50 p-6 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#164B30]">
              <FlaskConical className="h-5 w-5 text-[#237A43]" />
              <h2>{t('agriCatalogue.detailFields.dosage')}</h2>
            </div>
            <p className="mt-3 text-sm font-medium text-[#17251B] leading-relaxed">
              {pick(product.labelApprovedDosage)}
            </p>
          </div>

          {/* Limitations & Precautions */}
          <div className="rounded-3xl border border-[#FDE68A] bg-[#FFFBEB] p-6 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#92400E]">
              <AlertTriangle className="h-5 w-5 text-[#D97706]" />
              <h2>{t('agriCatalogue.detailFields.limitations')}</h2>
            </div>
            <p className="mt-3 text-sm text-[#78350F] leading-relaxed">
              {pick(product.limitationsAndPrecautions)}
            </p>
          </div>

          {/* Safety & PPE Instructions */}
          <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#164B30]">
              <ShieldCheck className="h-5 w-5 text-[#237A43]" />
              <h2>{t('agriCatalogue.detailFields.safety')}</h2>
            </div>
            <p className="mt-3 text-sm text-[#17251B] leading-relaxed">
              {pick(product.safetyInstructions)}
            </p>
          </div>

          {/* Pre-Harvest Waiting Period */}
          <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#164B30]">
              <Clock className="h-5 w-5 text-[#237A43]" />
              <h2>{t('agriCatalogue.detailFields.waitingPeriod')}</h2>
            </div>
            <p className="mt-3 text-sm text-[#17251B] leading-relaxed">
              {pick(product.waitingPeriod)}
            </p>
          </div>

          {/* Storage Instructions */}
          <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#164B30]">
              <Archive className="h-5 w-5 text-[#237A43]" />
              <h2>{t('agriCatalogue.detailFields.storage')}</h2>
            </div>
            <p className="mt-3 text-sm text-[#17251B] leading-relaxed">
              {pick(product.storageInstructions)}
            </p>
          </div>
        </div>

        {/* Frequently Asked Questions */}
        {product.faqs.length > 0 && (
          <div className="mt-8 rounded-3xl border border-[#DCEAD9] bg-white p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2 text-base font-extrabold text-[#164B30]">
              <HelpCircle className="h-5 w-5 text-[#237A43]" />
              <h2>{t('agriCatalogue.detailFields.faqs')}</h2>
            </div>
            <div className="mt-4 divide-y divide-[#EDF4EC]">
              {product.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={idx} className="py-3.5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left font-bold text-sm text-[#17251B] cursor-pointer"
                    >
                      <span>{pick(faq.question)}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#237A43] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-sm text-[#4F5D52] leading-relaxed">{pick(faq.answer)}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Related Products in the Same Section */}
        {related.length > 0 && (
          <div className="mt-10">
            <h2 className="font-display text-xl font-extrabold text-[#17251B]">
              {t('agriCatalogue.relatedProducts')}
            </h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/product/${rel.slug}`}
                  className="group rounded-2xl border border-[#DCEAD9] bg-white p-3 hover:border-[#237A43] hover:shadow-md transition-all"
                >
                  <div className="aspect-[3/2] overflow-hidden rounded-xl bg-[#F5F9F5]">
                    <img
                      src={rel.image}
                      alt={pick(rel.altText)}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-2.5 font-display text-sm font-bold text-[#17251B] group-hover:text-[#237A43]">
                    {pick(rel.name)}
                  </div>
                  <div className="text-[11px] text-[#68766B] line-clamp-1">
                    {pick(rel.activeIngredient)}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
