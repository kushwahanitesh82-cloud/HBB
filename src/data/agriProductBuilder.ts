import type { AgriCatalogueProduct, AgriSectionId, BilingualList, BilingualText } from '../types/agriculture';

export interface CompactProductInput {
  slug: string;
  section: AgriSectionId;
  subType: string;
  subTypeHi: string;
  subTypeEn: string;
  nameEn: string;
  nameHi: string;
  activeEn: string;
  activeHi: string;
  shortHi: string;
  shortEn: string;
  purposeHi: string;
  purposeEn: string;
  cropsHi: string;
  cropsEn: string;
  cropTags: string[];
  targetsHi: string;
  targetsEn: string;
  benefitsHi: string[];
  benefitsEn: string[];
  methodHi: string;
  methodEn: string;
  dosageHi: string;
  dosageEn: string;
  waitingHi?: string;
  waitingEn?: string;
  limitationsHi?: string;
  limitationsEn?: string;
  safetyHi?: string;
  safetyEn?: string;
  storageHi?: string;
  storageEn?: string;
  regNoteHi?: string;
  regNoteEn?: string;
}

const DEFAULT_SAFETY_MAP: Record<AgriSectionId, { hi: string; en: string }> = {
  fertilizers: {
    hi: 'नमी से दूर सूखे स्थान पर रखें। मिट्टी परीक्षण और फसल की सही अवस्था के अनुसार संतुलित उपयोग करें; हाथ व आँखों के संपर्क से बचाएं।',
    en: 'Store in a dry place away from moisture. Apply based on soil test and crop stage; avoid skin or eye contact.',
  },
  insecticides: {
    hi: 'छिड़काव के समय दस्ताने, मास्क, चश्मा और पूरे कपड़े (PPE) पहनें। हवा की विपरीत दिशा में छिड़काव न करें और मधुमक्खियों के सक्रिय समय में सावधानी रखें।',
    en: 'Wear gloves, mask, goggles, and full protective clothing (PPE) while mixing and spraying. Do not spray against wind and protect pollinators.',
  },
  fungicides: {
    hi: 'छिड़काव करते समय मास्क व दस्ताने पहनें। दवा का घोल साफ पानी में बनाएं और खाली डिब्बों का सुरक्षित निपटान करें।',
    en: 'Wear protective mask and gloves during preparation and spraying. Use clean water and safely dispose of empty containers.',
  },
  herbicides: {
    hi: 'खरपतवारनाशक के लिए अलग पंप व फ्लैट-फैन/फ्लड-जेट नोज़ल का उपयोग करें। हवा चलने पर खड़ी संवेदनशील फसलों पर ड्रिफ्ट से बचाएं और पूरा PPE पहनें।',
    en: 'Use a dedicated sprayer with flat-fan/flood-jet nozzle. Prevent spray drift onto sensitive crops and wear full PPE.',
  },
  pgr: {
    hi: 'सही फसल अवस्था और अनुमोदित मात्रा से अधिक प्रयोग न करें। पीपीई पहनें और सुबह या शाम के ठंडे समय में छिड़काव करें।',
    en: 'Do not exceed approved stage or concentration. Wear protective gear and spray during cooler morning or evening hours.',
  },
  micronutrients: {
    hi: 'बच्चों और पशुओं की पहुँच से दूर रखें। अत्यधिक मात्रा पत्ती झुलसा सकती है, अतः अनुमोदित स्तर का ही पालन करें।',
    en: 'Keep away from children and livestock. Excess concentration may cause leaf scorch; follow approved label limits.',
  },
  biopesticides: {
    hi: 'तेज धूप में छिड़काव न करें (शाम का समय श्रेष्ठ)। रासायनिक फफूंदनाशक/कीटनाशक के साथ बिना विशेषज्ञ सलाह न मिलाएं।',
    en: 'Avoid spraying in harsh midday sun (evening preferred). Do not tank-mix incompatible microbial agents with chemical bactericides/fungicides.',
  },
  'soil-conditioners': {
    hi: 'फसल रोपण या बुवाई से पूर्व मिट्टी की नमी की स्थिति देखकर मिलाएं। आँखों व श्वसन मार्ग से धूल बचाने हेतु मास्क लगाएं।',
    en: 'Incorporate under adequate soil moisture prior to sowing or planting. Use a dust mask while handling powdered amendments.',
  },
  'seed-treatment': {
    hi: 'बीज उपचार छाया में दस्ताने पहनकर करें। उपचारित बीज को कभी भी खाने, पकाने या पशु चारे के लिए उपयोग न करें।',
    en: 'Treat seeds in shade wearing gloves. Never use chemically treated seeds for human consumption or animal feed.',
  },
  'spray-adjuvants': {
    hi: 'अधिक सांद्रता से पत्तियों पर जलन हो सकती है। स्प्रे टैंक में पहले पानी और मुख्य उत्पाद की क्रमबद्ध मिलावट नियमों का पालन करें।',
    en: 'Excess adjuvant concentration can injure foliage. Follow WALES/tank-mix sequence and compatibility label checks.',
  },
};

const DEFAULT_STORAGE_MAP: Record<AgriSectionId, { hi: string; en: string }> = {
  fertilizers: {
    hi: 'मूल बंद बैग में, लकड़ी के पैलेट पर, सूखे और हवादार गोदाम में धूप व सीलन से दूर रखें।',
    en: 'Store in original sealed bags on wooden pallets in a cool, dry, ventilated store away from moisture.',
  },
  insecticides: {
    hi: 'तालाबंद अलमारी/कमरे में, खाद्य पदार्थों, चारे और बच्चों से दूर ठंडे व सूखे स्थान पर मूल लेबल पैक में रखें।',
    en: 'Keep in original labeled containers in a locked, cool, dry room away from food, feed, heat sources, and children.',
  },
  fungicides: {
    hi: 'ठंडी, सूखी व छायादार जगह पर मूल बंद पैक में भोजन और पशु चारे से अलग संग्रहित करें।',
    en: 'Store sealed in original packaging in a cool, dry, shaded space separate from food grains and animal feed.',
  },
  herbicides: {
    hi: 'उर्वरकों, बीजों व अन्य कीटनाशकों से अलग, स्पष्ट पहचान के साथ ठंडी व सूखी जगह में बंद करके रखें।',
    en: 'Store separately from seeds, fertilizers, and other agrochemicals in a clearly labeled cool, dry storage area.',
  },
  pgr: {
    hi: 'सीधी धूप व अत्यधिक गर्मी से बचाकर मूल पैकिंग में ठंडे स्थान पर रखें।',
    en: 'Keep tightly sealed in original container in a cool spot away from direct sunlight and high heat.',
  },
  micronutrients: {
    hi: 'नमी-रोधी बंद पैक में, सूखे और हवादार स्थान पर रखें ताकि ढेले न बनें।',
    en: 'Keep in airtight moisture-proof packaging in a cool, dry location to avoid caking.',
  },
  biopesticides: {
    hi: 'ठंडे (25°C से कम), अंधेरे व सूखे स्थान पर रखें और पैक पर अंकित समाप्ति तिथि (Expiry Date) से पहले उपयोग करें।',
    en: 'Store in a cool (below 25°C), dark, dry place to preserve live CFU/potency and use before the printed expiry date.',
  },
  'soil-conditioners': {
    hi: 'बारिश व सीलन से बचाकर ढके हुए सूखे स्थान पर बैग में संग्रहित करें।',
    en: 'Store covered in dry bags away from rain and ground moisture.',
  },
  'seed-treatment': {
    hi: 'ठंडे व सूखे स्थान पर मूल लेबल के साथ रखें; जैविक बीज टीकों को धूप व गर्मी से बचाएं।',
    en: 'Keep in cool, dry storage with original label intact; protect biological inoculants from heat and sunlight.',
  },
  'spray-adjuvants': {
    hi: 'कसकर बंद कंटेनर में सामान्य कमरे के तापमान पर, ज्वलनशील वस्तुओं से दूर रखें।',
    en: 'Store tightly capped at moderate ambient temperature away from heat and open flames.',
  },
};

export function buildAgriProduct(input: CompactProductInput): AgriCatalogueProduct {
  const imagePath = `/images/products/${input.slug}.webp`;
  const isChemicalRegulated =
    input.section === 'insecticides' ||
    input.section === 'fungicides' ||
    input.section === 'herbicides' ||
    (input.section === 'pgr' && !['seaweed-extract', 'amino-acid', 'humic-acid-pgr', 'fulvic-acid-pgr', 'protein-hydrolysate'].includes(input.slug)) ||
    (input.section === 'seed-treatment' && ['thiram-seed-treatment', 'carbendazim-seed-treatment', 'carboxin-seed-treatment', 'metalaxyl-seed-treatment', 'imidacloprid-seed-treatment'].includes(input.slug));

  const altText: BilingualText = {
    hi: `${input.nameHi} (${input.nameEn}) — ${input.activeHi} वास्तविक कृषि संदर्भ चित्र`,
    en: `${input.nameEn} (${input.nameHi}) — ${input.activeEn} agricultural field & product photograph`,
  };

  const detailHi = `${input.shortHi} सक्रिय घटक / संरचना: ${input.activeHi}। यह उत्पाद मुख्यतः ${input.purposeHi} में सहायक है। प्रयोग से पहले संबंधित फसल के आधिकारिक लेबल व कृषि विशेषज्ञ के निर्देश अवश्य जांचें।`;
  const detailEn = `${input.shortEn} Active composition: ${input.activeEn}. Primarily used for ${input.purposeEn}. Always confirm approved crop label and local agricultural extension guidance before field use.`;

  const benefits: BilingualList = {
    hi: input.benefitsHi,
    en: input.benefitsEn,
  };

  const defaultLimitationsHi = isChemicalRegulated
    ? 'पैक पर अंकित लेबल द्वारा अनुमोदित फसलों एवं लक्ष्यों के अलावा अन्यत्र उपयोग न करें। एक ही रासायनिक समूह का लगातार प्रयोग कीट/रोग प्रतिरोध बढ़ा सकता है। उपयोग से पहले CIB&RC पंजीकरण स्थिति की पुष्टि करें।'
    : 'मिट्टी की अवस्था, नमी और फसल आवश्यकता के बिना असंतुलित प्रयोग से अपेक्षित लाभ नहीं मिलता या पोषक असंतुलन हो सकता है।';

  const defaultLimitationsEn = isChemicalRegulated
    ? 'Use strictly on label-approved crops and targets. Repeated reliance on a single chemical mode of action can accelerate resistance. Verify current CIB&RC registration status before application.'
    : 'Excess or unbalanced application without assessing soil health and crop stage may reduce efficiency or cause nutrient imbalance.';

  const defaultWaitingHi = isChemicalRegulated
    ? 'उत्पाद ब्रांड और फसल के अनुसार कटाई पूर्व प्रतीक्षा अवधि (PHI) भिन्न होती है — कटाई से पहले पैक लेबल पर अंकित PHI दिनों का सख्ती से पालन करें।'
    : 'रासायनिक उर्वरक/जैविक उत्पाद में सामान्यतः कटाई प्रतीक्षा की आवश्यकता नहीं होती, फिर भी ताजे फल-सब्जियों पर छिड़काव के बाद लेबल निर्देश मानें।';

  const defaultWaitingEn = isChemicalRegulated
    ? 'Pre-Harvest Interval (PHI) varies by crop and approved formulation — strictly observe the waiting days printed on the official manufacturer label before harvest.'
    : 'Usually no chemical waiting period applies for soil/bio inputs; for foliar nutrient sprays on fresh produce, observe clean-water wash and label notes.';

  return {
    id: `agri-${input.slug}`,
    slug: input.slug,
    section: input.section,
    subType: input.subType,
    subTypeLabel: { hi: input.subTypeHi, en: input.subTypeEn },
    name: { hi: input.nameHi, en: input.nameEn },
    activeIngredient: { hi: input.activeHi, en: input.activeEn },
    image: imagePath,
    galleryImages: [imagePath],
    altText,
    isGenericImage: false,
    shortDescription: { hi: input.shortHi, en: input.shortEn },
    detailedDescription: { hi: detailHi, en: detailEn },
    purpose: { hi: input.purposeHi, en: input.purposeEn },
    suitableCrops: { hi: input.cropsHi, en: input.cropsEn },
    cropTags: input.cropTags,
    targetPestsOrDiseases: { hi: input.targetsHi, en: input.targetsEn },
    benefits,
    limitationsAndPrecautions: {
      hi: input.limitationsHi || defaultLimitationsHi,
      en: input.limitationsEn || defaultLimitationsEn,
    },
    applicationMethod: { hi: input.methodHi, en: input.methodEn },
    labelApprovedDosage: { hi: input.dosageHi, en: input.dosageEn },
    safetyInstructions: {
      hi: input.safetyHi || DEFAULT_SAFETY_MAP[input.section].hi,
      en: input.safetyEn || DEFAULT_SAFETY_MAP[input.section].en,
    },
    waitingPeriod: {
      hi: input.waitingHi || defaultWaitingHi,
      en: input.waitingEn || defaultWaitingEn,
    },
    storageInstructions: {
      hi: input.storageHi || DEFAULT_STORAGE_MAP[input.section].hi,
      en: input.storageEn || DEFAULT_STORAGE_MAP[input.section].en,
    },
    registrationStatusNote:
      input.regNoteHi && input.regNoteEn
        ? { hi: input.regNoteHi, en: input.regNoteEn }
        : isChemicalRegulated
          ? {
              hi: 'कृपया उपयोग से पूर्व भारत में CIB&RC द्वारा अनुमोदित वर्तमान फॉर्मूलेशन, फसल सूची और राज्य कृषि दिशानिर्देशों की पुष्टि करें।',
              en: 'Verify current CIB&RC registration status, approved crop list, and state agriculture notifications in India prior to use.',
            }
          : undefined,
    faqs: [
      {
        question: {
          hi: `${input.nameHi} (${input.nameEn}) का मुख्य उपयोग किस लिए किया जाता है?`,
          en: `What is the primary agricultural purpose of ${input.nameEn}?`,
        },
        answer: {
          hi: `${input.nameHi} (${input.activeHi}) मुख्यतः ${input.purposeHi} के लिए उपयोग किया जाता है। इसे अनुमोदित फसल अवस्था (${input.cropsHi}) में लेबल निर्देशानुसार प्रयोग करना चाहिए।`,
          en: `${input.nameEn} (${input.activeEn}) is primarily used for ${input.purposeEn} in suitable crops (${input.cropsEn}) strictly per approved label guidance.`,
        },
      },
      {
        question: {
          hi: `${input.nameHi} की सही मात्रा और मिलावट कैसे तय करें?`,
          en: `How should the dosage and tank compatibility of ${input.nameEn} be verified?`,
        },
        answer: {
          hi: `${input.dosageHi} बिना लेबल जाँच के किसी अन्य रसायन में न मिलाएं और उपयोग से पहले अपने नजदीकी KVK या अधिकृत पैक लेबल से पुष्टि करें।`,
          en: `${input.dosageEn} Always inspect the printed manufacturer label and consult a local KVK or agronomist before mixing with other inputs.`,
        },
      },
    ],
  };
}
