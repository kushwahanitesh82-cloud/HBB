import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send, ShieldCheck, Sprout, Store } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useWhatsApp } from '../context/WhatsAppContext';
import { useLang } from '../hooks/useLang';

export const AboutPage: React.FC = () => {
  const { t, lang } = useLang();
  const pillars = t('aboutPage.pillars', { returnObjects: true }) as Array<{ title: string; desc: string }>;

  const storeCategories = [
    { to: '/seeds', title: lang === 'hi' ? 'बीज कैटलॉग' : 'Seeds Catalogue' },
    { to: '/fertilizers', title: lang === 'hi' ? 'उर्वरक (खाद)' : 'Fertilizers' },
    { to: '/insecticides', title: lang === 'hi' ? 'कीटनाशक' : 'Insecticides' },
    { to: '/fungicides', title: lang === 'hi' ? 'फफूंदनाशक' : 'Fungicides' },
    { to: '/herbicides', title: lang === 'hi' ? 'खरपतवारनाशक' : 'Herbicides' },
    { to: '/organic', title: lang === 'hi' ? 'जैविक उत्पाद' : 'Organic Products' },
    { to: '/biofertilizers', title: lang === 'hi' ? 'जैव उर्वरक' : 'Bio Fertilizers' },
    { to: '/plant-growth-regulators', title: lang === 'hi' ? 'प्लांट ग्रोथ रेगुलेटर' : 'Plant Growth Regulators' },
  ];

  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      <section className="bg-white border-b border-[#E5EFE4] py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF5ED] px-3.5 py-1 text-xs font-semibold text-[#056035]">
            <Sprout className="h-3.5 w-3.5 text-[#056035]" />
            <span>{t('brand.name')}</span>
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold text-[#2B2B2B]">
            {t('aboutPage.title')}
          </h1>
          <p className="mt-3 text-base text-[#4F4F4F] max-w-2xl mx-auto">{t('aboutPage.subtitle')}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 space-y-12">
        {/* Business Introduction & About the Store */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-[#DCEAD9] bg-white p-6 sm:p-10 shadow-xs">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF5ED] px-3 py-1 text-xs font-bold text-[#056035]">
              <Store className="h-3.5 w-3.5" />
              <span>{lang === 'hi' ? 'व्यापार परिचय एवं कृषि केंद्र' : 'About the Store'}</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#056035]">{t('aboutPage.missionTitle')}</h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#2B2B2B]">{t('aboutPage.missionText')}</p>
            <p className="text-xs sm:text-sm leading-relaxed text-[#4F4F4F]">
              {lang === 'hi'
                ? 'हिन्दुस्तान बीज भंडार किसानों को सही उत्पाद चुनने, लेबल की जानकारी समझने और फसल-विशिष्ट खेती ज्ञान प्रदान करने के लिए समर्पित है।'
                : 'HINDUSTAN BIJ BHANDAR is dedicated to helping farmers compare agricultural inputs, verify packaging & label details, and access crop-specific cultivation knowledge.'}
            </p>
            <p className="text-xs leading-relaxed text-[#68766B]">{t('common.icarkvkNotice')}</p>
          </div>
          <div className="lg:col-span-6">
            <img
              src="/images/real/harvest-storage.jpg"
              alt={lang === 'hi' ? 'भारतीय किसान' : 'Indian farming'}
              className="rounded-2xl border border-[#E5EFE4] w-full h-72 object-cover"
            />
          </div>
        </div>

        {/* 8 Product Categories */}
        <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="font-display text-2xl font-bold text-[#2B2B2B]">
            {lang === 'hi' ? 'हमारी मुख्य उत्पाद श्रेणियाँ' : 'Our Core Product Categories'}
          </h2>
          <p className="mt-1.5 text-sm text-[#4F4F4F]">
            {lang === 'hi'
              ? 'किसानों की सभी आवश्यकताओं के लिए 8 प्रमुख कृषि श्रेणियों की संपूर्ण जानकारी।'
              : 'Structured technical information across 8 essential agricultural product categories.'}
          </p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {storeCategories.map((cat) => (
              <Link
                key={cat.to + cat.title}
                to={cat.to}
                className="flex items-center justify-between rounded-2xl border border-[#E5EFE4] bg-[#FAF8F3] px-4 py-3.5 text-sm font-bold text-[#2B2B2B] hover:border-[#056035] hover:bg-[#EAF5ED] hover:text-[#056035] transition-colors"
              >
                <span>{cat.title}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        {/* Our Purpose & Commitment to Farmers */}
        <div>
          <h2 className="font-display text-2xl font-bold text-[#2B2B2B] text-center">
            {t('aboutPage.pillarsTitle')}
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.isArray(pillars) &&
              pillars.map((p) => (
                <div key={p.title} className="rounded-3xl border border-[#DCEAD9] bg-white p-6 shadow-xs">
                  <ShieldCheck className="h-7 w-7 text-[#056035]" />
                  <h3 className="mt-4 font-display text-lg font-bold text-[#2B2B2B]">{p.title}</h3>
                  <p className="mt-2 text-sm text-[#4F4F4F] leading-relaxed">{p.desc}</p>
                </div>
              ))}
          </div>
        </div>

        {/* Contact Information & Store Address Placeholder */}
        <div className="rounded-3xl border border-[#DCEAD9] bg-[#EAF5ED]/60 p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#056035]">
                <MapPin className="h-4 w-4" />
                <span>{lang === 'hi' ? 'संपर्क जानकारी व स्टोर पता' : 'Contact Info & Store Address'}</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#2B2B2B]">
                {t('brand.name')}
              </h3>
              <p className="text-sm text-[#4F4F4F] leading-relaxed">
                {lang === 'hi'
                  ? 'स्टोर का सटीक पता, खुलने का समय और मोबाइल नंबर यहाँ अद्यतन करने के लिए तैयार स्थान (Placeholder) के रूप में रखा गया है। सत्यापित क्षेत्र-विशिष्ट सलाह के लिए कृपया निकटतम कृषि विज्ञान केंद्र (KVK) से संपर्क करें।'
                  : 'Verified store street address, business hours, and telephone details will be updated directly here (Contact / Store Address Placeholder). For location-specific agronomy recommendations, consult your district KVK.'}
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#056035] px-6 py-3 text-xs font-bold text-white hover:bg-[#064B2E] transition-colors shrink-0"
            >
              <span>{t('nav.contact')}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const { state, submitContactEnquiry } = useAppData();
  const { openProductEnquiry } = useWhatsApp();
  const { t, pick } = useLang();
  const [searchParams] = useSearchParams();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [village, setVillage] = useState('');
  const [topic, setTopic] = useState(searchParams.get('topic') || '');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError(t('contactPage.errRequired'));
      return;
    }
    const digits = phone.replace(/[^\d]/g, '');
    if (digits.length < 10) {
      setError(t('contactPage.errPhone'));
      return;
    }
    await submitContactEnquiry({ name, phone, village, topic, message });
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAFCF8] min-h-screen">
      <section className="bg-white border-b border-[#E5EFE4] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#17251B]">
            {t('contactPage.title')}
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#68766B]">{t('contactPage.subtitle')}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 rounded-3xl border border-[#DCEAD9] bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="font-display text-xl font-bold text-[#17251B]">{t('contactPage.formTitle')}</h2>

          {submitted ? (
            <div className="mt-6 rounded-2xl border border-[#DCEAD9] bg-[#EAF5E9] p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#164B30] font-bold">
                <CheckCircle2 className="h-5 w-5 text-[#237A43]" />
                <span>{t('contactPage.sendSuccess')}</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  openProductEnquiry(
                    topic || pick(state.settings.brandName),
                    `Hello Hindustan Bij Bhandar, I am ${name} (${phone}) from ${village}. Enquiry about ${topic || 'Seeds'}: ${message}`
                  )
                }
                className="inline-flex items-center gap-2 rounded-xl bg-[#237A43] px-5 py-3 text-xs font-semibold text-white cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t('nav.whatsappCta')}</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
                  {error}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#17251B] mb-1">
                    {t('contactPage.name')} *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-[#DCEAD9] bg-[#FAFCF8] px-3.5 py-2.5 text-sm focus:border-[#237A43] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#17251B] mb-1">
                    {t('contactPage.phone')} *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-[#DCEAD9] bg-[#FAFCF8] px-3.5 py-2.5 text-sm focus:border-[#237A43] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#17251B] mb-1">
                    {t('contactPage.village')}
                  </label>
                  <input
                    type="text"
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    className="w-full rounded-xl border border-[#DCEAD9] bg-[#FAFCF8] px-3.5 py-2.5 text-sm focus:border-[#237A43] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#17251B] mb-1">
                    {t('contactPage.topic')}
                  </label>
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-xl border border-[#DCEAD9] bg-[#FAFCF8] px-3.5 py-2.5 text-sm focus:border-[#237A43] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#17251B] mb-1">
                  {t('contactPage.message')} *
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-[#DCEAD9] bg-[#FAFCF8] px-3.5 py-2.5 text-sm focus:border-[#237A43] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#237A43] px-6 py-3 text-sm font-semibold text-white hover:bg-[#164B30] transition-colors cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>{t('common.submit')}</span>
              </button>
            </form>
          )}
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 sm:p-8 shadow-xs space-y-4">
            <h2 className="font-display text-xl font-bold text-[#17251B]">{t('contactPage.infoTitle')}</h2>

            <div className="space-y-3 text-sm text-[#17251B]">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#237A43] shrink-0 mt-0.5" />
                <span>{pick(state.settings.address)}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#237A43] shrink-0" />
                <span>{state.settings.whatsappNumber || state.settings.phoneDisplay}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#237A43] shrink-0" />
                <span>{state.settings.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-[#237A43] shrink-0" />
                <span>{pick(state.settings.openingHours)}</span>
              </div>
            </div>

            {!state.settings.whatsappNumber && (
              <div className="rounded-2xl border border-[#F2D57E] bg-[#FFFBEB] p-3.5 text-xs text-[#78350F]">
                {t('contactPage.whatsappNotConfigured')}
              </div>
            )}

            <button
              type="button"
              onClick={() => openProductEnquiry(topic || pick(state.settings.brandName))}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#237A43] px-5 py-3 text-sm font-semibold text-white hover:bg-[#164B30] cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t('nav.whatsappCta')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const LegalPage: React.FC<{ mode: 'privacy' | 'terms' }> = ({ mode }) => {
  const { t } = useLang();
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="rounded-3xl border border-[#DCEAD9] bg-white p-8 shadow-xs">
        <h1 className="font-display text-3xl font-extrabold text-[#17251B]">
          {mode === 'privacy' ? t('legal.privacyTitle') : t('legal.termsTitle')}
        </h1>
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#68766B]">
          {mode === 'privacy' ? t('legal.privacyBody') : t('legal.termsBody')}
        </p>
        <p className="mt-4 text-xs text-[#68766B]">{t('common.icarkvkNotice')}</p>
      </div>
    </div>
  );
};
