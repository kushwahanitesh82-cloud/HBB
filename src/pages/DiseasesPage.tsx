import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, Bug, CheckCircle2, Search } from 'lucide-react';
import { DiseaseSymptomDiagram } from '../components/VisualBadges';
import { useAppData } from '../context/AppDataContext';
import { useLang } from '../hooks/useLang';

export const DiseasesPage: React.FC = () => {
  const { state } = useAppData();
  const { t, pick, pickList } = useLang();
  const [searchParams] = useSearchParams();

  const [cropFilter, setCropFilter] = useState<string>('all');
  const [query, setQuery] = useState(searchParams.get('slug')?.replace(/-/g, ' ') || '');

  const diseaseCrops = [
    { slug: 'all', label: t('common.all') },
    { slug: 'wheat', label: pick(state.crops.find((c) => c.slug === 'wheat')?.name) || 'Wheat' },
    { slug: 'rice', label: pick(state.crops.find((c) => c.slug === 'rice')?.name) || 'Rice' },
    { slug: 'mustard', label: pick(state.crops.find((c) => c.slug === 'mustard')?.name) || 'Mustard' },
    { slug: 'tomato', label: pick(state.crops.find((c) => c.slug === 'tomato')?.name) || 'Tomato' },
    { slug: 'chilli', label: pick(state.crops.find((c) => c.slug === 'chilli')?.name) || 'Chilli' },
    { slug: 'maize', label: pick(state.crops.find((c) => c.slug === 'maize')?.name) || 'Maize' },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.diseases.filter((d) => {
      const cropOk = cropFilter === 'all' || d.cropSlug === cropFilter;
      const qOk =
        !q ||
        d.name.hi.toLowerCase().includes(q) ||
        d.name.en.toLowerCase().includes(q) ||
        d.affectedCrop.hi.toLowerCase().includes(q) ||
        d.affectedCrop.en.toLowerCase().includes(q) ||
        d.symptoms.hi.toLowerCase().includes(q) ||
        d.symptoms.en.toLowerCase().includes(q) ||
        d.slug.replace(/-/g, ' ').includes(q);
      return cropOk && qOk;
    });
  }, [state.diseases, cropFilter, query]);

  return (
    <div className="bg-[#FAFCF8] min-h-screen">
      <section className="bg-white border-b border-[#E5EFE4] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF5E9] px-3 py-1 text-xs font-semibold text-[#164B30]">
            <Bug className="h-3.5 w-3.5 text-[#237A43]" />
            <span>{t('nav.diseases')}</span>
          </div>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#17251B]">
            {t('diseasesPage.title')}
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#68766B]">
            {t('diseasesPage.subtitle')}
          </p>

          {/* Diagnostic Disclaimer */}
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#F2D57E] bg-[#FFFBEB] p-4">
            <AlertCircle className="h-5 w-5 text-[#B45309] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-xs sm:text-sm font-bold text-[#78350F]">
                {t('diseasesPage.disclaimerTitle')}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#78350F]">
                {t('diseasesPage.disclaimerText')}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col lg:flex-row gap-4 justify-between">
            <div className="flex flex-wrap gap-2">
              {diseaseCrops.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => setCropFilter(c.slug)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold cursor-pointer transition-colors ${
                    cropFilter === c.slug
                      ? 'bg-[#237A43] text-white'
                      : 'bg-[#FAFCF8] border border-[#DCEAD9] text-[#17251B] hover:bg-[#EAF5E9]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#68766B]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('diseasesPage.searchPlaceholder')}
                className="w-full rounded-xl border border-[#DCEAD9] bg-[#FAFCF8] py-2.5 pl-10 pr-4 text-sm focus:border-[#237A43] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#DCEAD9] bg-white p-10 text-center text-sm text-[#68766B]">
            {t('common.noResults')}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filtered.map((dis) => (
              <article
                key={dis.id}
                className="rounded-3xl border border-[#DCEAD9] bg-white p-6 shadow-xs flex flex-col gap-4"
              >
                <DiseaseSymptomDiagram pattern={dis.visualPattern} type={dis.type} />

                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      to={`/crops/${dis.cropSlug}`}
                      className="inline-block rounded-full bg-[#EAF5E9] px-3 py-0.5 text-[11px] font-semibold text-[#164B30] hover:bg-[#237A43] hover:text-white"
                    >
                      {t('diseasesPage.fields.affectedCrop')}: {pick(dis.affectedCrop)}
                    </Link>
                    <h2 className="mt-2 font-display text-lg font-bold text-[#17251B]">
                      {pick(dis.name)}
                    </h2>
                  </div>
                </div>

                <div className="space-y-3 text-xs sm:text-sm">
                  <div className="rounded-2xl bg-[#FAFCF8] border border-[#E5EFE4] p-3.5">
                    <div className="font-bold text-[#164B30]">{t('diseasesPage.fields.symptoms')}</div>
                    <p className="mt-1 text-[#17251B] leading-relaxed">{pick(dis.symptoms)}</p>
                  </div>

                  <div className="rounded-2xl bg-[#FAFCF8] border border-[#E5EFE4] p-3.5">
                    <div className="font-bold text-[#164B30]">{t('diseasesPage.fields.causes')}</div>
                    <p className="mt-1 text-[#68766B] leading-relaxed">{pick(dis.possibleCauses)}</p>
                  </div>

                  <div>
                    <div className="font-bold text-[#164B30] mb-1.5">{t('diseasesPage.fields.prevention')}</div>
                    <ul className="space-y-1">
                      {pickList(dis.preventionMethods).map((p) => (
                        <li key={p} className="flex items-start gap-2 text-xs text-[#17251B]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#237A43] shrink-0 mt-0.5" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-[#EAF5E9]/60 border border-[#DCEAD9] p-3.5">
                    <div className="font-bold text-[#164B30]">{t('diseasesPage.fields.idm')}</div>
                    <p className="mt-1 text-xs text-[#17251B] leading-relaxed">{pick(dis.integratedManagement)}</p>
                  </div>

                  <div className="rounded-2xl bg-[#FFFBEB] border border-[#F2D57E] p-3.5">
                    <div className="font-bold text-[#8A5A00]">{t('diseasesPage.fields.treatment')}</div>
                    <p className="mt-1 text-xs text-[#5C3D00] leading-relaxed">{pick(dis.verifiedTreatmentOptions)}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
