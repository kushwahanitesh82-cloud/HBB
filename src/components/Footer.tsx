import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone, Sprout } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useWhatsApp } from '../context/WhatsAppContext';
import { useLang } from '../hooks/useLang';

export const Footer: React.FC = () => {
  const { state } = useAppData();
  const { openProductEnquiry } = useWhatsApp();
  const { t, pick } = useLang();

  return (
    <footer className="bg-[#021A15] text-white pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand + Icon-Prefixed Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#056035]">
                <Sprout className="h-5 w-5 text-[#F59E0B]" />
              </div>
              <div>
                <div className="font-display text-base font-extrabold tracking-tight text-white">
                  {pick(state.settings.brandName)}
                </div>
                <div className="text-[11px] font-medium text-[#A3E635]">
                  {pick(state.settings.tagline)}
                </div>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-white/70 max-w-sm">
              {t('brand.shortDesc')}
            </p>
            <ul className="space-y-2.5 pt-2 text-xs text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#64A64E] mt-0.5 shrink-0" />
                <span>{pick(state.settings.address)}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#64A64E] shrink-0" />
                <span>{state.settings.whatsappNumber || state.settings.phoneDisplay}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#64A64E] shrink-0" />
                <span className="break-all">{state.settings.email}</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white/50">
              {t('footer.quickLinks')}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li><Link to="/" className="hover:text-[#A3E635] transition-colors">{t('nav.home')}</Link></li>
              <li><Link to="/seeds" className="hover:text-[#A3E635] transition-colors">{t('nav.seeds')}</Link></li>
              <li><Link to="/crops" className="hover:text-[#A3E635] transition-colors">{t('nav.crops')}</Link></li>
              <li><Link to="/calendar" className="hover:text-[#A3E635] transition-colors">{t('nav.calendar')}</Link></li>
              <li><Link to="/about" className="hover:text-[#A3E635] transition-colors">{t('nav.about')}</Link></li>
              <li><Link to="/contact" className="hover:text-[#A3E635] transition-colors">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          {/* Seed Categories */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white/50">
              {t('footer.seedCategories')}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {state.categories.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/seeds?category=${cat.id}`} className="hover:text-[#A3E635] transition-colors">
                    {pick(cat.name)}
                  </Link>
                </li>
              ))}
              <li><Link to="/fertilizers" className="hover:text-[#A3E635] transition-colors">{t('nav.fertilizers')}</Link></li>
              <li><Link to="/insecticides" className="hover:text-[#A3E635] transition-colors">{t('nav.insecticides')}</Link></li>
              <li><Link to="/fungicides" className="hover:text-[#A3E635] transition-colors">{t('nav.fungicides')}</Link></li>
              <li><Link to="/herbicides" className="hover:text-[#A3E635] transition-colors">{t('nav.herbicides')}</Link></li>
            </ul>
          </div>

          {/* Knowledge & Legal */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white/50">
              {t('footer.knowledgeLinks')}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li><Link to="/diseases" className="hover:text-[#A3E635] transition-colors">{t('nav.diseases')}</Link></li>
              <li><Link to="/organic" className="hover:text-[#A3E635] transition-colors">{t('nav.organic')}</Link></li>
              <li><Link to="/tips" className="hover:text-[#A3E635] transition-colors">{t('nav.tips')}</Link></li>
              <li><Link to="/privacy" className="hover:text-[#A3E635] transition-colors">{t('footer.privacy')}</Link></li>
              <li><Link to="/terms" className="hover:text-[#A3E635] transition-colors">{t('footer.terms')}</Link></li>
              <li>
                <Link to="/admin" className="inline-flex items-center gap-1.5 hover:text-[#A3E635] transition-colors">
                  <span>{t('nav.admin')}</span>
                  <span className="rounded-full bg-[#056035] px-2 py-0.5 text-[10px] font-bold text-[#A3E635]">
                    CMS
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/60">
          <div>{t('footer.copyright')}</div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => openProductEnquiry(pick(state.settings.brandName))}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/10 px-4 text-xs font-semibold text-white hover:bg-[#056035] transition-colors cursor-pointer"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#A3E635]" />
              <span>WhatsApp</span>
            </button>
            <a
              href={state.settings.socialLinks.youtube}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center rounded-full bg-white/10 px-3.5 text-xs font-semibold text-white hover:bg-[#056035] transition-colors"
            >
              YT
            </a>
            <a
              href={state.settings.socialLinks.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center rounded-full bg-white/10 px-3.5 text-xs font-semibold text-white hover:bg-[#056035] transition-colors"
            >
              FB
            </a>
            <a
              href={state.settings.socialLinks.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center rounded-full bg-white/10 px-3.5 text-xs font-semibold text-white hover:bg-[#056035] transition-colors"
            >
              IG
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
