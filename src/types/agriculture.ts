export type Lang = 'hi' | 'en';

export interface BilingualText {
  hi: string;
  en: string;
}

export interface BilingualList {
  hi: string[];
  en: string[];
}

export type SeedCategoryId = 'cereal' | 'pulses' | 'oilseeds' | 'vegetables';

export type CatalogueCategoryId =
  | 'cereals'
  | 'pulses'
  | 'oilseeds'
  | 'vegetables'
  | 'fruits'
  | 'spices'
  | 'flowers'
  | 'fodder'
  | 'fibre'
  | 'commercial'
  | 'medicinal'
  | 'hybrid'
  | 'organic';

export type SeedVarietyType = 'traditional' | 'hybrid' | 'organic';

export interface SeedCatalogueCategory {
  id: CatalogueCategoryId;
  slug: string;
  name: BilingualText;
  description: BilingualText;
  bannerImage: string;
}

export interface SeedCatalogueEntry {
  id: string;
  slug: string;
  name: BilingualText;
  scientificName: string;
  category: CatalogueCategoryId;
  varietyType: SeedVarietyType;
  season: 'kharif' | 'rabi' | 'zaid' | 'perennial';
  image: string;
  galleryImages: string[];
  altText: BilingualText;
  shortSummary: BilingualText;
  popularVarieties: string[];
  // All 24 requested detail sections:
  suitableClimate: BilingualText;
  suitableSoil: BilingualText;
  bestSowingSeason: BilingualText;
  sowingTime: BilingualText;
  landPreparation: BilingualText;
  seedRatePerAcre: BilingualText;
  seedTreatment: BilingualText;
  sowingMethod: BilingualText;
  rowSpacing: BilingualText;
  plantSpacing: BilingualText;
  irrigationSchedule: BilingualText;
  fertilizerRequirements: BilingualText;
  weedManagement: BilingualText;
  commonDiseases: BilingualText;
  commonPests: BilingualText;
  diseasePrevention: BilingualText;
  recommendedCropProtection: BilingualText;
  harvestingTime: BilingualText;
  expectedYield: BilingualText;
  benefitsAndDisadvantages: BilingualText;
  faqs: CropGuideFAQ[];
  regionalNote: BilingualText;
  packSizes?: string[];
}

export interface SeedCategory {
  id: SeedCategoryId;
  slug: string;
  name: BilingualText;
  description: BilingualText;
  icon: string;
}

export interface CropGuideFAQ {
  question: BilingualText;
  answer: BilingualText;
}

export interface CropVarietyItem {
  name: string;
  regionNote: BilingualText;
  traits: BilingualText;
}

export interface CropGuide {
  id: string;
  slug: string;
  category: SeedCategoryId;
  season: 'kharif' | 'rabi' | 'zaid' | 'all';
  isPopularHome?: boolean;
  name: BilingualText;
  scientificName: string;
  image: string;
  accentColor: string;
  shortTagline: BilingualText;
  // 21 required A-to-Z sections:
  introduction: BilingualText;
  popularVarieties: CropVarietyItem[];
  suitableClimate: BilingualText;
  bestSowingSeason: BilingualText;
  soilRequirements: BilingualText;
  fieldPreparation: BilingualText;
  seedQuantity: BilingualText;
  seedTreatment: BilingualText;
  sowingMethods: BilingualText;
  plantSpacing: BilingualText;
  irrigationSchedule: BilingualText;
  fertilizerRequirements: BilingualText;
  weedManagement: BilingualText;
  pestIdentification: BilingualText;
  diseaseIdentification: BilingualText;
  cropProtection: BilingualText;
  growthStages: BilingualList;
  harvestingTime: BilingualText;
  storageMethods: BilingualText;
  advantagesAndLimitations: BilingualText;
  faqs: CropGuideFAQ[];
  regionalDisclaimer: BilingualText;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: BilingualText;
  brand: BilingualText;
  cropCategory: SeedCategoryId | 'fertilizer' | 'medicine' | 'organic';
  cropSlug?: string;
  variety: BilingualText;
  description: BilingualText;
  packSizes: string[];
  image: string;
  featured?: boolean;
  isSampleDemo: boolean;
  season?: 'kharif' | 'rabi' | 'zaid' | 'all';
}

export interface FertilizerItem {
  id: string;
  slug: string;
  name: BilingualText;
  type: 'chemical' | 'micronutrient' | 'organic' | 'biofertilizer';
  whatItIs: BilingualText;
  nutrientComposition: BilingualText;
  benefits: BilingualList;
  suitableCrops: BilingualText;
  applicationTiming: BilingualText;
  applicationMethod: BilingualText;
  deficiencySymptoms: BilingualText;
  overuseRisks: BilingualText;
  safetyPrecautions: BilingualText;
}

export type MedicineCategoryId =
  | 'insecticides'
  | 'fungicides'
  | 'herbicides'
  | 'seed-treatment'
  | 'bio-control'
  | 'pgr';

export interface MedicineItem {
  id: string;
  slug: string;
  name: BilingualText;
  activeIngredient: BilingualText;
  category: MedicineCategoryId;
  targetPestOrDisease: BilingualText;
  suitableCrops: BilingualText;
  applicationMethod: BilingualText;
  labelApprovedDosage: BilingualText;
  waitingPeriodPHI: BilingualText;
  safetyInstructions: BilingualText;
  environmentalPrecautions: BilingualText;
  resistanceManagement: BilingualText;
}

export interface DiseaseItem {
  id: string;
  slug: string;
  name: BilingualText;
  affectedCrop: BilingualText;
  cropSlug: string;
  type: 'fungal' | 'bacterial' | 'viral' | 'pest';
  symptoms: BilingualText;
  visualPattern: 'rust' | 'mildew' | 'smut' | 'bunt' | 'blast' | 'blight' | 'spot' | 'curl' | 'rot' | 'armyworm' | 'anthracnose' | 'damping';
  possibleCauses: BilingualText;
  preventionMethods: BilingualList;
  integratedManagement: BilingualText;
  verifiedTreatmentOptions: BilingualText;
}

export interface OrganicTopic {
  id: string;
  slug: string;
  title: BilingualText;
  summary: BilingualText;
  preparationMethod: BilingualList;
  appropriateUses: BilingualText;
  limitations: BilingualText;
}

export interface FarmingArticle {
  id: string;
  slug: string;
  category: 'kharif' | 'rabi' | 'zaid' | 'vegetables' | 'organic' | 'knowledge';
  title: BilingualText;
  excerpt: BilingualText;
  content: BilingualList;
  image: string;
  readTimeMinutes: number;
  publishedAt: string;
}

export interface FAQItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
  category: 'general' | 'seeds' | 'crops' | 'safety' | 'ordering';
}

export interface CalendarEntry {
  id: string;
  season: 'kharif' | 'rabi' | 'zaid';
  cropName: BilingualText;
  cropSlug: string;
  sowingWindow: Record<'north' | 'central' | 'west' | 'east' | 'south', BilingualText>;
  nurseryOrTransplant: BilingualText;
  irrigationMilestones: BilingualText;
  harvestWindow: BilingualText;
  regionalNote: BilingualText;
}

export interface SiteSettings {
  brandName: BilingualText;
  tagline: BilingualText;
  whatsappNumber: string; // Empty string if not yet configured by shop admin
  phoneDisplay: string;
  email: string;
  address: BilingualText;
  openingHours: BilingualText;
  socialLinks: {
    facebook: string;
    youtube: string;
    instagram: string;
  };
  seo: {
    homeTitle: BilingualText;
    homeDescription: BilingualText;
  };
}

export type AgriSectionId =
  | 'fertilizers'
  | 'insecticides'
  | 'fungicides'
  | 'herbicides'
  | 'pgr'
  | 'micronutrients'
  | 'biopesticides'
  | 'soil-conditioners'
  | 'seed-treatment'
  | 'spray-adjuvants';

export interface AgriSectionMeta {
  id: AgriSectionId;
  route: string;
  name: BilingualText;
  shortName: BilingualText;
  description: BilingualText;
  bannerImage: string;
  safetyNote: BilingualText;
}

export interface AgriCatalogueProduct {
  id: string;
  slug: string;
  section: AgriSectionId;
  subType: string; // e.g., 'chemical' | 'organic' | 'biofertilizer' | 'neonicotinoid' | 'triazole' | 'selective' | 'bio' etc.
  subTypeLabel: BilingualText;
  name: BilingualText;
  activeIngredient: BilingualText;
  image: string;
  galleryImages: string[];
  altText: BilingualText;
  isGenericImage: boolean;
  shortDescription: BilingualText;
  detailedDescription: BilingualText;
  purpose: BilingualText;
  suitableCrops: BilingualText;
  cropTags: string[]; // standardized crop keywords for filtering e.g. ['wheat','rice','tomato']
  targetPestsOrDiseases: BilingualText;
  benefits: BilingualList;
  limitationsAndPrecautions: BilingualText;
  applicationMethod: BilingualText;
  labelApprovedDosage: BilingualText;
  safetyInstructions: BilingualText;
  waitingPeriod: BilingualText;
  storageInstructions: BilingualText;
  registrationStatusNote?: BilingualText;
  faqs: CropGuideFAQ[];
}

export interface AppDatabaseState {
  categories: SeedCategory[];
  crops: CropGuide[];
  customSeeds: SeedCatalogueEntry[];
  customAgriProducts: AgriCatalogueProduct[];
  products: ProductItem[];
  fertilizers: FertilizerItem[];
  medicines: MedicineItem[];
  diseases: DiseaseItem[];
  organicTopics: OrganicTopic[];
  articles: FarmingArticle[];
  faqs: FAQItem[];
  settings: SiteSettings;
}
