import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Bug,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  Droplets,
  FlaskConical,
  Leaf,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  Tractor,
  Warehouse,
} from 'lucide-react';
import { AGRI_SECTIONS_META, getProductsBySection } from '../data/agriCatalogueAll';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { CropVisualIcon } from '../components/VisualBadges';
import { useAppData } from '../context/AppDataContext';
import { useLang } from '../hooks/useLang';

export const HomePage: React.FC = () => {
  const { state } = useAppData();
  const { t, pick, lang } = useLang();

  const [seasonalTab, setSeasonalTab] = useState<
    'all' | 'kharif' | 'rabi' | 'zaid' | 'vegetables' | 'organic'
  >('all');
  const [activeFaqId, setActiveFaqId] = useState<string>(state.faqs[0]?.id || '');
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [quoteIdx, setQuoteIdx] = useState<number>(0);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  const heroQuotes =
    lang === 'hi'
      ? [
          { text: '"उत्तम बीज, उत्तम खेती — समृद्ध किसान की पहचान।"', tag: 'हिन्दी कृषि सूत्र' },
          { text: '"सही समय बुवाई और संतुलित सिंचाई से ही भरपूर उपज मिलती है।"', tag: 'KVK मार्गदर्शन' },
          { text: '"खेती में सही जानकारी ही सबसे बड़ी पूँजी है।"', tag: 'हिन्दुस्तान बीज भंडार' },
        ]
      : [
          { text: '"Right seed, right knowledge, and timely care build a resilient harvest."', tag: 'FARMER WISDOM' },
          { text: '"Balanced soil nutrition and early scouting protect every acre."', tag: 'KVK GUIDANCE' },
          { text: '"Trusted agricultural knowledge empowers better farm decisions."', tag: 'HINDUSTAN BIJ BHANDAR' },
        ];

  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % 3);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const popularCrops = state.crops.filter((c) => c.isPopularHome);
  const featuredProducts = state.products.filter((p) => p.featured).slice(0, 6);
  const filteredSeasonalArticles =
    seasonalTab === 'all'
      ? state.articles
      : state.articles.filter((a) => a.category === seasonalTab);

  const activeFaq = state.faqs.find((f) => f.id === activeFaqId) || state.faqs[0];

  const howItWorksSteps = [
    {
      key: 's1',
      num: t('home.steps.s1Num'),
      title: t('home.steps.s1Title'),
      desc: t('home.steps.s1Desc'),
      icon: Sprout,
      photo: '/images/real/wheat.jpg',
      tintBg: 'bg-[#056035]/10',
      orbBg: 'bg-[#056035]',
      squircleBg: 'bg-[#056035]',
      accentText: 'text-[#056035]',
      to: '/crops',
    },
    {
      key: 's2',
      num: t('home.steps.s2Num'),
      title: t('home.steps.s2Title'),
      desc: t('home.steps.s2Desc'),
      icon: BookOpen,
      photo: '/images/real/soil-fertilizer.jpg',
      tintBg: 'bg-[#F59E0B]/10',
      orbBg: 'bg-[#F59E0B]',
      squircleBg: 'bg-[#F59E0B]',
      accentText: 'text-[#D97706]',
      to: '/fertilizers',
    },
    {
      key: 's3',
      num: t('home.steps.s3Num'),
      title: t('home.steps.s3Title'),
      desc: t('home.steps.s3Desc'),
      icon: PackageCheck,
      photo: '/images/real/seeds-showcase.jpg',
      tintBg: 'bg-sky-600/10',
      orbBg: 'bg-sky-600',
      squircleBg: 'bg-sky-600',
      accentText: 'text-sky-700',
      to: '/seeds',
    },
    {
      key: 's4',
      num: t('home.steps.s4Num'),
      title: t('home.steps.s4Title'),
      desc: t('home.steps.s4Desc'),
      icon: ShieldCheck,
      photo: '/images/real/harvest-storage.jpg',
      tintBg: 'bg-[#2B2B2B]/10',
      orbBg: 'bg-[#2B2B2B]',
      squircleBg: 'bg-[#2B2B2B]',
      accentText: 'text-[#2B2B2B]',
      to: '/diseases',
    },
  ];

  const activeStep = howItWorksSteps[activeStepIdx] || howItWorksSteps[0];
  const ActiveStepIcon = activeStep.icon;

  const services = [
    {
      key: 'seeds',
      to: '/seeds',
      img: '/images/real/seeds-showcase.jpg',
      title: t('home.services.seedsTitle'),
      desc: t('home.services.seedsDesc'),
      icon: Sprout,
      badgeBg: 'bg-emerald-50 text-[#056035]',
      hoverBorder: 'hover:border-[#056035]/50',
    },
    {
      key: 'guides',
      to: '/crops',
      img: '/images/real/wheat.jpg',
      title: t('home.services.guidesTitle'),
      desc: t('home.services.guidesDesc'),
      icon: BookOpen,
      badgeBg: 'bg-amber-50 text-amber-600',
      hoverBorder: 'hover:border-amber-400/60',
    },
    {
      key: 'fertilizers',
      to: '/fertilizers',
      img: '/images/real/soil-fertilizer.jpg',
      title: t('home.services.fertilizersTitle'),
      desc: t('home.services.fertilizersDesc'),
      icon: FlaskConical,
      badgeBg: 'bg-sky-50 text-sky-600',
      hoverBorder: 'hover:border-sky-400/60',
    },
    {
      key: 'medicines',
      to: '/medicines',
      img: '/images/real/crop-care.jpg',
      title: t('home.services.medicinesTitle'),
      desc: t('home.services.medicinesDesc'),
      icon: ShieldCheck,
      badgeBg: 'bg-emerald-50 text-[#056035]',
      hoverBorder: 'hover:border-[#056035]/50',
    },
    {
      key: 'diseases',
      to: '/diseases',
      img: '/images/real/dis-rust.jpg',
      title: t('home.services.diseasesTitle'),
      desc: t('home.services.diseasesDesc'),
      icon: Bug,
      badgeBg: 'bg-rose-50 text-rose-600',
      hoverBorder: 'hover:border-rose-400/60',
    },
    {
      key: 'organic',
      to: '/organic',
      img: '/images/real/organic-farming.jpg',
      title: t('home.services.organicTitle'),
      desc: t('home.services.organicDesc'),
      icon: Leaf,
      badgeBg: 'bg-lime-50 text-lime-700',
      hoverBorder: 'hover:border-lime-500/60',
    },
    {
      key: 'tips',
      to: '/calendar',
      img: '/images/real/seasonal-calendar.jpg',
      title: t('home.services.tipsTitle'),
      desc: t('home.services.tipsDesc'),
      icon: CalendarDays,
      badgeBg: 'bg-amber-50 text-amber-600',
      hoverBorder: 'hover:border-amber-400/60',
    },
    {
      key: 'knowledge',
      to: '/tips',
      img: '/images/real/harvest-storage.jpg',
      title: t('home.services.knowledgeTitle'),
      desc: t('home.services.knowledgeDesc'),
      icon: Sparkles,
      badgeBg: 'bg-purple-50 text-purple-700',
      hoverBorder: 'hover:border-purple-400/60',
    },
  ];

  const knowledgeStages = [
    { key: 'fieldPrep', icon: Tractor, to: '/tips' },
    { key: 'seedTreatment', icon: Sprout, to: '/seed-treatment' },
    { key: 'sowingMethods', icon: CalendarDays, to: '/calendar' },
    { key: 'irrigation', icon: Droplets, to: '/crops/wheat' },
    { key: 'fertilizerMgmt', icon: FlaskConical, to: '/fertilizers' },
    { key: 'weedControl', icon: Leaf, to: '/herbicides' },
    { key: 'pestMgmt', icon: Bug, to: '/insecticides' },
    { key: 'diseasePrev', icon: ShieldCheck, to: '/fungicides' },
    { key: 'harvesting', icon: Sparkles, to: '/crops' },
    { key: 'storage', icon: Warehouse, to: '/crops' },
  ];

  const marqueeShowcase = [
    { title: pick(state.crops[0]?.name), img: '/images/real/wheat.jpg', to: '/crops/wheat', tag: t('common.rabi') },
    { title: pick(state.crops[1]?.name), img: '/images/real/rice.jpg', to: '/crops/rice', tag: t('common.kharif') },
    { title: pick(state.crops[9]?.name), img: '/images/real/mustard.jpg', to: '/crops/mustard', tag: t('common.rabi') },
    { title: pick(state.crops[13]?.name), img: '/images/real/tomato.jpg', to: '/crops/tomato', tag: t('common.vegetables') },
    { title: pick(state.crops[14]?.name), img: '/images/real/chilli.jpg', to: '/crops/chilli', tag: t('common.vegetables') },
    { title: pick(state.crops[2]?.name), img: '/images/real/maize.jpg', to: '/crops/maize', tag: t('common.kharif') },
    { title: pick(state.crops[24]?.name), img: '/images/real/watermelon.jpg', to: '/crops/watermelon', tag: t('common.zaid') },
  ];

  const trustChipsRow1 = [
    t('home.whyItems.w1Title'),
    t('home.whyItems.w2Title'),
    t('home.whyItems.w3Title'),
    t('home.heroTrust1'),
  ];
  const trustChipsRow2 = [
    t('home.whyItems.w4Title'),
    t('home.whyItems.w5Title'),
    t('home.whyItems.w6Title'),
    t('brand.tagline'),
  ];

  return (
    <div className="bg-[#FAF8F3] overflow-x-hidden">
      {/* SECTION 1 – FARMX HERO WITH FLANKING PRODUCE CUTOUTS + ROTATING QUOTE CYCLER */}
      <section className="relative min-h-[88vh] flex items-center justify-center bg-[#F9F6EE] pt-28 pb-20 overflow-hidden">
        {/* Top-left / Bottom-left / Top-right / Bottom-right real produce cutouts (desktop xl) */}
        <div className="hidden xl:block absolute -left-10 top-24 w-56 h-56 rounded-full overflow-hidden shadow-[0_24px_48px_rgba(0,0,0,0.16)] border-8 border-white animate-bob">
          <img src="/images/real/onion.jpg" alt="Onion harvest" className="h-full w-full object-cover" />
        </div>
        <div className="hidden xl:block absolute -left-8 bottom-14 w-52 h-52 rounded-full overflow-hidden shadow-[0_24px_48px_rgba(0,0,0,0.16)] border-8 border-white">
          <img src="/images/real/potato.jpg" alt="Potato tubers" className="h-full w-full object-cover" />
        </div>
        <div className="hidden xl:block absolute -right-10 top-28 w-56 h-56 rounded-full overflow-hidden shadow-[0_24px_48px_rgba(0,0,0,0.16)] border-8 border-white">
          <img src="/images/real/wheat.jpg" alt="Wheat crop" className="h-full w-full object-cover" />
        </div>
        <div className="hidden xl:block absolute -right-8 bottom-12 w-56 h-56 rounded-full overflow-hidden shadow-[0_24px_48px_rgba(0,0,0,0.16)] border-8 border-white animate-bob">
          <img src="/images/real/tomato.jpg" alt="Fresh tomatoes" className="h-full w-full object-cover" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E0E0E0] bg-white/90 px-4 py-1.5 text-xs font-bold text-[#056035] shadow-2xs mb-7">
            <span className="h-2 w-2 rounded-full bg-[#F59E0B] animate-pulse" />
            <span>{t('home.heroBadge')}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-tight text-[#2B2B2B] leading-[1.14] max-w-4xl mx-auto">
            {t('home.heroTitle')}
          </h1>

          <p className="mt-5 text-base sm:text-xl text-[#4F4F4F] max-w-2xl mx-auto leading-relaxed">
            {t('home.heroSubtitle')}
          </p>

          {/* FarmX-style Auto-Cycling Cultural Quote */}
          <div className="mt-5 h-14 sm:h-12 relative max-w-2xl mx-auto overflow-hidden">
            <div key={`${lang}-${quoteIdx}`} className="animate-quote-in">
              <p className="text-sm sm:text-base font-medium italic text-[#2B2B2B]">
                {heroQuotes[quoteIdx].text}
              </p>
              <p className="mt-0.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#056035]">
                — {heroQuotes[quoteIdx].tag}
              </p>
            </div>
          </div>

          {/* Dual Pill CTA Row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/products"
              className="inline-flex h-14 items-center gap-2.5 rounded-full bg-[#056035] px-9 text-base font-bold text-white border-[3px] border-white/25 shadow-xl shadow-[#056035]/25 hover:bg-[#064B2E] hover:scale-105 hover:-translate-y-0.5 transition-all duration-300"
            >
              <span>{t('home.heroCtaSeeds')}</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/crops"
              className="inline-flex h-14 items-center gap-2 rounded-full border border-[#DCEAD9] bg-white px-7 text-base font-bold text-[#2B2B2B] hover:border-[#056035] hover:text-[#056035] transition-all duration-300"
            >
              <span>{t('home.heroCtaGuides')}</span>
              <ChevronRight className="h-5 w-5" />
            </Link>
          </div>

          {/* Real Indian Farmer Banner Strip */}
          <div className="mt-12 mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-[#E5E5E5] bg-white p-2.5 shadow-[0_16px_48px_rgba(0,0,0,0.08)]">
            <div className="relative h-56 sm:h-72 overflow-hidden rounded-[1.5rem]">
              <img
                src="/images/real/hero-farm.jpg"
                alt={pick(state.settings.brandName)}
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#021A15]/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 text-left text-white">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#A3E635]">
                    {pick(state.settings.brandName)}
                  </div>
                  <div className="font-display text-sm sm:text-base font-bold">
                    {t('home.heroTrust1')} • {t('home.heroTrust2')}
                  </div>
                </div>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#056035] hover:bg-[#A3E635] hover:text-[#021A15] transition-colors"
                >
                  <span>{t('home.heroCtaSeeds')}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 – MARQUEE SHOWCASE + 8 SERVICE CARDS */}
      <section className="py-20 lg:py-24 bg-white border-y border-[#ECECEC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2B2B2B] tracking-tight">
              {lang === 'hi' ? (
                <>
                  आपकी जरूरत की <span className="text-[#056035]">हर चीज</span> एक ही जगह
                </>
              ) : (
                <>
                  Everything You Need in <span className="text-[#056035]">One Place</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4F4F4F] max-w-2xl mx-auto">
              {t('home.servicesSubtitle')}
            </p>
          </Reveal>
        </div>

        {/* Continuous Horizontal Marquee with FarmX Left/Right Gradient Fades */}
        <div className="relative mt-12 overflow-hidden py-3">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-36 z-10 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-36 z-10 bg-gradient-to-l from-white to-transparent" />
          <div className="animate-marquee gap-6 px-6">
            {[...marqueeShowcase, ...marqueeShowcase].map((item, idx) => (
              <Link
                key={`${item.to}-${idx}`}
                to={item.to}
                className="group relative w-64 sm:w-72 shrink-0 overflow-hidden rounded-[2rem] border-2 border-gray-100 bg-[#FAF8F3] p-2 shadow-xl hover:scale-[1.02] transition-transform duration-300"
              >
                <div className="h-44 overflow-hidden rounded-[1.5rem]">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center justify-between px-2.5 py-3">
                  <span className="font-display text-sm font-bold text-[#2B2B2B] truncate">
                    {item.title}
                  </span>
                  <span className="rounded-full bg-[#EAF5E9] px-2.5 py-0.5 text-[10px] font-bold text-[#056035]">
                    {item.tag}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* 8 Service Cards with Pastel Circular Icons */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 mt-12">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <Reveal key={srv.key} delayMs={idx * 40}>
                  <Link
                    to={srv.to}
                    className={`group flex h-full flex-col rounded-3xl border border-[#E5E5E5] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${srv.hoverBorder}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full ${srv.badgeBg} group-hover:scale-110 transition-transform duration-300`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="h-14 w-20 overflow-hidden rounded-2xl border border-[#EFEFEF]">
                        <img
                          src={srv.img}
                          alt={srv.title}
                          className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[#2B2B2B] group-hover:text-[#056035] transition-colors">
                      {srv.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-xs sm:text-sm leading-relaxed text-[#4F4F4F]">
                      {srv.desc}
                    </p>
                    <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#056035]">
                      <span>{t('common.exploreMore')}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2B – 8 MAIN PRODUCT CATEGORIES + ALL 10 INPUT SECTIONS */}
      <section className="bg-[#FAF8F3] py-16 border-b border-[#ECECEC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF5ED] px-3.5 py-1 text-xs font-bold text-[#056035]">
                  <FlaskConical className="h-3.5 w-3.5 text-[#056035]" />
                  <span>{t('agriCatalogue.allSectionsTitle')}</span>
                </div>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-[#17251B]">
                  {lang === 'hi'
                    ? 'प्रमुख उत्पाद श्रेणियाँ (बीज, उर्वरक एवं फसल सुरक्षा)'
                    : 'Featured Agricultural Product Categories'}
                </h2>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#056035] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#064B2E] transition-colors shrink-0"
              >
                <span>{t('home.viewAllProducts')}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          {/* Primary 8 Product Categories Grid per Master Prompt */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                to: '/seeds',
                img: '/images/real/seeds-showcase.jpg',
                name: lang === 'hi' ? 'उन्नत बीज' : 'Seeds',
                desc: lang === 'hi'
                  ? 'अनाज, दलहन, तिलहन, सब्जी और फल के A–Z प्रमाणित बीज।'
                  : 'Complete A–Z cereals, pulses, oilseeds, vegetables & fruit seeds.',
              },
              {
                to: '/fertilizers',
                img: '/images/real/soil-fertilizer.jpg',
                name: lang === 'hi' ? 'उर्वरक (खाद)' : 'Fertilizers',
                desc: lang === 'hi'
                  ? 'यूरिया, डीएपी, एनपीके और सूक्ष्म पोषक तत्वों की जानकारी।'
                  : 'Urea, DAP, NPK grades, soil nutrients & balanced dose charts.',
              },
              {
                to: '/insecticides',
                img: '/images/banners/insecticides.webp',
                name: lang === 'hi' ? 'कीटनाशक दवाइयाँ' : 'Insecticides',
                desc: lang === 'hi'
                  ? 'रस चूसक और इल्ली कीटों की रोकथाम हेतु लेबल-स्वीकृत विकल्प।'
                  : 'Label-approved control solutions for sucking pests & borers.',
              },
              {
                to: '/fungicides',
                img: '/images/banners/fungicides.webp',
                name: lang === 'hi' ? 'फफूंदनाशक दवाइयाँ' : 'Fungicides',
                desc: lang === 'hi'
                  ? 'रतुआ, झुलसा और चूर्णिल आसिता जैसे फफूंद रोगों से बचाव।'
                  : 'Protect against rust, blight, mildew & soil-borne fungi.',
              },
              {
                to: '/herbicides',
                img: '/images/banners/herbicides.webp',
                name: lang === 'hi' ? 'खरपतवारनाशक' : 'Herbicides',
                desc: lang === 'hi'
                  ? 'प्री-इमर्जेंस व पोस्ट-इमर्जेंस सुरक्षित खरपतवार नियंत्रण।'
                  : 'Pre- & post-emergence selective and non-selective weed control.',
              },
              {
                to: '/organic',
                img: '/images/real/organic-farming.jpg',
                name: lang === 'hi' ? 'जैविक उत्पाद' : 'Organic Products',
                desc: lang === 'hi'
                  ? 'जीवामृत, वर्मीकम्पोस्ट, नीम खली व प्राकृतिक खेती ज्ञान।'
                  : 'Jeevamrit, vermicompost, neem cake & natural farm practices.',
              },
              {
                to: '/biofertilizers',
                img: '/images/banners/biopesticides.webp',
                name: lang === 'hi' ? 'जैव उर्वरक' : 'Bio Fertilizers',
                desc: lang === 'hi'
                  ? 'राइजोबियम, पीएसबी, एजोटोबैक्टर व माइकोराइजा उत्पाद।'
                  : 'Rhizobium, PSB, Azotobacter, KMB & Mycorrhiza formulations.',
              },
              {
                to: '/pgr',
                img: '/images/banners/pgr.webp',
                name: lang === 'hi' ? 'पौध वृद्धि नियंत्रक (PGR)' : 'Plant Growth Regulators',
                desc: lang === 'hi'
                  ? 'फूल, फल विकास एवं तनाव सहनशीलता बढ़ाने वाले ग्रोथ रेगुलेटर।'
                  : 'Gibberellic acid, seaweed extract & flowering growth enhancers.',
              },
            ].map((cat, idx) => (
              <Reveal key={cat.to} delayMs={(idx % 4) * 35}>
                <Link
                  to={cat.to}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#DCEAD9] bg-white p-2.5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#056035] hover:shadow-lg h-full"
                >
                  <div className="h-32 overflow-hidden rounded-2xl bg-[#EAF5ED]">
                    <img
                      src={cat.img}
                      alt={cat.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-3 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-base font-extrabold text-[#17251B] group-hover:text-[#056035] transition-colors">
                        {cat.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#4F4F4F] leading-relaxed line-clamp-2">
                        {cat.desc}
                      </p>
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#056035]">
                      <span>{t('common.exploreMore')}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* All 10 Specialized Agro Input Sections Quick Bar */}
          <div className="mt-8 rounded-3xl border border-[#DCEAD9] bg-white p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold text-[#056035] mr-2">
                {lang === 'hi' ? 'सभी कृषि श्रेणियाँ:' : 'All 10 Input Sections:'}
              </span>
              {AGRI_SECTIONS_META.map((sec) => {
                const count = getProductsBySection(sec.id, state.customAgriProducts || []).length;
                return (
                  <Link
                    key={sec.id}
                    to={sec.route}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DCEAD9] bg-[#FAF8F3] px-3 py-1.5 text-xs font-bold text-[#17251B] hover:border-[#056035] hover:bg-[#EAF5ED] hover:text-[#056035] transition-colors"
                  >
                    <span>{pick(sec.shortName)}</span>
                    <span className="rounded-full bg-[#056035] px-1.5 py-0.5 text-[10px] text-white">
                      {count}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 – POPULAR CROPS (18 CROPS WITH REAL PHOTOS) */}
      <section className="bg-farmx-grid py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF5E9] px-3.5 py-1 text-xs font-bold text-[#056035]">
                  <span className="h-2 w-2 rounded-full bg-[#056035] animate-pulse" />
                  <span>{t('home.popularCropsEyebrow')}</span>
                </div>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#2B2B2B]">
                  {t('home.popularCropsTitle')}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#4F4F4F] max-w-2xl">
                  {t('home.popularCropsSubtitle')}
                </p>
              </div>
              <Link
                to="/crops"
                className="inline-flex items-center gap-2 rounded-full border border-[#E0E0E0] bg-white px-5 py-2.5 text-xs font-bold text-[#2B2B2B] shadow-2xs hover:border-[#056035] hover:bg-[#056035] hover:text-white transition-all duration-300 shrink-0"
              >
                <span>
                  {t('home.viewAllCrops')} ({state.crops.length})
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {popularCrops.map((crop, idx) => (
              <Reveal key={crop.id} delayMs={(idx % 6) * 30}>
                <Link
                  to={`/crops/${crop.slug}`}
                  className="group flex flex-col items-center rounded-3xl border border-[#E5E5E5] bg-white p-4 text-center shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#056035] hover:shadow-xl"
                >
                  <div className="transition-transform duration-300 group-hover:scale-110">
                    <CropVisualIcon slug={crop.slug} category={crop.category} accent={crop.accentColor} />
                  </div>
                  <h3 className="mt-3 font-display text-sm font-bold text-[#2B2B2B] group-hover:text-[#056035] transition-colors">
                    {pick(crop.name)}
                  </h3>
                  <span className="mt-1.5 rounded-full bg-[#FAF8F3] border border-[#EAEAEA] px-2.5 py-0.5 text-[10px] font-bold text-[#056035]">
                    {crop.season === 'all' ? t('common.all') : t(`common.${crop.season}`)}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 – ECOSYSTEM BENTO GRID (EXACT FARMX TALL LEFT GREEN + STACKED RIGHT AMBER & CHARCOAL) */}
      <section className="py-20 lg:py-24 bg-white border-y border-[#ECECEC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2B2B2B]">
                {lang === 'hi' ? (
                  <>
                    स्मार्ट खेती की <span className="text-[#056035]">शुरुआत</span> यहाँ से
                  </>
                ) : (
                  <>
                    Join the <span className="text-[#056035]">Smart Farming</span> Hub
                  </>
                )}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#4F4F4F]">{t('home.whySubtitle')}</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Tall Left Solid Emerald Card with Ambient Glow Orb */}
            <div className="lg:col-span-6 group relative overflow-hidden rounded-[2rem] bg-[#056035] p-8 sm:p-10 text-white shadow-xl shadow-[#056035]/15 flex flex-col justify-between">
              <div className="pointer-events-none absolute -bottom-20 -right-20 w-80 h-80 bg-[#6EE7B7]/25 rounded-full blur-[80px] group-hover:blur-[60px] transition-all duration-700" />
              <div className="relative z-10 space-y-5">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 group-hover:scale-110 transition-transform duration-500">
                  <Sprout className="h-6 w-6 text-[#A3E635]" />
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
                  {t('home.whyItems.w1Title')} & {t('home.whyItems.w4Title')}
                </h3>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                  {t('home.whyItems.w1Desc')} {t('home.whyItems.w4Desc')}
                </p>
                <Link
                  to="/seeds"
                  className="inline-flex items-center gap-2 text-sm font-bold text-white border-b border-white/30 pb-0.5 group-hover:border-white transition-colors"
                >
                  <span>{t('home.viewAllProducts')}</span>
                  <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Link>
              </div>
              <div className="relative z-10 mt-8 h-52 overflow-hidden rounded-3xl border-4 border-white/15">
                <img
                  src="/images/real/mustard.jpg"
                  alt="Indian Mustard"
                  className="h-full w-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Right Column: Warm Amber Card + Dark Charcoal Card */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex-1 group rounded-[2rem] bg-amber-50 border border-amber-100 hover:border-[#F59E0B]/40 p-7 sm:p-8 text-[#2B2B2B] transition-all flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="space-y-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F59E0B]/15 text-[#D97706] group-hover:scale-110 transition-transform duration-500">
                    <CalendarDays className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold">
                    {t('home.whyItems.w5Title')} & {t('home.whyItems.w2Title')}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4F4F4F] leading-relaxed">
                    {t('home.whyItems.w5Desc')} {t('home.whyItems.w2Desc')}
                  </p>
                  <Link
                    to="/calendar"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#D97706]"
                  >
                    <span>{t('home.openCalendar')}</span>
                    <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Link>
                </div>
                <div className="w-full sm:w-44 h-36 overflow-hidden rounded-2xl border-4 border-white shadow-md shrink-0">
                  <img
                    src="/images/real/seasonal-calendar.jpg"
                    alt="Seasonal Calendar"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="flex-1 group rounded-[2rem] bg-[#222222] p-7 sm:p-8 text-white transition-all flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="space-y-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 group-hover:scale-110 transition-transform duration-500">
                    <ShieldCheck className="h-5 w-5 text-[#A3E635]" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold">
                    {t('home.whyItems.w6Title')} & {t('home.whyItems.w3Title')}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                    {t('home.whyItems.w6Desc')} {t('home.whyItems.w3Desc')}
                  </p>
                  <Link
                    to="/diseases"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#A3E635]"
                  >
                    <span>{t('nav.diseases')}</span>
                    <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Link>
                </div>
                <div className="w-full sm:w-44 h-36 overflow-hidden rounded-2xl border-4 border-white/10 shrink-0">
                  <img
                    src="/images/real/crop-care.jpg"
                    alt="Crop Care"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 – EXACT FARMX 2-COLUMN STICKY "HOW IT WORKS" INTERACTIVE SHOWCASE */}
      <section className="bg-farmx-grid py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2B2B2B]">
                {t('home.howItWorksTitle')}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#4F4F4F]">{t('home.howItWorksSubtitle')}</p>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* LEFT STICKY ANIMATED VISUAL STAGE CARD (Exact match to FarmX screenshot!) */}
            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <div className="relative h-[430px] sm:h-[500px] w-full rounded-[3rem] bg-white shadow-2xl border border-gray-100 overflow-hidden p-6 sm:p-8 flex items-center justify-center">
                <div
                  key={activeStep.key}
                  className={`absolute inset-0 flex flex-col items-center justify-center p-6 sm:p-10 text-center animate-scale-in ${activeStep.tintBg}`}
                >
                  {/* Ambient Blur Orbs */}
                  <div
                    className={`pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full ${activeStep.orbBg} opacity-20 blur-2xl`}
                  />
                  <div
                    className={`pointer-events-none absolute -bottom-12 -left-12 h-56 w-56 rounded-full ${activeStep.orbBg} opacity-20 blur-3xl`}
                  />

                  {/* Center Squircle Icon Badge matching FarmX */}
                  <div
                    className={`relative z-10 flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-3xl ${activeStep.squircleBg} text-white shadow-xl`}
                  >
                    <ActiveStepIcon className="h-11 w-11 sm:h-12 sm:w-12" />
                  </div>

                  <h3 className={`relative z-10 mt-6 font-display text-2xl sm:text-3xl font-extrabold ${activeStep.accentText}`}>
                    {activeStep.title}
                  </h3>
                  <p className="relative z-10 mt-2.5 max-w-sm text-xs sm:text-sm text-[#4F4F4F] leading-relaxed">
                    {activeStep.desc}
                  </p>

                  {/* Real Photo Preview Pill inside Stage Card */}
                  <Link
                    to={activeStep.to}
                    className="relative z-10 mt-6 inline-flex items-center gap-3 rounded-full bg-white/95 border border-black/5 p-1.5 pr-4 shadow-md hover:scale-105 transition-transform"
                  >
                    <img
                      src={activeStep.photo}
                      alt={activeStep.title}
                      className="h-9 w-9 rounded-full object-cover"
                    />
                    <span className="text-xs font-bold text-[#2B2B2B]">{t('common.exploreMore')}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#056035]" />
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT 4 INTERACTIVE CLICKABLE STEP CARDS */}
            <div className="lg:col-span-6 space-y-5">
              {howItWorksSteps.map((step, i) => {
                const isSelected = activeStepIdx === i;
                return (
                  <button
                    key={step.key}
                    type="button"
                    onClick={() => setActiveStepIdx(i)}
                    className={`group w-full text-left flex items-start gap-5 rounded-3xl p-6 sm:p-7 border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'bg-white border-[#056035] shadow-xl scale-[1.02]'
                        : 'bg-white/60 border-transparent hover:bg-white hover:shadow-md'
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-full font-display text-sm font-extrabold transition-colors duration-300 shrink-0 ${
                        isSelected
                          ? 'bg-[#056035] text-white'
                          : 'bg-gray-100 text-gray-400 group-hover:bg-gray-200 group-hover:text-[#2B2B2B]'
                      }`}
                    >
                      {step.num}
                    </div>
                    <div>
                      <h3
                        className={`font-display text-lg sm:text-xl font-bold transition-colors ${
                          isSelected ? 'text-[#2B2B2B]' : 'text-[#4F4F4F] group-hover:text-[#2B2B2B]'
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#4F4F4F] leading-relaxed">{step.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 – FEATURED SEEDS & PRODUCTS */}
      <section className="py-20 lg:py-24 bg-white border-y border-[#ECECEC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF5E9] px-3.5 py-1 text-xs font-bold text-[#056035]">
                  <span className="h-2 w-2 rounded-full bg-[#056035] animate-pulse" />
                  <span>{t('home.productsEyebrow')}</span>
                </div>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#2B2B2B]">
                  {t('home.productsTitle')}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#4F4F4F] max-w-2xl">
                  {t('home.productsSubtitle')}
                </p>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#056035] px-6 py-3 text-xs font-bold text-white shadow-md shadow-[#056035]/20 hover:bg-[#064B2E] hover:scale-105 transition-all shrink-0"
              >
                <span>{t('home.viewAllProducts')}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-5 rounded-2xl border border-[#EAEAEA] bg-[#FAF8F3] px-4 py-3 text-xs text-[#4F4F4F]">
              {t('home.productsDemoNote')}
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 – FARMX DIAGONAL SPLIT RELIABILITY + MARQUEE PILL CHIPS + RADAR CARD */}
      <section className="relative overflow-hidden py-20 lg:py-24 bg-white">
        {/* FarmX signature diagonal pale mint right plane */}
        <div className="pointer-events-none absolute top-0 right-0 w-1/2 h-full bg-[#056035]/5 skew-x-12 translate-x-1/4" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#FFFBEB] border border-[#FDE68A] px-3.5 py-1 text-xs font-bold text-[#B45309]">
                  <span className="h-2 w-2 rounded-full bg-[#F59E0B] animate-pulse" />
                  <span>{t('home.knowledgeEyebrow')}</span>
                </div>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2B2B2B] leading-tight">
                  {t('home.knowledgeTitle')}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#4F4F4F]">{t('home.knowledgeSubtitle')}</p>
              </Reveal>

              {/* Dual Horizontal Masked Marquee Pill Rows */}
              <div className="space-y-3 overflow-hidden py-2 mask-linear-fade">
                <div className="animate-marquee gap-3">
                  {[...trustChipsRow1, ...trustChipsRow1, ...trustChipsRow1].map((label, i) => (
                    <div
                      key={`${label}-${i}`}
                      className="inline-flex items-center gap-2 rounded-full border border-gray-100 bg-white px-4 py-2 text-xs font-bold text-[#2B2B2B] shadow-sm hover:border-[#056035]/50 transition-colors shrink-0"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#056035]" />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
                <div className="animate-marquee-reverse gap-3">
                  {[...trustChipsRow2, ...trustChipsRow2, ...trustChipsRow2].map((label, i) => (
                    <div
                      key={`${label}-${i}`}
                      className="inline-flex items-center gap-2 rounded-full border border-[#056035]/10 bg-[#056035]/5 px-4 py-2 text-xs font-bold text-[#056035] shadow-sm shrink-0"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#056035]" />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Live Farm Card with FarmX Ping Radar + Bobbing Verified Badge */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-sm aspect-square rounded-[2.5rem] border-4 border-gray-50 bg-[#FAF8F3] shadow-2xl overflow-hidden flex items-center justify-center">
                <img
                  src="/images/real/soil-fertilizer.jpg"
                  alt="Soil & Crop Care"
                  className="absolute inset-0 h-full w-full object-cover opacity-35"
                />
                {/* Pulsing Beacon matching FarmX scooter tracker */}
                <div className="relative z-10 flex items-center justify-center animate-wobble">
                  <span className="absolute h-24 w-24 rounded-full bg-[#F59E0B]/35 animate-ping" />
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#F59E0B] to-amber-400 text-white shadow-2xl">
                    <Sprout className="h-7 w-7" />
                  </div>
                </div>

                {/* Bobbing Verified Card */}
                <div className="animate-bob absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 backdrop-blur-md p-3.5 shadow-xl border border-gray-100 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF5E9] text-[#056035] shrink-0">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-extrabold text-[#2B2B2B]">{t('home.heroTrust1')}</div>
                    <div className="text-[11px] text-[#4F4F4F]">10 Stages • 26+ Crops</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 10 Farming Knowledge Stage Cards */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {knowledgeStages.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <Reveal key={stage.key} delayMs={(idx % 5) * 35}>
                  <Link
                    to={stage.to}
                    className="group flex h-full flex-col rounded-3xl border border-[#E5E5E5] bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#056035] hover:shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF5E9] text-[#056035] group-hover:bg-[#056035] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <span className="text-xs font-extrabold text-[#4F4F4F]/50">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-sm font-bold text-[#2B2B2B] group-hover:text-[#056035] transition-colors">
                      {t(`home.knowledgeCards.${stage.key}.title`)}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4F4F4F]">
                      {t(`home.knowledgeCards.${stage.key}.desc`)}
                    </p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8 & 9 – FARMX NEWSROOM CARDS (scale-110 image + translate-x-2 arrow) */}
      <section className="py-20 lg:py-24 bg-white border-t border-[#ECECEC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF5E9] px-3.5 py-1 text-xs font-bold text-[#056035]">
                  <span className="h-2 w-2 rounded-full bg-[#056035] animate-pulse" />
                  <span>{t('home.articlesEyebrow')}</span>
                </div>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#2B2B2B]">
                  {t('home.seasonalTitle')} & {t('home.articlesTitle')}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#4F4F4F]">{t('home.seasonalSubtitle')}</p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <Link
                  to="/calendar"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E0E0E0] bg-white px-5 py-2.5 text-xs font-bold text-[#2B2B2B] hover:bg-[#056035] hover:text-white hover:border-[#056035] transition-all duration-300"
                >
                  <CalendarDays className="h-4 w-4" />
                  <span>{t('home.openCalendar')}</span>
                </Link>
                <Link
                  to="/tips"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#FAF8F3] border border-[#E0E0E0] px-5 py-2.5 text-xs font-bold text-[#2B2B2B] hover:bg-[#056035] hover:text-white hover:border-[#056035] transition-all duration-300"
                >
                  <span>{t('common.exploreMore')}</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: t('common.all') },
                { id: 'kharif', label: t('common.kharif') },
                { id: 'rabi', label: t('common.rabi') },
                { id: 'zaid', label: t('common.zaid') },
                { id: 'vegetables', label: t('common.vegetables') },
                { id: 'organic', label: t('common.organic') },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSeasonalTab(tab.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  seasonalTab === tab.id
                    ? 'bg-[#056035] text-white'
                    : 'bg-[#FAF8F3] border border-[#E0E0E0] text-[#2B2B2B] hover:border-[#056035]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredSeasonalArticles.map((art) => (
              <Link
                key={art.id}
                to={`/tips#${art.slug}`}
                className="group flex flex-col overflow-hidden rounded-[2rem] border border-gray-100 bg-white p-2.5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-48 overflow-hidden rounded-[1.5rem] bg-[#F9F6EE]">
                  <img
                    src={art.image}
                    alt={pick(art.title)}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase text-[#056035] backdrop-blur-sm">
                    {t(`common.${art.category}`)}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4 pt-5">
                  <div className="flex items-center gap-3 text-[11px] font-semibold text-[#4F4F4F]">
                    <span>{art.publishedAt}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 text-[#056035]" />
                      {art.readTimeMinutes} {t('common.readTime')}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-lg font-bold text-[#2B2B2B] group-hover:text-[#056035] transition-colors leading-snug">
                    {pick(art.title)}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[#4F4F4F] line-clamp-2">
                    {pick(art.excerpt)}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#056035]">
                    <span>{t('common.exploreMore')}</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 – FARMX 2-COLUMN STICKY INTERACTIVE FAQ (rotate-90 chevron + animated swap) */}
      <section className="bg-farmx-grid py-20 lg:py-24 border-t border-[#ECECEC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF5E9] px-3.5 py-1 text-xs font-bold text-[#056035]">
              <span className="h-2 w-2 rounded-full bg-[#056035] animate-pulse" />
              <span>{t('home.faqEyebrow')}</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#2B2B2B]">
              {t('home.faqTitle')}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4F4F4F]">{t('home.faqSubtitle')}</p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Sticky Answer Card */}
            {activeFaq && (
              <div className="lg:col-span-6 lg:sticky lg:top-28">
                <div className="relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-7 sm:p-10 shadow-sm">
                  <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#EAF5E9]" />
                  <div key={activeFaq.id} className="relative animate-quote-in">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#2B2B2B] pr-10">
                      {pick(activeFaq.question)}
                    </h3>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4F4F4F]">
                      {pick(activeFaq.answer)}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#EFEFEF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="text-xs font-bold text-[#4F4F4F]">
                      {lang === 'hi' ? 'क्या आपके मन में कोई और सवाल है?' : 'Still have questions?'}
                    </span>
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#056035] px-6 py-3 text-xs font-bold text-white hover:bg-[#064B2E] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <span>{t('nav.contact')}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Right Question Selector Buttons */}
            <div className="lg:col-span-6 space-y-3.5">
              {state.faqs.map((faq) => {
                const isSelected = activeFaq?.id === faq.id;
                return (
                  <button
                    key={faq.id}
                    type="button"
                    onClick={() => setActiveFaqId(faq.id)}
                    className={`group w-full flex items-center justify-between gap-4 rounded-2xl p-5 sm:p-6 text-left border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'bg-[#056035] text-white border-[#056035] shadow-lg shadow-[#056035]/20 scale-[1.02]'
                        : 'bg-white text-[#2B2B2B] border-gray-100 hover:border-[#056035]/30 hover:bg-white/90 hover:shadow-md'
                    }`}
                  >
                    <span className="font-display text-sm sm:text-base font-bold leading-snug">
                      {pick(faq.question)}
                    </span>
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-gray-100 text-gray-400 group-hover:bg-[#056035]/10 group-hover:text-[#056035]'
                      }`}
                    >
                      <ChevronRight
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isSelected ? 'rotate-90' : ''
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11 – FARMX FULL-BLEED VERDANT GREEN FINAL CTA */}
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-[#056035] px-6 py-14 sm:px-14 sm:py-20 text-center text-white shadow-2xl shadow-[#056035]/25">
            <div className="animate-bob inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold text-[#A3E635] backdrop-blur-xl">
              <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
              <span>{t('brand.tagline')}</span>
            </div>

            <h2 className="mt-6 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold max-w-3xl mx-auto leading-tight">
              {t('home.finalCtaTitle')}
            </h2>
            <p className="mt-4 text-sm sm:text-lg text-white/80 max-w-xl mx-auto">
              {t('home.finalCtaSubtitle')}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/crops"
                className="inline-flex h-14 items-center gap-2 rounded-full bg-white px-8 text-sm font-extrabold text-[#056035] shadow-lg hover:bg-[#A3E635] hover:text-[#021A15] hover:scale-105 active:scale-95 transition-all"
              >
                <span>{t('home.finalCtaGuides')}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex h-14 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 text-sm font-bold text-white backdrop-blur-sm hover:bg-white/20 hover:scale-105 active:scale-95 transition-all"
              >
                <span>{t('home.heroCtaSeeds')}</span>
                <ArrowRight className="h-4 w-4 text-[#A3E635]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FarmX Floating Scroll-To-Top Button with Inner Arrow Lift */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="group fixed bottom-6 right-6 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#056035] text-white shadow-xl shadow-[#056035]/30 backdrop-blur-sm hover:bg-[#056035]/90 transition-colors cursor-pointer animate-scale-in"
        >
          <ArrowUp className="h-5 w-5 group-hover:-translate-y-1 transition-transform duration-300" />
        </button>
      )}
    </div>
  );
};
