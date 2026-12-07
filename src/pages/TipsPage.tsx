import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CalendarDays, CheckCircle2, Clock } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useLang } from '../hooks/useLang';
import type { FarmingArticle } from '../types/agriculture';

export const TipsPage: React.FC = () => {
  const { state } = useAppData();
  const { t, pick, pickList } = useLang();
  const [cat, setCat] = useState<'all' | FarmingArticle['category']>('all');

  const filtered =
    cat === 'all' ? state.articles : state.articles.filter((a) => a.category === cat);

  return (
    <div className="bg-[#FAFCF8] min-h-screen">
      <section className="bg-white border-b border-[#E5EFE4] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF5E9] px-3 py-1 text-xs font-semibold text-[#164B30]">
            <BookOpen className="h-3.5 w-3.5 text-[#237A43]" />
            <span>{t('nav.tips')}</span>
          </div>
          <div className="mt-3 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#17251B]">
                {t('home.articlesTitle')}
              </h1>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#68766B]">
                {t('home.articlesSubtitle')}
              </p>
            </div>
            <Link
              to="/calendar"
              className="inline-flex items-center gap-2 rounded-xl bg-[#237A43] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#164B30] shrink-0"
            >
              <CalendarDays className="h-4 w-4" />
              <span>{t('home.openCalendar')}</span>
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {(['all', 'kharif', 'rabi', 'zaid', 'vegetables', 'organic', 'knowledge'] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-full px-4 py-2 text-xs font-semibold cursor-pointer ${
                  cat === c
                    ? 'bg-[#237A43] text-white'
                    : 'bg-[#FAFCF8] border border-[#DCEAD9] text-[#17251B] hover:bg-[#EAF5E9]'
                }`}
              >
                {t(`common.${c}`)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 space-y-8">
        {filtered.map((art) => (
          <article
            key={art.id}
            id={art.slug}
            className="scroll-mt-28 overflow-hidden rounded-3xl border border-[#DCEAD9] bg-white shadow-xs"
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-4 bg-[#EAF5E9]">
                <img
                  src={art.image}
                  alt={pick(art.title)}
                  className="h-52 md:h-full w-full object-cover"
                />
              </div>
              <div className="md:col-span-8 p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                  <span className="rounded-full bg-[#EAF5E9] px-3 py-1 text-[#164B30]">
                    {t(`common.${art.category}`)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#68766B]">
                    <Clock className="h-3.5 w-3.5" />
                    {art.readTimeMinutes} {t('common.readTime')}
                  </span>
                  <span className="text-[#68766B]">{art.publishedAt}</span>
                </div>

                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#17251B]">
                  {pick(art.title)}
                </h2>
                <p className="text-sm font-medium text-[#237A43]">{pick(art.excerpt)}</p>

                <ul className="space-y-2.5 pt-2 border-t border-[#EDF3EC]">
                  {pickList(art.content).map((para) => (
                    <li key={para} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#17251B]">
                      <CheckCircle2 className="h-4 w-4 text-[#237A43] shrink-0 mt-1" />
                      <span>{para}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
