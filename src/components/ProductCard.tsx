import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, PackageCheck, Send } from 'lucide-react';
import { useWhatsApp } from '../context/WhatsAppContext';
import { useLang } from '../hooks/useLang';
import type { ProductItem } from '../types/agriculture';

export const ProductCard: React.FC<{ product: ProductItem }> = ({ product }) => {
  const { t, pick } = useLang();
  const { openProductEnquiry } = useWhatsApp();

  const productName = pick(product.name);

  return (
    <div className="group flex flex-col overflow-hidden rounded-[2rem] border border-[#E5E5E5] bg-white p-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#056035]/40 hover:shadow-[0_16px_40px_rgba(5,96,53,0.12)]">
      <div className="relative h-52 overflow-hidden rounded-[1.5rem] bg-[#F9F6EE]">
        <img
          src={product.image || '/images/real/seeds-showcase.jpg'}
          alt={productName}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.isSampleDemo && (
            <span className="rounded-full bg-[#2B2B2B]/85 px-3 py-1 text-[10px] font-bold text-[#F59E0B] backdrop-blur-sm">
              {t('common.sampleBadge')}
            </span>
          )}
          {product.season && product.season !== 'all' && (
            <span className="rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold text-[#056035] shadow-xs backdrop-blur-sm">
              {t(`common.${product.season}`)}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 pt-5">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#056035]">
          <span className="truncate">{pick(product.brand)}</span>
          <span className="rounded-full bg-[#EAF5E9] px-2.5 py-0.5 text-[10px] font-bold text-[#056035] shrink-0">
            {product.cropCategory.toUpperCase()}
          </span>
        </div>

        <h3 className="mt-2 font-display text-lg font-bold text-[#2B2B2B] leading-snug group-hover:text-[#056035] transition-colors">
          {productName}
        </h3>

        <p className="mt-1 text-xs font-medium text-[#4F4F4F]">
          <span className="font-bold text-[#2B2B2B]">{t('common.varietyLabel')}:</span> {pick(product.variety)}
        </p>

        <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[#4F4F4F] line-clamp-3">
          {pick(product.description)}
        </p>

        <div className="mt-4 pt-3 border-t border-[#F0F0F0]">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#2B2B2B]">
            <PackageCheck className="h-3.5 w-3.5 text-[#056035]" />
            <span>{t('common.packSizes')}:</span>
          </div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {product.packSizes.map((sz) => (
              <span
                key={sz}
                className="rounded-full border border-[#E0E0E0] bg-[#FAF8F3] px-3 py-1 text-[11px] font-bold text-[#056035]"
              >
                {sz}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2">
          <Link
            to={
              product.cropSlug
                ? `/crops/${product.cropSlug}`
                : `/contact?topic=${encodeURIComponent(productName)}`
            }
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E0E0E0] bg-[#FAF8F3] px-3 py-2.5 text-xs font-bold text-[#2B2B2B] hover:border-[#056035] hover:text-[#056035] transition-colors"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{t('common.enquire')}</span>
          </Link>
          <button
            type="button"
            onClick={() => openProductEnquiry(productName)}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#056035] px-3 py-2.5 text-xs font-bold text-white shadow-md shadow-[#056035]/20 hover:bg-[#044a29] transition-all cursor-pointer"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span className="truncate">{t('common.whatsappOrder')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
