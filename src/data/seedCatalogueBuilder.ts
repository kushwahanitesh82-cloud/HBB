import type {
  BilingualText,
  CatalogueCategoryId,
  CropGuide,
  CropGuideFAQ,
  SeedCatalogueEntry,
  SeedVarietyType,
} from '../types/agriculture';

export interface SeedSpecInput {
  slug: string;
  name: BilingualText;
  scientificName: string;
  category: CatalogueCategoryId;
  varietyType: SeedVarietyType;
  season: 'kharif' | 'rabi' | 'zaid' | 'perennial';
  popularVarieties: string[];
  shortSummary: BilingualText;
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
  regionalNote?: BilingualText;
  packSizes?: string[];
}

export function buildSeedEntry(spec: SeedSpecInput): SeedCatalogueEntry {
  const webp = `/images/seeds/${spec.slug}.webp`;
  return {
    id: `seed-${spec.slug}`,
    ...spec,
    image: webp,
    galleryImages: [webp],
    altText: {
      hi: `${spec.name.hi} — वास्तविक कृषि फसल व बीज चित्र`,
      en: `${spec.name.en} — real agricultural crop and seed photograph`,
    },
    regionalNote: spec.regionalNote || {
      hi: 'क्षेत्रीय परामर्श: किस्म, बुवाई समय, बीज दर और पोषण आवश्यकताएँ राज्य, मिट्टी के प्रकार और सिंचाई सुविधा के अनुसार बदलती हैं। अपने जिले के KVK से पुष्टि अवश्य करें।',
      en: 'Regional Advisory: Varieties, sowing windows, seed rates, and nutrition vary by state, soil test, and irrigation availability. Verify local guidance with your district KVK.',
    },
  };
}

export function seedEntryFromCropGuide(
  crop: CropGuide,
  targetCategory: CatalogueCategoryId,
  varietyType: SeedVarietyType = 'traditional',
  expectedYield: BilingualText,
  rowSpacing: BilingualText,
  plantSpacing: BilingualText
): SeedCatalogueEntry {
  const webp = `/images/seeds/${crop.slug}.webp`;
  const seasonVal = crop.season === 'all' ? 'kharif' : crop.season;
  return {
    id: `seed-${crop.slug}`,
    slug: crop.slug,
    name: crop.name,
    scientificName: crop.scientificName,
    category: targetCategory,
    varietyType,
    season: seasonVal,
    image: webp,
    galleryImages: [webp],
    altText: {
      hi: `${crop.name.hi} — वास्तविक फसल व बीज चित्र`,
      en: `${crop.name.en} — real agricultural crop photograph`,
    },
    shortSummary: crop.shortTagline,
    popularVarieties: crop.popularVarieties.map((v) => v.name),
    suitableClimate: crop.suitableClimate,
    suitableSoil: crop.soilRequirements,
    bestSowingSeason: crop.season === 'all'
      ? { hi: 'खरीफ, रबी एवं जायद (क्षेत्रानुसार बहु-मौसमी)', en: 'Multi-season (Kharif, Rabi & Zaid depending on region)' }
      : { hi: crop.season === 'kharif' ? 'खरीफ (मानसून)' : crop.season === 'rabi' ? 'रबी (शीत ऋतु)' : 'जायद (ग्रीष्म ऋतु)', en: crop.season.toUpperCase() },
    sowingTime: crop.bestSowingSeason,
    landPreparation: crop.fieldPreparation,
    seedRatePerAcre: crop.seedQuantity,
    seedTreatment: crop.seedTreatment,
    sowingMethod: crop.sowingMethods,
    rowSpacing,
    plantSpacing,
    irrigationSchedule: crop.irrigationSchedule,
    fertilizerRequirements: crop.fertilizerRequirements,
    weedManagement: crop.weedManagement,
    commonDiseases: crop.diseaseIdentification,
    commonPests: crop.pestIdentification,
    diseasePrevention: crop.cropProtection,
    recommendedCropProtection: {
      hi: 'एकीकृत कीट एवं रोग प्रबंधन (IPM/IDM) अपनाएँ। किसी भी रासायनिक या जैविक उत्पाद का उपयोग केवल वर्तमान CIB&RC स्वीकृत उत्पाद लेबल और स्थानीय KVK सलाह के अनुसार करें।',
      en: 'Prioritize IPM/IDM practices. Use any crop protection product strictly per current CIB&RC approved manufacturer labels and district KVK guidance—never use guessed dosages.',
    },
    harvestingTime: crop.harvestingTime,
    expectedYield,
    benefitsAndDisadvantages: crop.advantagesAndLimitations,
    faqs: crop.faqs,
    regionalNote: crop.regionalDisclaimer,
  };
}
