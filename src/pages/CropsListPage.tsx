import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Search } from 'lucide-react';
import { CropVisualIcon } from '../components/VisualBadges';
import { useAppData } from '../context/AppDataContext';
import { useLang } from '../hooks/useLang';
import type { SeedCategoryId } from '../types/agriculture';

export const CropsListPage: React.FC = () => {
  const { state } = useAppData();
  const { t, pick } = useLang();
  const [cat, setCat] = useState<SeedCategoryId | 'all'>('all');
  const [season, setSeason] = useState<'all' | 'kharif' | 'rabi' | 'zaid'>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.crops.filter((c) => {
      const catOk = cat === 'all' || c.category === cat;
      const seasonOk = season === 'all' || c.season === season || c.season === 'all';
      const qOk =
        !q ||
        c.name.hi.toLowerCase().includes(q) ||
        c.name.en.toLowerCase().includes(q) ||
        c.scientificName.toLowerCase().includes(q);
      return catOk && seasonOk && qOk;
    });
  }, [state.crops, cat, season, query]);

  return (
    <div className="bg-[#FAFCF8] min-h-screen">
      <section className="bg-white border-b border-[#E5EFE4] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF5E9] px-3 py-1 text-xs font-semibold text-[#164B30]">
            <BookOpen className="h-3.5 w-3.5 text-[#237A43]" />
            <span>{t('nav.crops')}</span>
          </div>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#17251B]">
            {t('nav.allCrops')} ({state.crops.length})
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#68766B]">
            {t('home.popularCropsSubtitle')}
          </p>

          <div className="mt-6 flex flex-col lg:flex-row gap-4 justify-between">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCat('all')}
                className={`rounded-full px-4 py-2 text-xs font-semibold cursor-pointer ${
                  cat === 'all'
                    ? 'bg-[#237A43] text-white'
                    : 'bg-[#FAFCF8] border border-[#DCEAD9] text-[#17251B] hover:bg-[#EAF5E9]'
                }`}
              >
                {t('common.all')}
              </button>
              {state.categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCat(c.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold cursor-pointer ${
                    cat === c.id
                      ? 'bg-[#237A43] text-white'
                      : 'bg-[#FAFCF8] border border-[#DCEAD9] text-[#17251B] hover:bg-[#EAF5E9]'
                  }`}
                >
                  {pick(c.name)}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={season}
                onChange={(e) => setSeason(e.target.value as 'all' | 'kharif' | 'rabi' | 'zaid')}
                className="rounded-xl border border-[#DCEAD9] bg-[#FAFCF8] px-3 py-2 text-xs font-semibold text-[#17251B]"
              >
                <option value="all">{t('common.season')}: {t('common.all')}</option>
                <option value="kharif">{t('common.kharif')}</option>
                <option value="rabi">{t('common.rabi')}</option>
                <option value="zaid">{t('common.zaid')}</option>
              </select>

              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#68766B]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('common.search')}
                  className="w-full rounded-xl border border-[#DCEAD9] bg-[#FAFCF8] py-2 pl-10 pr-3 text-sm focus:border-[#237A43] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#DCEAD9] bg-white p-10 text-center text-sm text-[#68766B]">
            {t('common.noResults')}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((crop) => (
              <Link
                key={crop.id}
                to={`/crops/${crop.slug}`}
                className="group flex flex-col rounded-3xl border border-[#DCEAD9] bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-[#237A43] hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <CropVisualIcon slug={crop.slug} category={crop.category} accent={crop.accentColor} />
                    <div>
                      <h2 className="font-display text-lg font-bold text-[#17251B] group-hover:text-[#237A43]">
                        {pick(crop.name)}
                      </h2>
                      <p className="text-xs italic text-[#68766B]">{crop.scientificName}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#EAF5E9] px-2.5 py-1 text-[11px] font-semibold text-[#164B30]">
                    {crop.season === 'all' ? t('common.all') : t(`common.${crop.season}`)}
                  </span>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#68766B]">
                  {pick(crop.shortTagline)}
                </p>
                <div className="mt-5 pt-4 border-t border-[#EDF3EC] flex items-center justify-between text-xs font-semibold text-[#237A43]">
                  <span>{t('common.viewGuide')}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
