import React from 'react';
import { AlertTriangle, CheckCircle2, Leaf } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useLang } from '../hooks/useLang';

export const OrganicPage: React.FC = () => {
  const { state } = useAppData();
  const { t, pick, pickList } = useLang();

  return (
    <div className="bg-[#FAFCF8] min-h-screen">
      <section className="bg-white border-b border-[#E5EFE4] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF5E9] px-3 py-1 text-xs font-semibold text-[#164B30]">
              <Leaf className="h-3.5 w-3.5 text-[#237A43]" />
              <span>{t('nav.organic')}</span>
            </div>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#17251B]">
              {t('organicPage.title')}
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#68766B]">
              {t('organicPage.subtitle')}
            </p>
          </div>
          <div className="lg:col-span-4">
            <img
              src="/images/real/organic-farming.jpg"
              alt={t('organicPage.title')}
              className="w-full h-44 object-cover rounded-3xl border border-[#DCEAD9]"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {state.organicTopics.map((topic, idx) => (
          <article
            key={topic.id}
            id={topic.slug}
            className="scroll-mt-28 rounded-3xl border border-[#DCEAD9] bg-white p-6 shadow-xs flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF5E9] font-display text-xs font-bold text-[#237A43] shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h2 className="font-display text-lg font-bold text-[#17251B]">{pick(topic.title)}</h2>
            </div>

            <p className="text-sm text-[#68766B] leading-relaxed">{pick(topic.summary)}</p>

            <div className="rounded-2xl bg-[#FAFCF8] border border-[#E5EFE4] p-4">
              <div className="text-xs font-bold uppercase text-[#164B30] mb-2">
                {t('organicPage.preparation')}
              </div>
              <ul className="space-y-2">
                {pickList(topic.preparationMethod).map((step) => (
                  <li key={step} className="flex items-start gap-2 text-xs text-[#17251B] leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-[#237A43] shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#EAF5E9]/60 border border-[#DCEAD9] p-4">
              <div className="text-xs font-bold uppercase text-[#164B30]">{t('organicPage.uses')}</div>
              <p className="mt-1 text-xs text-[#17251B] leading-relaxed">{pick(topic.appropriateUses)}</p>
            </div>

            <div className="rounded-2xl bg-[#FFFBEB] border border-[#F2D57E] p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-[#8A5A00]">
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>{t('organicPage.limitations')}</span>
              </div>
              <p className="mt-1 text-xs text-[#5C3D00] leading-relaxed">{pick(topic.limitations)}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
