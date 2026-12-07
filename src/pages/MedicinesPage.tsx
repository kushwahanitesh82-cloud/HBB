import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertOctagon, Leaf, MessageCircle, ShieldCheck } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useWhatsApp } from '../context/WhatsAppContext';
import { useLang } from '../hooks/useLang';
import type { MedicineCategoryId } from '../types/agriculture';

export const MedicinesPage: React.FC = () => {
  const { state } = useAppData();
  const { openProductEnquiry } = useWhatsApp();
  const { t, pick } = useLang();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCat = (searchParams.get('category') as MedicineCategoryId | 'all') || 'all';
  const [selectedCat, setSelectedCat] = useState<MedicineCategoryId | 'all'>(initialCat);

  const handleSelectCat = (cat: MedicineCategoryId | 'all') => {
    setSelectedCat(cat);
    if (cat === 'all') searchParams.delete('category');
    else searchParams.set('category', cat);
    setSearchParams(searchParams, { replace: true });
  };

  const filtered = useMemo(() => {
    return selectedCat === 'all'
      ? state.medicines
      : state.medicines.filter((m) => m.category === selectedCat);
  }, [state.medicines, selectedCat]);

  return (
    <div className="bg-[#FAFCF8] min-h-screen">
      <section className="bg-white border-b border-[#E5EFE4] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF5E9] px-3 py-1 text-xs font-semibold text-[#164B30]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#237A43]" />
            <span>{t('nav.medicines')}</span>
          </div>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#17251B]">
            {t('medicinesPage.title')}
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#68766B]">
            {t('medicinesPage.subtitle')}
          </p>

          {/* Mandatory Safety Banner */}
          <div className="mt-6 flex items-start gap-3 rounded-2xl border-2 border-[#EABF45] bg-[#FFFBEB] p-4 sm:p-5">
            <AlertOctagon className="h-6 w-6 text-[#B45309] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-sm font-bold text-[#78350F]">
                {t('medicinesPage.safetyBannerTitle')}
              </h2>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#78350F]">
                {t('medicinesPage.safetyBannerText')}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {(
              [
                'all',
                'insecticides',
                'fungicides',
                'herbicides',
                'seed-treatment',
                'bio-control',
                'pgr',
              ] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleSelectCat(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold cursor-pointer transition-colors ${
                  selectedCat === cat
                    ? 'bg-[#237A43] text-white'
                    : 'bg-[#FAFCF8] border border-[#DCEAD9] text-[#17251B] hover:bg-[#EAF5E9]'
                }`}
              >
                {t(`medicinesPage.categories.${cat}`)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-6">
        {filtered.map((med) => (
          <article
            key={med.id}
            id={med.slug}
            className="rounded-3xl border border-[#DCEAD9] bg-white p-6 sm:p-7 shadow-xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EDF3EC] pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF5E9] px-3 py-1 text-[11px] font-semibold text-[#164B30]">
                  <Leaf className="h-3 w-3 text-[#237A43]" />
                  <span>{t(`medicinesPage.categories.${med.category}`)}</span>
                </span>
                <h2 className="mt-2 font-display text-xl font-bold text-[#17251B]">{pick(med.name)}</h2>
                <p className="mt-1 text-xs font-semibold text-[#237A43]">
                  {t('medicinesPage.fields.activeIngredient')}: {pick(med.activeIngredient)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openProductEnquiry(pick(med.name))}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#237A43] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#164B30] shrink-0 cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t('common.whatsappOrder')}</span>
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="rounded-2xl bg-[#FAFCF8] border border-[#E5EFE4] p-4">
                <div className="font-bold text-[#164B30]">{t('medicinesPage.fields.target')}</div>
                <p className="mt-1 text-[#17251B] leading-relaxed">{pick(med.targetPestOrDisease)}</p>
              </div>
              <div className="rounded-2xl bg-[#FAFCF8] border border-[#E5EFE4] p-4">
                <div className="font-bold text-[#164B30]">{t('medicinesPage.fields.crops')}</div>
                <p className="mt-1 text-[#17251B] leading-relaxed">{pick(med.suitableCrops)}</p>
              </div>
              <div className="rounded-2xl bg-[#FAFCF8] border border-[#E5EFE4] p-4">
                <div className="font-bold text-[#164B30]">{t('medicinesPage.fields.method')}</div>
                <p className="mt-1 text-[#17251B] leading-relaxed">{pick(med.applicationMethod)}</p>
              </div>
              <div className="rounded-2xl bg-[#FFFBEB] border border-[#F2D57E] p-4">
                <div className="font-bold text-[#8A5A00]">{t('medicinesPage.fields.dosage')}</div>
                <p className="mt-1 text-[#5C3D00] leading-relaxed">{pick(med.labelApprovedDosage)}</p>
              </div>
              <div className="rounded-2xl bg-[#FAFCF8] border border-[#E5EFE4] p-4">
                <div className="font-bold text-[#164B30]">{t('medicinesPage.fields.phi')}</div>
                <p className="mt-1 text-[#17251B] leading-relaxed">{pick(med.waitingPeriodPHI)}</p>
              </div>
              <div className="rounded-2xl bg-[#FAFCF8] border border-[#E5EFE4] p-4">
                <div className="font-bold text-[#164B30]">{t('medicinesPage.fields.safety')}</div>
                <p className="mt-1 text-[#17251B] leading-relaxed">{pick(med.safetyInstructions)}</p>
              </div>
              <div className="rounded-2xl bg-[#EAF5E9]/50 border border-[#DCEAD9] p-4 md:col-span-1">
                <div className="font-bold text-[#164B30]">{t('medicinesPage.fields.environment')}</div>
                <p className="mt-1 text-[#17251B] leading-relaxed">{pick(med.environmentalPrecautions)}</p>
              </div>
              <div className="rounded-2xl bg-[#EAF5E9]/50 border border-[#DCEAD9] p-4 md:col-span-2">
                <div className="font-bold text-[#164B30]">{t('medicinesPage.fields.resistance')}</div>
                <p className="mt-1 text-[#17251B] leading-relaxed">{pick(med.resistanceManagement)}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
