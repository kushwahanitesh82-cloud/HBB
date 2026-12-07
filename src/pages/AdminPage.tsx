import React, { useState } from 'react';
import {
  BookOpen,
  Bug,
  CheckCircle2,
  Database,
  FlaskConical,
  HelpCircle,
  LogOut,
  Package,
  Plus,
  RotateCcw,
  Save,
  Settings,
  ShieldCheck,
  Sprout,
  Trash2,
  Upload,
} from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { buildCropGuide } from '../data/cropBuilder';
import { SEED_CATALOGUE } from '../data/seedCatalogueData';
import { seedEntryFromCropGuide } from '../data/seedCatalogueBuilder';
import { AGRI_PRODUCTS_CATALOGUE, AGRI_SECTIONS_META } from '../data/agriCatalogueAll';
import { buildAgriProduct } from '../data/agriProductBuilder';
import { useLang } from '../hooks/useLang';
import type {
  AgriSectionId,
  DiseaseItem,
  FAQItem,
  FarmingArticle,
  FertilizerItem,
  MedicineCategoryId,
  MedicineItem,
  ProductItem,
  SeedCategoryId,
} from '../types/agriculture';

type AdminTab =
  | 'overview'
  | 'products'
  | 'crops'
  | 'fertilizers'
  | 'medicines'
  | 'diseases'
  | 'articles'
  | 'faqs'
  | 'settings';

export const AdminPage: React.FC = () => {
  const {
    state,
    isSupabaseMode,
    isAdminAuthenticated,
    adminEmail,
    loginAdmin,
    loginDemoAdmin,
    logoutAdmin,
    updateSection,
    uploadImage,
    resetToDefaults,
  } = useAppData();
  const { t, pick, lang } = useLang();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [toast, setToast] = useState('');

  // Quick add/edit forms
  const [newProd, setNewProd] = useState({
    nameHi: '',
    nameEn: '',
    brandHi: 'हिन्दुस्तान बीज भंडार',
    brandEn: 'Hindustan Bij Bhandar',
    cropCategory: 'cereal' as SeedCategoryId,
    cropSlug: 'wheat',
    varietyHi: '',
    varietyEn: '',
    descHi: '',
    descEn: '',
    packSizes: '10 kg, 25 kg',
    image: '/images/real/seeds-showcase.jpg',
    featured: true,
  });

  const [newCropForm, setNewCropForm] = useState({
    nameHi: '',
    nameEn: '',
    scientificName: '',
    category: 'vegetables' as SeedCategoryId,
    season: 'kharif' as 'kharif' | 'rabi' | 'zaid' | 'all',
    taglineHi: '',
    taglineEn: '',
    introHi: '',
    introEn: '',
    varietyName: '',
  });

  const [newFert, setNewFert] = useState({
    nameHi: '',
    nameEn: '',
    type: 'chemical' as FertilizerItem['type'],
    compHi: '',
    compEn: '',
    whatHi: '',
    whatEn: '',
    cropsHi: '',
    cropsEn: '',
  });

  const [newMed, setNewMed] = useState({
    nameHi: '',
    nameEn: '',
    category: 'insecticides' as MedicineCategoryId,
    activeHi: '',
    activeEn: '',
    targetHi: '',
    targetEn: '',
    cropsHi: '',
    cropsEn: '',
  });

  const [newAgriProd, setNewAgriProd] = useState({
    section: 'fertilizers' as AgriSectionId,
    nameHi: '',
    nameEn: '',
    activeHi: '',
    activeEn: '',
    cropsHi: '',
    cropsEn: '',
    purposeHi: '',
    purposeEn: '',
    dosageHi: '',
    dosageEn: '',
  });

  const [newDisease, setNewDisease] = useState({
    nameHi: '',
    nameEn: '',
    cropSlug: 'wheat',
    cropHi: 'गेहूँ (Wheat)',
    cropEn: 'Wheat',
    type: 'fungal' as DiseaseItem['type'],
    symptomsHi: '',
    symptomsEn: '',
    causesHi: '',
    causesEn: '',
  });

  const [newArticle, setNewArticle] = useState({
    titleHi: '',
    titleEn: '',
    category: 'kharif' as FarmingArticle['category'],
    excerptHi: '',
    excerptEn: '',
    bodyHi: '',
    bodyEn: '',
    image: '/images/real/hero-farm.jpg',
  });

  const [newFaq, setNewFaq] = useState({
    qHi: '',
    qEn: '',
    aHi: '',
    aEn: '',
  });

  const [settingsDraft, setSettingsDraft] = useState(state.settings);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const res = await loginAdmin(email, password);
    if (!res.ok) setAuthError(res.error || 'Login failed');
  };

  const handleImageInput = async (e: React.ChangeEvent<HTMLInputElement>, onUrl: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadImage(file);
    onUrl(url);
    notify(t('admin.savedToast'));
  };

  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-[80vh] bg-[#FAFCF8] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-[#DCEAD9] bg-white p-8 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF5E9] text-[#237A43]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-[#17251B]">{t('admin.loginTitle')}</h1>
              <p className="text-xs text-[#68766B]">{t('admin.loginSubtitle')}</p>
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-[#EAF5E9]/70 px-3.5 py-2.5 text-[11px] font-medium text-[#164B30] flex items-center gap-2">
            <Database className="h-4 w-4 shrink-0" />
            <span>{isSupabaseMode ? t('admin.modeSupabase') : t('admin.modeLocal')}</span>
          </div>

          {authError && (
            <div className="mt-4 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-semibold text-red-700">
              {authError}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#17251B] mb-1">{t('admin.email')}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@hindustanbijbhandar.com"
                className="w-full rounded-xl border border-[#DCEAD9] bg-[#FAFCF8] px-3.5 py-2.5 text-sm focus:border-[#237A43] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#17251B] mb-1">{t('admin.password')}</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[#DCEAD9] bg-[#FAFCF8] px-3.5 py-2.5 text-sm focus:border-[#237A43] focus:outline-none"
              />
            </div>
            {isSupabaseMode && (
              <button
                type="submit"
                className="w-full rounded-xl bg-[#237A43] py-3 text-sm font-semibold text-white hover:bg-[#164B30] cursor-pointer"
              >
                {t('admin.loginBtn')}
              </button>
            )}
          </form>

          {!isSupabaseMode && (
            <button
              type="button"
              onClick={loginDemoAdmin}
              className="mt-3 w-full rounded-xl bg-[#237A43] py-3 text-sm font-semibold text-white hover:bg-[#164B30] cursor-pointer"
            >
              {t('admin.demoLoginBtn')}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAFCF8] min-h-screen pb-16">
      {/* Admin Top Bar */}
      <div className="bg-white border-b border-[#E5EFE4]">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#17251B]">{t('admin.title')}</h1>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[#68766B]">
              <span>{adminEmail}</span>
              <span>•</span>
              <span className="text-[#237A43] font-semibold">
                {isSupabaseMode ? t('admin.modeSupabase') : t('admin.modeLocal')}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={async () => {
                await resetToDefaults();
                setSettingsDraft(state.settings);
                notify(t('admin.savedToast'));
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCEAD9] bg-white px-3.5 py-2 text-xs font-semibold text-[#17251B] hover:bg-[#EAF5E9] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t('admin.resetDemo')}</span>
            </button>
            <button
              type="button"
              onClick={logoutAdmin}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#17251B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#237A43] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{t('admin.logout')}</span>
            </button>
          </div>
        </div>

        {/* Admin Tabs */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-wrap gap-1.5 pb-4">
          {(
            [
              { id: 'overview', icon: Database },
              { id: 'products', icon: Package },
              { id: 'crops', icon: Sprout },
              { id: 'fertilizers', icon: FlaskConical },
              { id: 'medicines', icon: ShieldCheck },
              { id: 'diseases', icon: Bug },
              { id: 'articles', icon: BookOpen },
              { id: 'faqs', icon: HelpCircle },
              { id: 'settings', icon: Settings },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  if (item.id === 'settings') setSettingsDraft(state.settings);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                  tab === item.id
                    ? 'bg-[#237A43] text-white'
                    : 'bg-[#FAFCF8] border border-[#DCEAD9] text-[#17251B] hover:bg-[#EAF5E9]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{t(`admin.tabs.${item.id}`)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-2xl bg-[#164B30] px-4 py-3 text-xs font-semibold text-white shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-[#EABF45]" />
          <span>{toast}</span>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: t('seedsPage.totalSeedsCount'), count: SEED_CATALOGUE.length + state.customSeeds.length, toTab: 'crops' as AdminTab },
              { label: t('agriCatalogue.allSectionsTitle'), count: AGRI_PRODUCTS_CATALOGUE.length + (state.customAgriProducts?.length || 0), toTab: 'medicines' as AdminTab },
              { label: t('admin.tabs.products'), count: state.products.length, toTab: 'products' as AdminTab },
              { label: t('admin.tabs.crops'), count: state.crops.length, toTab: 'crops' as AdminTab },
              { label: t('admin.tabs.fertilizers'), count: state.fertilizers.length, toTab: 'fertilizers' as AdminTab },
              { label: t('admin.tabs.medicines'), count: state.medicines.length, toTab: 'medicines' as AdminTab },
              { label: t('admin.tabs.diseases'), count: state.diseases.length, toTab: 'diseases' as AdminTab },
              { label: t('admin.tabs.articles'), count: state.articles.length, toTab: 'articles' as AdminTab },
              { label: t('admin.tabs.faqs'), count: state.faqs.length, toTab: 'faqs' as AdminTab },
            ].map((stat) => (
              <button
                key={stat.label}
                type="button"
                onClick={() => setTab(stat.toTab)}
                className="rounded-2xl border border-[#DCEAD9] bg-white p-5 text-left hover:border-[#237A43] transition-colors cursor-pointer"
              >
                <div className="text-2xl font-extrabold font-display text-[#237A43]">{stat.count}</div>
                <div className="mt-1 text-xs font-semibold text-[#17251B]">{stat.label}</div>
              </button>
            ))}
          </div>
        )}

        {/* PRODUCTS CRUD */}
        {tab === 'products' && (
          <div className="space-y-8">
            <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#17251B] flex items-center gap-2">
                <Plus className="h-5 w-5 text-[#237A43]" />
                <span>{t('common.add')} — {t('admin.tabs.products')}</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input
                  placeholder="Product Name (हिन्दी)"
                  value={newProd.nameHi}
                  onChange={(e) => setNewProd({ ...newProd, nameHi: e.target.value })}
                  className="rounded-xl border border-[#DCEAD9] px-3 py-2.5"
                />
                <input
                  placeholder="Product Name (English)"
                  value={newProd.nameEn}
                  onChange={(e) => setNewProd({ ...newProd, nameEn: e.target.value })}
                  className="rounded-xl border border-[#DCEAD9] px-3 py-2.5"
                />
                <input
                  placeholder="Variety (हिन्दी)"
                  value={newProd.varietyHi}
                  onChange={(e) => setNewProd({ ...newProd, varietyHi: e.target.value })}
                  className="rounded-xl border border-[#DCEAD9] px-3 py-2.5"
                />
                <input
                  placeholder="Variety (English)"
                  value={newProd.varietyEn}
                  onChange={(e) => setNewProd({ ...newProd, varietyEn: e.target.value })}
                  className="rounded-xl border border-[#DCEAD9] px-3 py-2.5"
                />
                <select
                  value={newProd.cropCategory}
                  onChange={(e) => setNewProd({ ...newProd, cropCategory: e.target.value as SeedCategoryId })}
                  className="rounded-xl border border-[#DCEAD9] px-3 py-2.5"
                >
                  {state.categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {pick(c.name)}
                    </option>
                  ))}
                </select>
                <input
                  placeholder="Pack sizes (comma separated: 5 kg, 10 kg)"
                  value={newProd.packSizes}
                  onChange={(e) => setNewProd({ ...newProd, packSizes: e.target.value })}
                  className="rounded-xl border border-[#DCEAD9] px-3 py-2.5"
                />
                <textarea
                  placeholder="Description (हिन्दी)"
                  value={newProd.descHi}
                  onChange={(e) => setNewProd({ ...newProd, descHi: e.target.value })}
                  className="rounded-xl border border-[#DCEAD9] px-3 py-2.5"
                />
                <textarea
                  placeholder="Description (English)"
                  value={newProd.descEn}
                  onChange={(e) => setNewProd({ ...newProd, descEn: e.target.value })}
                  className="rounded-xl border border-[#DCEAD9] px-3 py-2.5"
                />
                <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 rounded-xl border border-[#DCEAD9] bg-[#FAFCF8] px-3.5 py-2 cursor-pointer hover:bg-[#EAF5E9]">
                    <Upload className="h-4 w-4 text-[#237A43]" />
                    <span>{lang === 'hi' ? 'चित्र अपलोड करें' : 'Upload Product Image'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageInput(e, (url) => setNewProd((p) => ({ ...p, image: url })))}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!newProd.nameEn.trim() && !newProd.nameHi.trim()) return;
                      const item: ProductItem = {
                        id: `prod-${Date.now()}`,
                        slug: (newProd.nameEn || newProd.nameHi).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                        name: { hi: newProd.nameHi || newProd.nameEn, en: newProd.nameEn || newProd.nameHi },
                        brand: { hi: newProd.brandHi, en: newProd.brandEn },
                        cropCategory: newProd.cropCategory,
                        cropSlug: newProd.cropSlug,
                        variety: { hi: newProd.varietyHi || 'मानक किस्म', en: newProd.varietyEn || 'Standard Variety' },
                        description: { hi: newProd.descHi || newProd.descEn, en: newProd.descEn || newProd.descHi },
                        packSizes: newProd.packSizes.split(',').map((s) => s.trim()).filter(Boolean),
                        image: newProd.image,
                        featured: newProd.featured,
                        isSampleDemo: false,
                        season: 'all',
                      };
                      await updateSection('products', [item, ...state.products]);
                      setNewProd({ ...newProd, nameHi: '', nameEn: '', varietyHi: '', varietyEn: '', descHi: '', descEn: '' });
                      notify(t('admin.savedToast'));
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#237A43] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#164B30] cursor-pointer"
                  >
                    <Save className="h-4 w-4" />
                    <span>{t('common.save')}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {state.products.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[#DCEAD9] bg-white p-4"
                >
                  <div className="flex items-center gap-3">
                    <img src={p.image} alt="" className="h-12 w-12 rounded-xl object-cover bg-[#EAF5E9]" />
                    <div>
                      <div className="text-sm font-bold text-[#17251B]">{pick(p.name)}</div>
                      <div className="text-xs text-[#68766B]">
                        {pick(p.variety)} • {p.packSizes.join(', ')}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await updateSection('products', state.products.filter((x) => x.id !== p.id));
                      notify(t('admin.deletedToast'));
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 cursor-pointer self-start sm:self-center"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>{t('common.delete')}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CROPS & CATEGORIES */}
        {tab === 'crops' && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#17251B]">
                {t('common.add')} — {t('admin.tabs.crops')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input
                  placeholder="Crop Name (हिन्दी)"
                  value={newCropForm.nameHi}
                  onChange={(e) => setNewCropForm({ ...newCropForm, nameHi: e.target.value })}
                  className="rounded-xl border border-[#DCEAD9] px-3 py-2.5"
                />
                <input
                  placeholder="Crop Name (English)"
                  value={newCropForm.nameEn}
                  onChange={(e) => setNewCropForm({ ...newCropForm, nameEn: e.target.value })}
                  className="rounded-xl border border-[#DCEAD9] px-3 py-2.5"
                />
                <input
                  placeholder="Scientific Name (e.g., Oryza sativa)"
                  value={newCropForm.scientificName}
                  onChange={(e) => setNewCropForm({ ...newCropForm, scientificName: e.target.value })}
                  className="rounded-xl border border-[#DCEAD9] px-3 py-2.5"
                />
                <input
                  placeholder="Key Variety Name (e.g., Pusa-44)"
                  value={newCropForm.varietyName}
                  onChange={(e) => setNewCropForm({ ...newCropForm, varietyName: e.target.value })}
                  className="rounded-xl border border-[#DCEAD9] px-3 py-2.5"
                />
                <input
                  placeholder="Tagline (हिन्दी)"
                  value={newCropForm.taglineHi}
                  onChange={(e) => setNewCropForm({ ...newCropForm, taglineHi: e.target.value })}
                  className="rounded-xl border border-[#DCEAD9] px-3 py-2.5"
                />
                <input
                  placeholder="Tagline (English)"
                  value={newCropForm.taglineEn}
                  onChange={(e) => setNewCropForm({ ...newCropForm, taglineEn: e.target.value })}
                  className="rounded-xl border border-[#DCEAD9] px-3 py-2.5"
                />
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!newCropForm.nameEn.trim() && !newCropForm.nameHi.trim()) return;
                  const slug = (newCropForm.nameEn || newCropForm.nameHi)
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, '-');
                  const created = buildCropGuide({
                    slug,
                    category: newCropForm.category,
                    season: newCropForm.season,
                    isPopularHome: false,
                    name: { hi: newCropForm.nameHi || newCropForm.nameEn, en: newCropForm.nameEn || newCropForm.nameHi },
                    scientificName: newCropForm.scientificName || 'Botanical name pending',
                    image: '/images/real/hero-farm.jpg',
                    accentColor: '#237A43',
                    shortTagline: { hi: newCropForm.taglineHi || 'फसल मार्गदर्शन', en: newCropForm.taglineEn || 'Crop guide' },
                    introduction: { hi: newCropForm.introHi || newCropForm.taglineHi || 'एडमिन द्वारा जोड़ी गई फसल मार्गदर्शिका।', en: newCropForm.introEn || newCropForm.taglineEn || 'Admin-added crop guide.' },
                    popularVarieties: [
                      {
                        name: newCropForm.varietyName || 'Regional Improved Variety',
                        regionNote: { hi: 'क्षेत्रीय KVK अनुशंसा अनुसार', en: 'Per regional KVK recommendation' },
                        traits: { hi: 'अच्छी उपज एवं सहनशीलता', en: 'Balanced yield and stress tolerance' },
                      },
                    ],
                    suitableClimate: { hi: 'क्षेत्रीय जलवायु के अनुसार', en: 'As per regional agro-climatic zone' },
                    bestSowingSeason: { hi: 'खरीफ / रबी स्थानीय समय अनुसार', en: 'Aligned to local Kharif/Rabi window' },
                    soilRequirements: { hi: 'अच्छी जल निकासी वाली दोमट मिट्टी', en: 'Well-drained fertile loam' },
                    fieldPreparation: { hi: '2–3 जुताई व समतलीकरण', en: '2–3 harrowings and levelling' },
                    seedQuantity: { hi: 'क्षेत्र एवं किस्म अनुसार KVK से पुष्टि करें', en: 'Confirm seed rate per variety with local KVK' },
                    seedTreatment: { hi: 'बुवाई से पूर्व अनुमोदित बीज उपचार', en: 'Pre-sowing registered seed treatment' },
                    sowingMethods: { hi: 'कतार में बुवाई', en: 'Line sowing' },
                    plantSpacing: { hi: 'अनुशंसित कतार व पौध दूरी', en: 'Recommended row and plant spacing' },
                    irrigationSchedule: { hi: 'क्रांतिक अवस्थाओं पर सिंचाई', en: 'Irrigate at critical growth stages' },
                    fertilizerRequirements: { hi: 'मृदा स्वास्थ्य कार्ड अनुसार संतुलित NPK', en: 'Soil Health Card guided balanced NPK' },
                    weedManagement: { hi: 'शुरुआती 30–40 दिन में निराई-गुड़ाई', en: 'Timely weeding in first 30–40 days' },
                    pestIdentification: { hi: 'नियमित खेत निगरानी', en: 'Regular field scouting' },
                    diseaseIdentification: { hi: 'प्रारंभिक लक्षण पहचान', en: 'Early symptom scouting' },
                    cropProtection: { hi: 'एकीकृत कीट व रोग प्रबंधन (IPM/IDM)', en: 'Integrated Pest & Disease Management' },
                    growthStages: { hi: ['अंकुरण', 'वानस्पतिक', 'फूल', 'पकना'], en: ['Emergence', 'Vegetative', 'Flowering', 'Maturity'] },
                    harvestingTime: { hi: 'फसल पकने पर सुरक्षित कटाई', en: 'Harvest at physiological maturity' },
                    storageMethods: { hi: 'सुखाकर साफ सूखे स्थान में भंडारण', en: 'Dry thoroughly and store cleanly' },
                    advantagesAndLimitations: { hi: 'स्थानीय बाजार व पानी उपलब्धता के अनुसार चयन करें।', en: 'Select according to local water and market access.' },
                    faqs: [{ question: { hi: 'किस्म कैसे चुनें?', en: 'How to choose variety?' }, answer: { hi: 'अपने जिले के KVK से पुष्टि करें।', en: 'Confirm with your district KVK.' } }],
                  });
                  await updateSection('crops', [created, ...state.crops]);
                  const catMap: Record<SeedCategoryId, 'cereals' | 'pulses' | 'oilseeds' | 'vegetables'> = {
                    cereal: 'cereals',
                    pulses: 'pulses',
                    oilseeds: 'oilseeds',
                    vegetables: 'vegetables',
                  };
                  const seedEntry = {
                    ...seedEntryFromCropGuide(
                      created,
                      catMap[newCropForm.category],
                      'traditional',
                      { hi: 'क्षेत्र एवं प्रबंधन अनुसार', en: 'Varies by region and management' },
                      { hi: 'अनुशंसित कतार दूरी', en: 'Recommended row spacing' },
                      { hi: 'अनुशंसित पौध दूरी', en: 'Recommended plant spacing' }
                    ),
                    image: '/images/real/hero-farm.jpg',
                    galleryImages: ['/images/real/hero-farm.jpg'],
                  };
                  await updateSection('customSeeds', [seedEntry, ...state.customSeeds]);
                  setNewCropForm({ ...newCropForm, nameHi: '', nameEn: '', scientificName: '', varietyName: '', taglineHi: '', taglineEn: '' });
                  notify(t('admin.savedToast'));
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#237A43] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>{t('common.save')}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {state.crops.map((c) => (
                <div key={c.id} className="flex items-center justify-between rounded-2xl border border-[#DCEAD9] bg-white p-4">
                  <div>
                    <div className="text-sm font-bold text-[#17251B]">{pick(c.name)}</div>
                    <div className="text-[11px] text-[#68766B]">{c.popularVarieties.map((v) => v.name).join(', ')}</div>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await updateSection('crops', state.crops.filter((x) => x.id !== c.id));
                      notify(t('admin.deletedToast'));
                    }}
                    className="text-red-600 hover:bg-red-50 p-1.5 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FERTILIZERS */}
        {tab === 'fertilizers' && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-[#17251B]">
                {t('common.add')} — {t('admin.tabs.fertilizers')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input placeholder="Name (हिन्दी)" value={newFert.nameHi} onChange={(e) => setNewFert({ ...newFert, nameHi: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Name (English)" value={newFert.nameEn} onChange={(e) => setNewFert({ ...newFert, nameEn: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Composition (हिन्दी)" value={newFert.compHi} onChange={(e) => setNewFert({ ...newFert, compHi: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Composition (English)" value={newFert.compEn} onChange={(e) => setNewFert({ ...newFert, compEn: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Description (हिन्दी)" value={newFert.whatHi} onChange={(e) => setNewFert({ ...newFert, whatHi: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Description (English)" value={newFert.whatEn} onChange={(e) => setNewFert({ ...newFert, whatEn: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!newFert.nameEn && !newFert.nameHi) return;
                  const item: FertilizerItem = {
                    id: `fert-${Date.now()}`,
                    slug: (newFert.nameEn || newFert.nameHi).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                    name: { hi: newFert.nameHi || newFert.nameEn, en: newFert.nameEn || newFert.nameHi },
                    type: newFert.type,
                    whatItIs: { hi: newFert.whatHi || 'पोषक उर्वरक', en: newFert.whatEn || 'Crop nutrient' },
                    nutrientComposition: { hi: newFert.compHi || 'मानक ग्रेड', en: newFert.compEn || 'Standard grade' },
                    benefits: { hi: ['संतुलित पोषण'], en: ['Balanced crop nutrition'] },
                    suitableCrops: { hi: newFert.cropsHi || 'सभी मुख्य फसलें', en: newFert.cropsEn || 'Major crops' },
                    applicationTiming: { hi: 'मृदा परीक्षण अनुसार', en: 'Per soil test timing' },
                    applicationMethod: { hi: 'अनुशंसित विधि से', en: 'Recommended placement' },
                    deficiencySymptoms: { hi: 'पत्तियों का रंग बदलना', en: 'Chlorosis or stunted vigor' },
                    overuseRisks: { hi: 'अनावश्यक अधिक उपयोग से बचें', en: 'Avoid over-application' },
                    safetyPrecautions: { hi: 'सूखे स्थान पर रखें', en: 'Store dry and sealed' },
                  };
                  await updateSection('fertilizers', [item, ...state.fertilizers]);
                  setNewFert({ ...newFert, nameHi: '', nameEn: '', compHi: '', compEn: '', whatHi: '', whatEn: '' });
                  notify(t('admin.savedToast'));
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#237A43] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>{t('common.save')}</span>
              </button>
            </div>
            <div className="space-y-2">
              {state.fertilizers.map((f) => (
                <div key={f.id} className="flex items-center justify-between rounded-2xl border border-[#DCEAD9] bg-white p-4">
                  <span className="text-sm font-bold text-[#17251B]">{pick(f.name)}</span>
                  <button
                    type="button"
                    onClick={async () => {
                      await updateSection('fertilizers', state.fertilizers.filter((x) => x.id !== f.id));
                      notify(t('admin.deletedToast'));
                    }}
                    className="text-red-600 p-1.5 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MEDICINES */}
        {tab === 'medicines' && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-[#17251B]">
                {t('common.add')} — {t('admin.tabs.medicines')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input placeholder="Product Name (हिन्दी)" value={newMed.nameHi} onChange={(e) => setNewMed({ ...newMed, nameHi: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Product Name (English)" value={newMed.nameEn} onChange={(e) => setNewMed({ ...newMed, nameEn: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Active Ingredient (हिन्दी)" value={newMed.activeHi} onChange={(e) => setNewMed({ ...newMed, activeHi: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Active Ingredient (English)" value={newMed.activeEn} onChange={(e) => setNewMed({ ...newMed, activeEn: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Target Pest/Disease (हिन्दी)" value={newMed.targetHi} onChange={(e) => setNewMed({ ...newMed, targetHi: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Target Pest/Disease (English)" value={newMed.targetEn} onChange={(e) => setNewMed({ ...newMed, targetEn: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!newMed.nameEn && !newMed.nameHi) return;
                  const item: MedicineItem = {
                    id: `med-${Date.now()}`,
                    slug: (newMed.nameEn || newMed.nameHi).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                    name: { hi: newMed.nameHi || newMed.nameEn, en: newMed.nameEn || newMed.nameHi },
                    activeIngredient: { hi: newMed.activeHi || 'पंजीकृत तत्व', en: newMed.activeEn || 'Registered active ingredient' },
                    category: newMed.category,
                    targetPestOrDisease: { hi: newMed.targetHi || 'लेबल अनुमोदित कीट/रोग', en: newMed.targetEn || 'Label-approved target' },
                    suitableCrops: { hi: newMed.cropsHi || 'लेबल अनुसार फसलें', en: newMed.cropsEn || 'Crops listed on official label' },
                    applicationMethod: { hi: 'पंजीकृत लेबल निर्देशानुसार', en: 'Per registered product leaflet' },
                    labelApprovedDosage: { hi: 'केवल वर्तमान स्वीकृत उत्पाद लेबल एवं KVK सलाह अनुसार मात्रा प्रयोग करें।', en: 'Strictly follow the current approved manufacturer label and local KVK advice.' },
                    waitingPeriodPHI: { hi: 'उत्पाद लेबल पर अंकित PHI अवधि का पालन करें।', en: 'Observe PHI printed on the official label.' },
                    safetyInstructions: { hi: 'सुरक्षा उपकरण पहनें।', en: 'Wear full PPE during mixing and spraying.' },
                    environmentalPrecautions: { hi: 'मधुमक्खी व जल स्रोतों से बचाव करें।', en: 'Protect pollinators and water bodies.' },
                    resistanceManagement: { hi: 'समूह बदल-बदलकर उपयोग करें।', en: 'Rotate IRAC/FRAC modes of action.' },
                  };
                  await updateSection('medicines', [item, ...state.medicines]);
                  setNewMed({ ...newMed, nameHi: '', nameEn: '', activeHi: '', activeEn: '', targetHi: '', targetEn: '' });
                  notify(t('admin.savedToast'));
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#237A43] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>{t('common.save')}</span>
              </button>
            </div>

            {/* 10-Section Agro Catalogue Add / Custom List */}
            <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 space-y-4">
              <h3 className="font-display text-base font-bold text-[#17251B] flex items-center gap-2">
                <FlaskConical className="h-4 w-4 text-[#237A43]" />
                <span>
                  {t('common.add')} — {t('agriCatalogue.allSectionsTitle')} ({AGRI_PRODUCTS_CATALOGUE.length} + {state.customAgriProducts?.length || 0})
                </span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <select
                  value={newAgriProd.section}
                  onChange={(e) => setNewAgriProd({ ...newAgriProd, section: e.target.value as AgriSectionId })}
                  className="rounded-xl border border-[#DCEAD9] px-3 py-2.5 sm:col-span-2"
                >
                  {AGRI_SECTIONS_META.map((sec) => (
                    <option key={sec.id} value={sec.id}>
                      {pick(sec.name)}
                    </option>
                  ))}
                </select>
                <input placeholder="Name (हिन्दी)" value={newAgriProd.nameHi} onChange={(e) => setNewAgriProd({ ...newAgriProd, nameHi: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Name (English)" value={newAgriProd.nameEn} onChange={(e) => setNewAgriProd({ ...newAgriProd, nameEn: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Active Ingredient (हिन्दी)" value={newAgriProd.activeHi} onChange={(e) => setNewAgriProd({ ...newAgriProd, activeHi: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Active Ingredient (English)" value={newAgriProd.activeEn} onChange={(e) => setNewAgriProd({ ...newAgriProd, activeEn: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Suitable Crops (हिन्दी)" value={newAgriProd.cropsHi} onChange={(e) => setNewAgriProd({ ...newAgriProd, cropsHi: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Suitable Crops (English)" value={newAgriProd.cropsEn} onChange={(e) => setNewAgriProd({ ...newAgriProd, cropsEn: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Label-Approved Dosage (हिन्दी)" value={newAgriProd.dosageHi} onChange={(e) => setNewAgriProd({ ...newAgriProd, dosageHi: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Label-Approved Dosage (English)" value={newAgriProd.dosageEn} onChange={(e) => setNewAgriProd({ ...newAgriProd, dosageEn: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!newAgriProd.nameEn && !newAgriProd.nameHi) return;
                  const slug = `${newAgriProd.section}-${(newAgriProd.nameEn || newAgriProd.nameHi).toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
                  const secMeta = AGRI_SECTIONS_META.find((s) => s.id === newAgriProd.section) || AGRI_SECTIONS_META[0];
                  const built = buildAgriProduct({
                    slug,
                    section: newAgriProd.section,
                    subType: 'admin-custom',
                    subTypeHi: 'कस्टम उत्पाद',
                    subTypeEn: 'Store Custom Product',
                    nameHi: newAgriProd.nameHi || newAgriProd.nameEn,
                    nameEn: newAgriProd.nameEn || newAgriProd.nameHi,
                    activeHi: newAgriProd.activeHi || 'पैक लेबल अनुसार घटक',
                    activeEn: newAgriProd.activeEn || 'Per printed label composition',
                    shortHi: newAgriProd.purposeHi || 'दुकान द्वारा जोड़ा गया अनुमोदित कृषि उत्पाद।',
                    shortEn: newAgriProd.purposeEn || 'Store-added verified agricultural input product.',
                    purposeHi: newAgriProd.purposeHi || 'फसल पोषण व सुरक्षा सहायता',
                    purposeEn: newAgriProd.purposeEn || 'crop nutrition and protection support',
                    cropsHi: newAgriProd.cropsHi || 'लेबल अनुमोदित फसलें',
                    cropsEn: newAgriProd.cropsEn || 'Label-approved crops',
                    cropTags: ['Wheat', 'Paddy', 'Vegetables'],
                    targetsHi: 'लेबल अनुसार लक्षित उपयोग',
                    targetsEn: 'Target as per official product label',
                    benefitsHi: ['आधिकारिक लेबल आधारित गुणवत्ता', 'हिन्दुस्तान बीज भंडार सहायता'],
                    benefitsEn: ['Official label-aligned quality', 'Store guidance available'],
                    methodHi: 'आधिकारिक उत्पाद लेबल निर्देशानुसार प्रयोग करें।',
                    methodEn: 'Apply per official printed label directions.',
                    dosageHi: newAgriProd.dosageHi || 'आधिकारिक पैक लेबल व KVK निर्देशों के अनुसार उपयोग करें।',
                    dosageEn: newAgriProd.dosageEn || 'Strictly follow printed official pack label dosage.',
                  });
                  built.image = secMeta.bannerImage;
                  built.galleryImages = [secMeta.bannerImage];
                  await updateSection('customAgriProducts', [built, ...(state.customAgriProducts || [])]);
                  setNewAgriProd({ ...newAgriProd, nameHi: '', nameEn: '', activeHi: '', activeEn: '', cropsHi: '', cropsEn: '', dosageHi: '', dosageEn: '' });
                  notify(t('admin.savedToast'));
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#237A43] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>{t('common.save')}</span>
              </button>

              {(state.customAgriProducts || []).length > 0 && (
                <div className="pt-3 border-t border-[#EDF4EC] space-y-2">
                  {(state.customAgriProducts || []).map((cp) => (
                    <div key={cp.id} className="flex items-center justify-between rounded-xl border border-[#DCEAD9] p-3 text-xs">
                      <div>
                        <span className="font-bold text-[#17251B]">{pick(cp.name)}</span>
                        <span className="ml-2 text-[#68766B]">({cp.section})</span>
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          await updateSection(
                            'customAgriProducts',
                            (state.customAgriProducts || []).filter((x) => x.id !== cp.id)
                          );
                          notify(t('admin.deletedToast'));
                        }}
                        className="text-red-600 p-1 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="space-y-2">
              {state.medicines.map((m) => (
                <div key={m.id} className="flex items-center justify-between rounded-2xl border border-[#DCEAD9] bg-white p-4">
                  <span className="text-sm font-bold text-[#17251B]">{pick(m.name)}</span>
                  <button
                    type="button"
                    onClick={async () => {
                      await updateSection('medicines', state.medicines.filter((x) => x.id !== m.id));
                      notify(t('admin.deletedToast'));
                    }}
                    className="text-red-600 p-1.5 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DISEASES */}
        {tab === 'diseases' && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-[#17251B]">
                {t('common.add')} — {t('admin.tabs.diseases')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input placeholder="Disease Name (हिन्दी)" value={newDisease.nameHi} onChange={(e) => setNewDisease({ ...newDisease, nameHi: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Disease Name (English)" value={newDisease.nameEn} onChange={(e) => setNewDisease({ ...newDisease, nameEn: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Symptoms (हिन्दी)" value={newDisease.symptomsHi} onChange={(e) => setNewDisease({ ...newDisease, symptomsHi: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Symptoms (English)" value={newDisease.symptomsEn} onChange={(e) => setNewDisease({ ...newDisease, symptomsEn: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!newDisease.nameEn && !newDisease.nameHi) return;
                  const item: DiseaseItem = {
                    id: `dis-${Date.now()}`,
                    slug: (newDisease.nameEn || newDisease.nameHi).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                    name: { hi: newDisease.nameHi || newDisease.nameEn, en: newDisease.nameEn || newDisease.nameHi },
                    affectedCrop: { hi: newDisease.cropHi, en: newDisease.cropEn },
                    cropSlug: newDisease.cropSlug,
                    type: newDisease.type,
                    visualPattern: 'spot',
                    symptoms: { hi: newDisease.symptomsHi || 'लक्षण विवरण', en: newDisease.symptomsEn || 'Symptom description' },
                    possibleCauses: { hi: newDisease.causesHi || 'वातावरणीय व रोगजनक कारक', en: newDisease.causesEn || 'Pathogen and weather factors' },
                    preventionMethods: { hi: ['प्रतिरोधी किस्में व स्वच्छ बीज'], en: ['Resistant varieties & clean seed'] },
                    integratedManagement: { hi: 'फसल चक्र एवं खेत स्वच्छता', en: 'Crop rotation & field sanitation' },
                    verifiedTreatmentOptions: { hi: 'KVK पुष्टि के उपरांत लेबल-अनुमोदित उपचार अपनाएँ।', en: 'Apply KVK-confirmed label treatments.' },
                  };
                  await updateSection('diseases', [item, ...state.diseases]);
                  setNewDisease({ ...newDisease, nameHi: '', nameEn: '', symptomsHi: '', symptomsEn: '' });
                  notify(t('admin.savedToast'));
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#237A43] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>{t('common.save')}</span>
              </button>
            </div>
            <div className="space-y-2">
              {state.diseases.map((d) => (
                <div key={d.id} className="flex items-center justify-between rounded-2xl border border-[#DCEAD9] bg-white p-4">
                  <span className="text-sm font-bold text-[#17251B]">{pick(d.name)}</span>
                  <button
                    type="button"
                    onClick={async () => {
                      await updateSection('diseases', state.diseases.filter((x) => x.id !== d.id));
                      notify(t('admin.deletedToast'));
                    }}
                    className="text-red-600 p-1.5 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ARTICLES */}
        {tab === 'articles' && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-[#17251B]">
                {t('common.add')} — {t('admin.tabs.articles')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input placeholder="Title (हिन्दी)" value={newArticle.titleHi} onChange={(e) => setNewArticle({ ...newArticle, titleHi: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Title (English)" value={newArticle.titleEn} onChange={(e) => setNewArticle({ ...newArticle, titleEn: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Excerpt (हिन्दी)" value={newArticle.excerptHi} onChange={(e) => setNewArticle({ ...newArticle, excerptHi: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Excerpt (English)" value={newArticle.excerptEn} onChange={(e) => setNewArticle({ ...newArticle, excerptEn: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <textarea placeholder="Key point (हिन्दी)" value={newArticle.bodyHi} onChange={(e) => setNewArticle({ ...newArticle, bodyHi: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <textarea placeholder="Key point (English)" value={newArticle.bodyEn} onChange={(e) => setNewArticle({ ...newArticle, bodyEn: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!newArticle.titleEn && !newArticle.titleHi) return;
                  const item: FarmingArticle = {
                    id: `art-${Date.now()}`,
                    slug: (newArticle.titleEn || newArticle.titleHi).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                    category: newArticle.category,
                    title: { hi: newArticle.titleHi || newArticle.titleEn, en: newArticle.titleEn || newArticle.titleHi },
                    excerpt: { hi: newArticle.excerptHi || newArticle.titleHi, en: newArticle.excerptEn || newArticle.titleEn },
                    content: { hi: [newArticle.bodyHi || newArticle.excerptHi], en: [newArticle.bodyEn || newArticle.excerptEn] },
                    image: newArticle.image,
                    readTimeMinutes: 3,
                    publishedAt: new Date().toISOString().slice(0, 10),
                  };
                  await updateSection('articles', [item, ...state.articles]);
                  setNewArticle({ ...newArticle, titleHi: '', titleEn: '', excerptHi: '', excerptEn: '', bodyHi: '', bodyEn: '' });
                  notify(t('admin.savedToast'));
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#237A43] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>{t('common.save')}</span>
              </button>
            </div>
            <div className="space-y-2">
              {state.articles.map((a) => (
                <div key={a.id} className="flex items-center justify-between rounded-2xl border border-[#DCEAD9] bg-white p-4">
                  <span className="text-sm font-bold text-[#17251B]">{pick(a.title)}</span>
                  <button
                    type="button"
                    onClick={async () => {
                      await updateSection('articles', state.articles.filter((x) => x.id !== a.id));
                      notify(t('admin.deletedToast'));
                    }}
                    className="text-red-600 p-1.5 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FAQs */}
        {tab === 'faqs' && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-[#17251B]">
                {t('common.add')} — {t('admin.tabs.faqs')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input placeholder="Question (हिन्दी)" value={newFaq.qHi} onChange={(e) => setNewFaq({ ...newFaq, qHi: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <input placeholder="Question (English)" value={newFaq.qEn} onChange={(e) => setNewFaq({ ...newFaq, qEn: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <textarea placeholder="Answer (हिन्दी)" value={newFaq.aHi} onChange={(e) => setNewFaq({ ...newFaq, aHi: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
                <textarea placeholder="Answer (English)" value={newFaq.aEn} onChange={(e) => setNewFaq({ ...newFaq, aEn: e.target.value })} className="rounded-xl border border-[#DCEAD9] px-3 py-2.5" />
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!newFaq.qEn && !newFaq.qHi) return;
                  const item: FAQItem = {
                    id: `faq-${Date.now()}`,
                    category: 'general',
                    question: { hi: newFaq.qHi || newFaq.qEn, en: newFaq.qEn || newFaq.qHi },
                    answer: { hi: newFaq.aHi || newFaq.aEn, en: newFaq.aEn || newFaq.aHi },
                  };
                  await updateSection('faqs', [...state.faqs, item]);
                  setNewFaq({ qHi: '', qEn: '', aHi: '', aEn: '' });
                  notify(t('admin.savedToast'));
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#237A43] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>{t('common.save')}</span>
              </button>
            </div>
            <div className="space-y-2">
              {state.faqs.map((f) => (
                <div key={f.id} className="flex items-center justify-between rounded-2xl border border-[#DCEAD9] bg-white p-4">
                  <span className="text-sm font-bold text-[#17251B]">{pick(f.question)}</span>
                  <button
                    type="button"
                    onClick={async () => {
                      await updateSection('faqs', state.faqs.filter((x) => x.id !== f.id));
                      notify(t('admin.deletedToast'));
                    }}
                    className="text-red-600 p-1.5 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS & WHATSAPP & SEO */}
        {tab === 'settings' && (
          <div className="rounded-3xl border border-[#DCEAD9] bg-white p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-xl font-bold text-[#17251B]">
              {t('admin.tabs.settings')}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-[#17251B] mb-1">
                  WhatsApp Number (Country code + digits, e.g., 9198XXXXXXXX)
                </label>
                <input
                  value={settingsDraft.whatsappNumber}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })}
                  placeholder="91XXXXXXXXXX"
                  className="w-full rounded-xl border border-[#DCEAD9] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#17251B] mb-1">Email</label>
                <input
                  value={settingsDraft.email}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, email: e.target.value })}
                  className="w-full rounded-xl border border-[#DCEAD9] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#17251B] mb-1">Address (हिन्दी)</label>
                <input
                  value={settingsDraft.address.hi}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      address: { ...settingsDraft.address, hi: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-[#DCEAD9] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#17251B] mb-1">Address (English)</label>
                <input
                  value={settingsDraft.address.en}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      address: { ...settingsDraft.address, en: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-[#DCEAD9] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#17251B] mb-1">SEO Title (हिन्दी)</label>
                <input
                  value={settingsDraft.seo.homeTitle.hi}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      seo: {
                        ...settingsDraft.seo,
                        homeTitle: { ...settingsDraft.seo.homeTitle, hi: e.target.value },
                      },
                    })
                  }
                  className="w-full rounded-xl border border-[#DCEAD9] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#17251B] mb-1">SEO Title (English)</label>
                <input
                  value={settingsDraft.seo.homeTitle.en}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      seo: {
                        ...settingsDraft.seo,
                        homeTitle: { ...settingsDraft.seo.homeTitle, en: e.target.value },
                      },
                    })
                  }
                  className="w-full rounded-xl border border-[#DCEAD9] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#17251B] mb-1">SEO Meta Description (हिन्दी)</label>
                <textarea
                  rows={2}
                  value={settingsDraft.seo.homeDescription.hi}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      seo: {
                        ...settingsDraft.seo,
                        homeDescription: { ...settingsDraft.seo.homeDescription, hi: e.target.value },
                      },
                    })
                  }
                  className="w-full rounded-xl border border-[#DCEAD9] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#17251B] mb-1">SEO Meta Description (English)</label>
                <textarea
                  rows={2}
                  value={settingsDraft.seo.homeDescription.en}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      seo: {
                        ...settingsDraft.seo,
                        homeDescription: { ...settingsDraft.seo.homeDescription, en: e.target.value },
                      },
                    })
                  }
                  className="w-full rounded-xl border border-[#DCEAD9] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={async () => {
                await updateSection('settings', settingsDraft);
                notify(t('admin.savedToast'));
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#237A43] px-6 py-3 text-sm font-semibold text-white hover:bg-[#164B30] cursor-pointer"
            >
              <Save className="h-4 w-4" />
              <span>{t('common.save')}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
