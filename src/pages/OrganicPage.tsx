import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2, Leaf, Sprout } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useLang } from '../hooks/useLang';

export const OrganicPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const { state } = useAppData();
  const { t, lang, pick, pickList } = useLang();

  const activeTopic = slug
    ? state.organicTopics.find((item) => item.slug === slug)
    : undefined;

  if (slug && !activeTopic) {
    return (
      <div className="bg-[#FAF8F3] min-h-screen py-20 px-4 text-center">
        <div className="mx-auto max-w-xl rounded-3xl border border-[#DCEAD9] bg-white p-10">
          <AlertTriangle className="mx-auto h-10 w-10 text-[#D97706]" />
          <h1 className="mt-4 font-display text-2xl font-extrabold text-[#2B2B2B]">
            {t('common.noResults')}
          </h1>
          <Link
            to="/organic"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#056035] px-6 py-3 text-xs font-bold text-white hover:bg-[#064B2E]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{lang === 'hi' ? 'जैविक खेती पृष्ठ पर वापस जाएं' : 'Back to Organic Farming'}</span>
          </Link>
        </div>
      </div>
    );
  }

  if (activeTopic) {
    const relatedTopics = state.organicTopics.filter((item) => item.slug !== activeTopic.slug).slice(0, 4);
    return (
      <div className="bg-[#FAF8F3] min-h-screen pb-16">
        <div className="bg-white border-b border-[#DCEAD9]">
          <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[#68766B]">
              <Link to="/" className="hover:text-[#056035]">{t('nav.home')}</Link>
              <span>/</span>
              <Link to="/organic" className="font-semibold text-[#056035] hover:underline">
                {t('nav.organic')}
              </Link>
              <span>/</span>
              <span className="font-bold text-[#2B2B2B]">{pick(activeTopic.title)}</span>
            </div>
            <Link
              to="/organic"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#056035] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === 'hi' ? 'सभी जैविक विषय देखें' : 'All Organic Topics'}</span>
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-5xl px-4 pt-10 sm:px-6 space-y-8">
          <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 sm:p-10 shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF5ED] px-3.5 py-1 text-xs font-bold text-[#056035]">
                <Leaf className="h-3.5 w-3.5" />
                <span>{t('nav.organic')}</span>
              </div>
              <Link
                to="/products?category=organic-fertilizers"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#056035] hover:underline"
              >
                <Sprout className="h-3.5 w-3.5" />
                <span>{lang === 'hi' ? 'जैविक खाद उत्पाद देखें' : 'Explore Organic Inputs'}</span>
              </Link>
            </div>

            <div>
              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#2B2B2B] leading-tight">
                {pick(activeTopic.title)}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#4F4F4F] leading-relaxed">
                {pick(activeTopic.summary)}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF8F3] border border-[#E5EFE4] p-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#056035] mb-3">
                {t('organicPage.preparation')}
              </h2>
              <ul className="space-y-3">
                {pickList(activeTopic.preparationMethod).map((step) => (
                  <li key={step} className="flex items-start gap-2.5 text-sm text-[#2B2B2B] leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-[#056035] shrink-0 mt-1" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-[#EAF5ED]/70 border border-[#DCEAD9] p-5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#056035]">
                  {t('organicPage.uses')}
                </h2>
                <p className="mt-2 text-sm text-[#2B2B2B] leading-relaxed">
                  {pick(activeTopic.appropriateUses)}
                </p>
              </div>

              <div className="rounded-2xl bg-[#FFFBEB] border border-[#F2D57E] p-5">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8A5A00]">
                  <AlertTriangle className="h-4 w-4" />
                  <h2>{t('organicPage.limitations')}</h2>
                </div>
                <p className="mt-2 text-sm text-[#5C3D00] leading-relaxed">
                  {pick(activeTopic.limitations)}
                </p>
              </div>
            </div>
          </div>

          {relatedTopics.length > 0 && (
            <div>
              <h2 className="font-display text-xl font-extrabold text-[#2B2B2B]">
                {lang === 'hi' ? 'अन्य जैविक खेती विधियाँ' : 'Other Organic Farming Topics'}
              </h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {relatedTopics.map((item) => (
                  <Link
                    key={item.id}
                    to={`/organic/${item.slug}`}
                    className="group rounded-2xl border border-[#DCEAD9] bg-white p-4 hover:border-[#056035] hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-[10px] font-bold uppercase text-[#056035]">
                        {t('nav.organic')}
                      </div>
                      <div className="mt-1 font-display text-sm font-bold text-[#2B2B2B] group-hover:text-[#056035]">
                        {pick(item.title)}
                      </div>
                      <p className="mt-1.5 text-xs text-[#68766B] line-clamp-2">{pick(item.summary)}</p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#056035]">
                      <span>{t('common.viewDetails')}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      <section className="bg-white border-b border-[#E5EFE4] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF5ED] px-3 py-1 text-xs font-semibold text-[#056035]">
              <Leaf className="h-3.5 w-3.5 text-[#056035]" />
              <span>{t('nav.organic')}</span>
            </div>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#2B2B2B]">
              {t('organicPage.title')}
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#4F4F4F]">
              {t('organicPage.subtitle')}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/products?category=organic-fertilizers"
                className="inline-flex items-center gap-2 rounded-full bg-[#056035] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#064B2E] transition-colors"
              >
                <span>{lang === 'hi' ? 'जैविक उत्पाद देखें' : 'Browse Organic Inputs'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/biofertilizers"
                className="inline-flex items-center gap-2 rounded-full border border-[#DCEAD9] bg-[#FAF8F3] px-5 py-2.5 text-xs font-bold text-[#056035] hover:bg-[#EAF5ED] transition-colors"
              >
                <span>{t('nav.biofertilizers')}</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-4">
            <img
              src="/images/real/organic-farming.jpg"
              alt={t('organicPage.title')}
              className="w-full h-48 object-cover rounded-3xl border border-[#DCEAD9]"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {state.organicTopics.map((topic, idx) => (
          <article
            key={topic.id}
            id={topic.slug}
            className="group scroll-mt-28 rounded-3xl border border-[#DCEAD9] bg-white p-6 shadow-xs flex flex-col gap-4 hover:border-[#056035]/50 hover:shadow-lg transition-all"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF5ED] font-display text-xs font-bold text-[#056035] shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <Link to={`/organic/${topic.slug}`}>
                <h2 className="font-display text-lg font-bold text-[#2B2B2B] group-hover:text-[#056035] transition-colors">
                  {pick(topic.title)}
                </h2>
              </Link>
            </div>

            <p className="text-sm text-[#4F4F4F] leading-relaxed line-clamp-3">{pick(topic.summary)}</p>

            <div className="rounded-2xl bg-[#FAF8F3] border border-[#E5EFE4] p-4 flex-1">
              <div className="text-xs font-bold uppercase text-[#056035] mb-2">
                {t('organicPage.preparation')}
              </div>
              <ul className="space-y-1.5">
                {pickList(topic.preparationMethod).slice(0, 2).map((step) => (
                  <li key={step} className="flex items-start gap-2 text-xs text-[#2B2B2B] leading-relaxed">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#056035] shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to={`/organic/${topic.slug}`}
              className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#056035] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#064B2E] transition-colors"
            >
              <span>{t('common.viewDetails')}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
};
