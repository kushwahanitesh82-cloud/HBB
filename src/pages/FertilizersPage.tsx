import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, FlaskConical, Info, ShieldAlert } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useLang } from '../hooks/useLang';
import type { FertilizerItem } from '../types/agriculture';

export const FertilizersPage: React.FC = () => {
  const { state } = useAppData();
  const { t, pick, pickList } = useLang();
  const [searchParams] = useSearchParams();

  const [typeFilter, setTypeFilter] = useState<'all' | FertilizerItem['type']>('all');
  const [activeSlug, setActiveSlug] = useState<string>(searchParams.get('slug') || state.fertilizers[0]?.slug || '');

  const filtered = useMemo(() => {
    return typeFilter === 'all'
      ? state.fertilizers
      : state.fertilizers.filter((f) => f.type === typeFilter);
  }, [state.fertilizers, typeFilter]);

  const activeItem =
    filtered.find((f) => f.slug === activeSlug) || filtered[0] || state.fertilizers[0];

  return (
    <div className="bg-[#FAFCF8] min-h-screen">
      <section className="bg-white border-b border-[#E5EFE4] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF5E9] px-3 py-1 text-xs font-semibold text-[#164B30]">
            <FlaskConical className="h-3.5 w-3.5 text-[#237A43]" />
            <span>{t('nav.fertilizers')}</span>
          </div>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#17251B]">
            {t('fertilizersPage.title')}
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#68766B]">
            {t('fertilizersPage.subtitle')}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {(['all', 'chemical', 'micronutrient', 'organic', 'biofertilizer'] as const).map((tp) => (
              <button
                key={tp}
                type="button"
                onClick={() => setTypeFilter(tp)}
                className={`rounded-full px-4 py-2 text-xs font-semibold cursor-pointer transition-colors ${
                  typeFilter === tp
                    ? 'bg-[#237A43] text-white'
                    : 'bg-[#FAFCF8] border border-[#DCEAD9] text-[#17251B] hover:bg-[#EAF5E9]'
                }`}
              >
                {t(`fertilizersPage.types.${tp}`)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar list */}
        <div className="lg:col-span-4 space-y-2.5">
          {filtered.map((item) => {
            const isSelected = activeItem?.slug === item.slug;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSlug(item.slug)}
                className={`w-full text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#237A43] bg-white shadow-md ring-2 ring-[#237A43]/15'
                    : 'border-[#DCEAD9] bg-white/80 hover:bg-white hover:border-[#64A64E]'
                }`}
              >
                <div className="font-display text-sm font-bold text-[#17251B]">{pick(item.name)}</div>
                <div className="mt-1 text-xs text-[#237A43] font-medium">
                  {pick(item.nutrientComposition)}
                </div>
              </button>
            );
          })}
        </div>

        {/* Detail Card */}
        {activeItem && (
          <div className="lg:col-span-8">
            <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 sm:p-8 shadow-xs space-y-6">
              <div>
                <span className="rounded-full bg-[#EAF5E9] px-3 py-1 text-[11px] font-semibold text-[#164B30]">
                  {t(`fertilizersPage.types.${activeItem.type}`)}
                </span>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-[#17251B]">
                  {pick(activeItem.name)}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#FAFCF8] border border-[#E5EFE4] p-4">
                  <div className="text-xs font-bold text-[#237A43] uppercase">{t('fertilizersPage.fields.whatItIs')}</div>
                  <p className="mt-1.5 text-sm text-[#17251B] leading-relaxed">{pick(activeItem.whatItIs)}</p>
                </div>
                <div className="rounded-2xl bg-[#EAF5E9]/60 border border-[#DCEAD9] p-4">
                  <div className="text-xs font-bold text-[#164B30] uppercase">{t('fertilizersPage.fields.composition')}</div>
                  <p className="mt-1.5 text-sm font-semibold text-[#17251B] leading-relaxed">
                    {pick(activeItem.nutrientComposition)}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-[#164B30] uppercase">
                  {t('fertilizersPage.fields.benefits')}
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {pickList(activeItem.benefits).map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-[#17251B]">
                      <CheckCircle2 className="h-4 w-4 text-[#237A43] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#E5EFE4] p-4">
                  <div className="text-xs font-bold text-[#237A43] uppercase">{t('fertilizersPage.fields.crops')}</div>
                  <p className="mt-1.5 text-sm text-[#17251B]">{pick(activeItem.suitableCrops)}</p>
                </div>
                <div className="rounded-2xl border border-[#E5EFE4] p-4">
                  <div className="text-xs font-bold text-[#237A43] uppercase">{t('fertilizersPage.fields.timing')}</div>
                  <p className="mt-1.5 text-sm text-[#17251B]">{pick(activeItem.applicationTiming)}</p>
                </div>
                <div className="rounded-2xl border border-[#E5EFE4] p-4">
                  <div className="text-xs font-bold text-[#237A43] uppercase">{t('fertilizersPage.fields.method')}</div>
                  <p className="mt-1.5 text-sm text-[#17251B]">{pick(activeItem.applicationMethod)}</p>
                </div>
                <div className="rounded-2xl border border-[#E5EFE4] p-4">
                  <div className="text-xs font-bold text-[#237A43] uppercase">{t('fertilizersPage.fields.deficiency')}</div>
                  <p className="mt-1.5 text-sm text-[#17251B]">{pick(activeItem.deficiencySymptoms)}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#F2D57E] bg-[#FFFBEB] p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#8A5A00] uppercase">
                    <AlertTriangle className="h-4 w-4" />
                    <span>{t('fertilizersPage.fields.overuse')}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C3D00]">{pick(activeItem.overuseRisks)}</p>
                </div>
                <div className="rounded-2xl border border-[#DCEAD9] bg-[#EAF5E9]/50 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#164B30] uppercase">
                    <ShieldAlert className="h-4 w-4 text-[#237A43]" />
                    <span>{t('fertilizersPage.fields.safety')}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#17251B]">{pick(activeItem.safetyPrecautions)}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-2xl bg-[#FAFCF8] border border-[#E5EFE4] p-3.5 text-xs text-[#68766B]">
                <Info className="h-4 w-4 text-[#237A43] shrink-0 mt-0.5" />
                <span>{t('common.icarkvkNotice')}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
