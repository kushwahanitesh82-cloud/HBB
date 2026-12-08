import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Bug, FlaskConical, Leaf, Package, Search, ShieldAlert, Sprout, X } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { SEED_CATALOGUE } from '../data/seedCatalogueData';
import { getMergedAgriProducts } from '../data/agriCatalogueAll';
import { formatInr, getAgroCommercialInfo, getSeedCommercialInfo } from '../data/productPricingCatalog';
import { useLang } from '../hooks/useLang';

export const SearchModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { state } = useAppData();
  const { t, pick, lang } = useLang();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) return null;
    const matchBi = (hi: string, en: string, extra = '') =>
      hi.toLowerCase().includes(q) || en.toLowerCase().includes(q) || extra.toLowerCase().includes(q);

    const allSeeds = [...SEED_CATALOGUE, ...state.customSeeds];
    const allAgriInputs = getMergedAgriProducts(state.customAgriProducts || []);
    return {
      agriInputs: allAgriInputs.filter((item) => {
        const commercial = getAgroCommercialInfo(item);
        return matchBi(
          item.name.hi,
          item.name.en,
          `${commercial.brand.hi} ${commercial.brand.en} ${commercial.manufacturer} ${item.activeIngredient.hi} ${item.activeIngredient.en} ${item.subTypeLabel.hi} ${item.subTypeLabel.en} ${item.targetPestsOrDiseases.hi} ${item.targetPestsOrDiseases.en}`
        );
      }),
      seeds: allSeeds.filter((s) => {
        const commercial = getSeedCommercialInfo(s);
        return matchBi(
          s.name.hi,
          s.name.en,
          `${commercial.brand.hi} ${commercial.brand.en} ${s.scientificName} ${s.category} ${s.popularVarieties.join(' ')}`
        );
      }),
      crops: state.crops.filter((c) =>
        matchBi(
          c.name.hi,
          c.name.en,
          `${c.scientificName} ${c.popularVarieties.map((v) => v.name).join(' ')}`
        )
      ),
      products: state.products.filter((p) =>
        matchBi(p.name.hi, p.name.en, `${p.variety.hi} ${p.variety.en} ${p.brand.en}`)
      ),
      fertilizers: state.fertilizers.filter((f) =>
        matchBi(f.name.hi, f.name.en, `${f.nutrientComposition.hi} ${f.nutrientComposition.en}`)
      ),
      medicines: state.medicines.filter((m) =>
        matchBi(
          m.name.hi,
          m.name.en,
          `${m.activeIngredient.hi} ${m.activeIngredient.en} ${m.targetPestOrDisease.hi} ${m.targetPestOrDisease.en}`
        )
      ),
      diseases: state.diseases.filter((d) =>
        matchBi(d.name.hi, d.name.en, `${d.affectedCrop.hi} ${d.affectedCrop.en} ${d.symptoms.hi} ${d.symptoms.en}`)
      ),
      organic: state.organicTopics.filter((o) => matchBi(o.title.hi, o.title.en, `${o.summary.hi} ${o.summary.en}`)),
      articles: state.articles.filter((a) => matchBi(a.title.hi, a.title.en, `${a.excerpt.hi} ${a.excerpt.en}`)),
    };
  }, [q, state]);

  if (!isOpen) return null;

  const totalCount = results
    ? results.agriInputs.length +
      results.seeds.length +
      results.crops.length +
      results.products.length +
      results.fertilizers.length +
      results.medicines.length +
      results.diseases.length +
      results.organic.length +
      results.articles.length
    : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-[#17251B]/50 backdrop-blur-sm p-4 pt-16 sm:pt-24">
      <div className="w-full max-w-3xl rounded-3xl bg-white shadow-2xl border border-[#DCEAD9] overflow-hidden animate-fade-up">
        <div className="flex items-center gap-3 border-b border-[#E8EFE7] px-5 py-4">
          <Search className="h-5 w-5 text-[#237A43] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('nav.searchPlaceholder')}
            className="w-full bg-transparent text-base text-[#17251B] placeholder:text-[#68766B] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-[#68766B] hover:bg-[#EAF5E9] hover:text-[#17251B] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-5">
          {!q && (
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#68766B]">
                {lang === 'hi' ? 'लोकप्रिय खोज शब्द (हिन्दी व अंग्रेजी)' : 'Popular Searches (Hindi & English)'}
              </p>
              <div className="flex flex-wrap gap-2">
                {(lang === 'hi'
                  ? ['गेहूँ', 'धान', 'सरसों', 'टमाटर', 'यूरिया', 'रतुआ', 'जीवामृत', 'फॉल आर्मीवर्म']
                  : ['Wheat', 'Rice', 'Mustard', 'Tomato', 'Urea', 'Rust', 'Jeevamrit', 'Fall Armyworm']
                ).map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setQuery(chip)}
                    className="rounded-full bg-[#EAF5E9] px-3.5 py-1.5 text-xs font-medium text-[#164B30] hover:bg-[#237A43] hover:text-white transition-colors cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          )}

          {q && totalCount === 0 && (
            <div className="py-10 text-center text-sm text-[#68766B]">{t('common.noResults')}</div>
          )}

          {results && totalCount > 0 && (
            <div className="space-y-5">
              {results.agriInputs.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-[#237A43]">
                    <div className="flex items-center gap-2">
                      <FlaskConical className="h-4 w-4" />
                      <span>{t('agriCatalogue.allSectionsTitle')} ({results.agriInputs.length})</span>
                    </div>
                    <Link to="/products" onClick={onClose} className="text-[11px] underline">
                      {t('common.viewAll')}
                    </Link>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {results.agriInputs.slice(0, 8).map((item) => {
                      const info = getAgroCommercialInfo(item);
                      const pack = info.packVariants[0];
                      return (
                        <Link
                          key={item.id}
                          to={`/product/${item.slug}`}
                          onClick={onClose}
                          className="flex items-center gap-3 rounded-xl border border-[#E8EFE7] p-2.5 hover:border-[#237A43] hover:bg-[#FAFCF8]"
                        >
                          <img
                            src={item.image}
                            alt={pick(item.altText)}
                            className="h-10 w-14 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-semibold text-[#17251B] truncate">{pick(item.name)}</div>
                            <div className="text-[11px] text-[#056035] font-semibold truncate">
                              {pick(info.brand)} • {pack ? `${formatInr(pack.estimatedInr)} / ${pack.size}` : ''}
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 text-[#237A43] shrink-0" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {results.seeds.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#237A43]">
                    <Sprout className="h-4 w-4" />
                    <span>{t('nav.seeds')} ({results.seeds.length})</span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {results.seeds.slice(0, 6).map((s) => {
                      const info = getSeedCommercialInfo(s);
                      const pack = info.packVariants[0];
                      return (
                        <Link
                          key={s.id}
                          to={`/seeds/${s.slug}`}
                          onClick={onClose}
                          className="flex items-center gap-3 rounded-xl border border-[#E8EFE7] p-2.5 hover:border-[#237A43] hover:bg-[#FAFCF8]"
                        >
                          <img
                            src={s.image}
                            alt={pick(s.altText)}
                            className="h-10 w-14 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-semibold text-[#17251B] truncate">{pick(s.name)}</div>
                            <div className="text-[11px] text-[#056035] font-semibold truncate">
                              {pick(info.brand)} • {pack ? `${formatInr(pack.estimatedInr)} / ${pack.size}` : ''}
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 text-[#237A43] shrink-0" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {results.crops.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#237A43]">
                    <Sprout className="h-4 w-4" />
                    <span>{t('nav.crops')} ({results.crops.length})</span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {results.crops.slice(0, 6).map((c) => (
                      <Link
                        key={c.id}
                        to={`/crops/${c.slug}`}
                        onClick={onClose}
                        className="flex items-center justify-between rounded-xl border border-[#E8EFE7] p-3 hover:border-[#237A43] hover:bg-[#FAFCF8]"
                      >
                        <div>
                          <div className="text-sm font-semibold text-[#17251B]">{pick(c.name)}</div>
                          <div className="text-xs text-[#68766B] line-clamp-1">{pick(c.shortTagline)}</div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#237A43] shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.products.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#237A43]">
                    <Package className="h-4 w-4" />
                    <span>{t('nav.seeds')} ({results.products.length})</span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {results.products.slice(0, 4).map((p) => (
                      <Link
                        key={p.id}
                        to={`/seeds?q=${encodeURIComponent(pick(p.name))}`}
                        onClick={onClose}
                        className="flex items-center justify-between rounded-xl border border-[#E8EFE7] p-3 hover:border-[#237A43] hover:bg-[#FAFCF8]"
                      >
                        <div>
                          <div className="text-sm font-semibold text-[#17251B]">{pick(p.name)}</div>
                          <div className="text-xs text-[#68766B]">{pick(p.variety)}</div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#237A43] shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.diseases.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#237A43]">
                    <Bug className="h-4 w-4" />
                    <span>{t('nav.diseases')} ({results.diseases.length})</span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {results.diseases.slice(0, 4).map((d) => (
                      <Link
                        key={d.id}
                        to={`/diseases?slug=${d.slug}`}
                        onClick={onClose}
                        className="flex items-center justify-between rounded-xl border border-[#E8EFE7] p-3 hover:border-[#237A43] hover:bg-[#FAFCF8]"
                      >
                        <div>
                          <div className="text-sm font-semibold text-[#17251B]">{pick(d.name)}</div>
                          <div className="text-xs text-[#68766B]">{pick(d.affectedCrop)}</div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#237A43] shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.fertilizers.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#237A43]">
                    <FlaskConical className="h-4 w-4" />
                    <span>{t('nav.fertilizers')} ({results.fertilizers.length})</span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {results.fertilizers.slice(0, 4).map((f) => (
                      <Link
                        key={f.id}
                        to={`/fertilizers?slug=${f.slug}`}
                        onClick={onClose}
                        className="flex items-center justify-between rounded-xl border border-[#E8EFE7] p-3 hover:border-[#237A43] hover:bg-[#FAFCF8]"
                      >
                        <div>
                          <div className="text-sm font-semibold text-[#17251B]">{pick(f.name)}</div>
                          <div className="text-xs text-[#68766B]">{pick(f.nutrientComposition)}</div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#237A43] shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.medicines.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#237A43]">
                    <ShieldAlert className="h-4 w-4" />
                    <span>{t('nav.medicines')} ({results.medicines.length})</span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {results.medicines.slice(0, 4).map((m) => (
                      <Link
                        key={m.id}
                        to={`/medicines?slug=${m.slug}`}
                        onClick={onClose}
                        className="flex items-center justify-between rounded-xl border border-[#E8EFE7] p-3 hover:border-[#237A43] hover:bg-[#FAFCF8]"
                      >
                        <div>
                          <div className="text-sm font-semibold text-[#17251B]">{pick(m.name)}</div>
                          <div className="text-xs text-[#68766B]">{pick(m.targetPestOrDisease)}</div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#237A43] shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.organic.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#237A43]">
                    <Leaf className="h-4 w-4" />
                    <span>{t('nav.organic')} ({results.organic.length})</span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {results.organic.slice(0, 4).map((o) => (
                      <Link
                        key={o.id}
                        to={`/organic#${o.slug}`}
                        onClick={onClose}
                        className="flex items-center justify-between rounded-xl border border-[#E8EFE7] p-3 hover:border-[#237A43] hover:bg-[#FAFCF8]"
                      >
                        <div className="text-sm font-semibold text-[#17251B]">{pick(o.title)}</div>
                        <ArrowRight className="h-4 w-4 text-[#237A43] shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.articles.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#237A43]">
                    <BookOpen className="h-4 w-4" />
                    <span>{t('nav.tips')} ({results.articles.length})</span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {results.articles.slice(0, 4).map((a) => (
                      <Link
                        key={a.id}
                        to={`/tips#${a.slug}`}
                        onClick={onClose}
                        className="flex items-center justify-between rounded-xl border border-[#E8EFE7] p-3 hover:border-[#237A43] hover:bg-[#FAFCF8]"
                      >
                        <div className="text-sm font-semibold text-[#17251B] line-clamp-1">{pick(a.title)}</div>
                        <ArrowRight className="h-4 w-4 text-[#237A43] shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
