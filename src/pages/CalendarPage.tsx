import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Info, MapPin } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useLang } from '../hooks/useLang';

type RegionKey = 'north' | 'central' | 'west' | 'east' | 'south';

export const CalendarPage: React.FC = () => {
  const { calendar } = useAppData();
  const { t, pick } = useLang();

  const [season, setSeason] = useState<'kharif' | 'rabi' | 'zaid'>('kharif');
  const [region, setRegion] = useState<RegionKey>('north');

  const rows = useMemo(() => calendar.filter((c) => c.season === season), [calendar, season]);

  return (
    <div className="bg-[#FAFCF8] min-h-screen">
      <section className="bg-white border-b border-[#E5EFE4] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF5E9] px-3 py-1 text-xs font-semibold text-[#164B30]">
            <CalendarDays className="h-3.5 w-3.5 text-[#237A43]" />
            <span>{t('nav.calendar')}</span>
          </div>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#17251B]">
            {t('calendarPage.title')}
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#68766B]">
            {t('calendarPage.subtitle')}
          </p>

          {/* Controls */}
          <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {(['kharif', 'rabi', 'zaid'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSeason(s)}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold cursor-pointer transition-colors ${
                    season === s
                      ? 'bg-[#237A43] text-white'
                      : 'bg-[#FAFCF8] border border-[#DCEAD9] text-[#17251B] hover:bg-[#EAF5E9]'
                  }`}
                >
                  {t(`common.${s}`)}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-[#237A43] shrink-0" />
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value as RegionKey)}
                aria-label={t('calendarPage.selectRegion')}
                className="w-full sm:w-96 rounded-xl border border-[#DCEAD9] bg-[#FAFCF8] px-3.5 py-2.5 text-xs font-semibold text-[#17251B] focus:border-[#237A43] focus:outline-none"
              >
                {(['north', 'central', 'west', 'east', 'south'] as const).map((r) => (
                  <option key={r} value={r}>
                    {t(`calendarPage.regions.${r}`)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#DCEAD9] bg-[#EAF5E9]/70 p-4 text-xs text-[#164B30]">
            <Info className="h-4 w-4 text-[#237A43] shrink-0 mt-0.5" />
            <span>{t('calendarPage.note')}</span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-5">
        {rows.map((entry) => (
          <div
            key={entry.id}
            className="rounded-3xl border border-[#DCEAD9] bg-white p-6 shadow-xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EDF3EC] pb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#17251B]">
                  {pick(entry.cropName)}
                </h2>
                <p className="mt-0.5 text-xs text-[#68766B]">{pick(entry.regionalNote)}</p>
              </div>
              <Link
                to={`/crops/${entry.cropSlug}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#EAF5E9] px-4 py-2 text-xs font-semibold text-[#164B30] hover:bg-[#237A43] hover:text-white transition-colors shrink-0"
              >
                <span>{t('common.viewGuide')}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="rounded-2xl bg-[#EAF5E9]/60 border border-[#DCEAD9] p-4">
                <div className="font-bold text-[#164B30] uppercase">{t('calendarPage.cols.sowing')}</div>
                <p className="mt-1.5 text-sm font-semibold text-[#17251B]">
                  {pick(entry.sowingWindow[region])}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAFCF8] border border-[#E5EFE4] p-4">
                <div className="font-bold text-[#237A43] uppercase">{t('calendarPage.cols.nursery')}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#17251B]">
                  {pick(entry.nurseryOrTransplant)}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAFCF8] border border-[#E5EFE4] p-4">
                <div className="font-bold text-[#237A43] uppercase">{t('calendarPage.cols.irrigation')}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#17251B]">
                  {pick(entry.irrigationMilestones)}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FFFBEB] border border-[#F2D57E] p-4">
                <div className="font-bold text-[#8A5A00] uppercase">{t('calendarPage.cols.harvest')}</div>
                <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#5C3D00]">
                  {pick(entry.harvestWindow)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
