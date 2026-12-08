import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, IndianRupee, PackageCheck } from 'lucide-react';
import { formatInr, getSeedCommercialInfo } from '../data/productPricingCatalog';
import { SEED_CATALOGUE } from '../data/seedCatalogueData';
import { useLang } from '../hooks/useLang';
import type { ProductItem } from '../types/agriculture';

const SEED_BY_SLUG = new Map(SEED_CATALOGUE.map((s) => [s.slug, s]));

export const ProductCard: React.FC<{ product: ProductItem }> = ({ product }) => {
  const { t, pick } = useLang();

  const productName = pick(product.name);
  const matchedSeed = product.cropSlug ? SEED_BY_SLUG.get(product.cropSlug) : undefined;
  const commercial = useMemo(
    () => (matchedSeed ? getSeedCommercialInfo(matchedSeed) : null),
    [matchedSeed]
  );

  const packVariants = useMemo(() => {
    if (commercial && commercial.packVariants.length > 0) {
      return commercial.packVariants;
    }
    return product.packSizes.map((size, idx) => ({
      size,
      estimatedInr: idx === 0 ? 450 : 950 + idx * 450,
    }));
  }, [commercial, product.packSizes]);

  const [selectedPackIdx, setSelectedPackIdx] = useState(0);
  const activePack = packVariants[selectedPackIdx] ?? packVariants[0];
  const displayBrand = commercial ? pick(commercial.brand) : pick(product.brand);
  const detailPath = matchedSeed
    ? `/seeds/${matchedSeed.slug}`
    : product.cropSlug
      ? `/crops/${product.cropSlug}`
      : '/products';

  return (
    <div className="group flex flex-col overflow-hidden rounded-[2rem] border border-[#E5E5E5] bg-white p-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#056035]/40 hover:shadow-[0_16px_40px_rgba(5,96,53,0.12)]">
      <Link to={detailPath} className="relative h-52 overflow-hidden rounded-[1.5rem] bg-[#F9F6EE]">
        <img
          src={product.image || '/images/real/seeds-showcase.jpg'}
          alt={productName}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.season && product.season !== 'all' && (
            <span className="rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold text-[#056035] shadow-xs backdrop-blur-sm">
              {t(`common.${product.season}`)}
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4 pt-5">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#056035]">
          <span className="truncate">{displayBrand}</span>
          <span className="rounded-full bg-[#EAF5ED] px-2.5 py-0.5 text-[10px] font-bold text-[#056035] shrink-0">
            {product.cropCategory.toUpperCase()}
          </span>
        </div>

        <Link to={detailPath}>
          <h3 className="mt-2 font-display text-lg font-bold text-[#2B2B2B] leading-snug group-hover:text-[#056035] transition-colors">
            {productName}
          </h3>
        </Link>

        <p className="mt-1 text-xs font-medium text-[#4F4F4F]">
          <span className="font-bold text-[#2B2B2B]">{t('common.varietyLabel')}:</span> {pick(product.variety)}
        </p>

        <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[#4F4F4F] line-clamp-2">
          {pick(product.description)}
        </p>

        <div className="mt-4 pt-3 border-t border-[#F0F0F0] flex items-center justify-between gap-2">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#68766B]">
              {t('common.estPriceShort')}
            </div>
            <div className="mt-0.5 flex items-center gap-0.5 font-display text-lg font-extrabold text-[#056035]">
              <IndianRupee className="h-4 w-4 shrink-0" />
              <span>{activePack ? formatInr(activePack.estimatedInr).replace('₹', '') : '—'}</span>
            </div>
          </div>
          {activePack && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F3] border border-[#E5E5E5] px-2.5 py-1 text-[11px] font-bold text-[#2B2B2B]">
              <PackageCheck className="h-3.5 w-3.5 text-[#056035]" />
              {activePack.size}
            </span>
          )}
        </div>

        {packVariants.length > 1 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {packVariants.map((pv, idx) => (
              <button
                key={pv.size}
                type="button"
                onClick={() => setSelectedPackIdx(idx)}
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold transition-colors cursor-pointer ${
                  idx === selectedPackIdx
                    ? 'bg-[#056035] text-white'
                    : 'border border-[#E0E0E0] bg-[#FAF8F3] text-[#4F4F4F] hover:border-[#056035]'
                }`}
              >
                {pv.size}
              </button>
            ))}
          </div>
        )}

        <Link
          to={detailPath}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#056035] px-4 py-2.5 text-xs font-bold text-white shadow-sm shadow-[#056035]/20 hover:bg-[#064B2E] transition-colors"
        >
          <span>{t('common.viewDetails')}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
};
