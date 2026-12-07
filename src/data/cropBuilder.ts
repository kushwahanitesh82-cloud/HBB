import type { BilingualList, BilingualText, CropGuide, CropGuideFAQ, CropVarietyItem, SeedCategoryId } from '../types/agriculture';

export interface CropInputSpec {
  slug: string;
  category: SeedCategoryId;
  season: 'kharif' | 'rabi' | 'zaid' | 'all';
  isPopularHome?: boolean;
  name: BilingualText;
  scientificName: string;
  image: string;
  accentColor: string;
  shortTagline: BilingualText;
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
  regionalDisclaimer?: BilingualText;
}

export function buildCropGuide(spec: CropInputSpec): CropGuide {
  return {
    id: `crop-${spec.slug}`,
    ...spec,
    regionalDisclaimer: spec.regionalDisclaimer || {
      hi: 'क्षेत्रीय परामर्श: किस्म, बीज दर, बुवाई तिथि और उर्वरक की मात्रा राज्य, मिट्टी के प्रकार, सिंचाई सुविधा तथा मौसम के अनुसार बदलती है। अंतिम निर्णय के लिए अपने नजदीकी कृषि विज्ञान केंद्र (KVK) या राज्य कृषि विश्वविद्यालय की सलाह लें।',
      en: 'Regional Advisory: Variety choice, seed rate, sowing dates, and nutrient doses vary by state, soil type, irrigation source, and season. Confirm local recommendations with your nearest KVK or State Agricultural University.',
    },
  };
}
