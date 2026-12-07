import type { AgriSectionId, AgriSectionMeta } from '../types/agriculture';

export const AGRI_SECTIONS_META: AgriSectionMeta[] = [
  {
    id: 'fertilizers',
    route: '/fertilizers',
    name: {
      hi: 'खाद एवं उर्वरक (Fertilizers)',
      en: 'Fertilizers (Chemical, Organic & Bio)',
    },
    shortName: {
      hi: 'उर्वरक',
      en: 'Fertilizers',
    },
    description: {
      hi: 'रासायनिक उर्वरक, जैविक खाद एवं जैव-उर्वरकों का सम्पूर्ण कैटलॉग — सटीक पोषक संरचना, उपयुक्त फसलें और मिट्टी परीक्षण आधारित प्रयोग मार्गदर्शन।',
      en: 'Complete catalogue of Chemical Fertilizers, Organic Manures, and Biofertilizers with nutrient composition, suitable crops, and soil-test guided usage.',
    },
    bannerImage: '/images/banners/agro-fertilizers.webp',
    safetyNote: {
      hi: 'उर्वरक की मात्रा सदैव मिट्टी परीक्षण रिपोर्ट, फसल की अवस्था और राज्य कृषि विश्वविद्यालय (SAU) / FCO मानकों के अनुसार निर्धारित करें।',
      en: 'Determine fertilizer doses based on soil test results, crop growth stage, and State Agricultural University (SAU) / FCO recommendations.',
    },
  },
  {
    id: 'insecticides',
    route: '/insecticides',
    name: {
      hi: 'कीटनाशक दवाइयां (Insecticides)',
      en: 'Insecticides & Crop Pest Control',
    },
    shortName: {
      hi: 'कीटनाशक',
      en: 'Insecticides',
    },
    description: {
      hi: 'रस चूसक कीट, तना छेदक, फल छेदक, इल्ली और माइट्स नियंत्रण हेतु प्रमुख कीटनाशक सक्रिय घटक — केवल CIB&RC स्वीकृत लेबल जानकारी सहित।',
      en: 'Active insecticidal molecules for sucking pests, borers, caterpillars, and mites — presented strictly with CIB&RC label verification guidance.',
    },
    bannerImage: '/images/banners/agro-insecticides.webp',
    safetyNote: {
      hi: 'किसी भी कीटनाशक के उपयोग से पहले भारत में CIB&RC की वर्तमान पंजीकरण स्थिति, राज्य कृषि विभाग के निर्देश और पैक का आधिकारिक लेबल अवश्य पढ़ें।',
      en: 'Always verify current CIB&RC registration in India, state agriculture advisories, and the printed official product label before spraying any insecticide.',
    },
  },
  {
    id: 'fungicides',
    route: '/fungicides',
    name: {
      hi: 'फफूंदनाशक दवाइयां (Fungicides)',
      en: 'Fungicides & Disease Protection',
    },
    shortName: {
      hi: 'फफूंदनाशक',
      en: 'Fungicides',
    },
    description: {
      hi: 'झुलसा, बुकनी (पाउडरी मिल्ड्यू), मृदुरोमिल आसिता, रतुआ, ब्लास्ट और जड़ सड़न से बचाव के लिए स्पर्श व प्रणालीगत फफूंदनाशक।',
      en: 'Contact and systemic fungicides for blight, powdery/downy mildew, rust, blast, and rot management following label-approved crop practices.',
    },
    bannerImage: '/images/banners/agro-fungicides.webp',
    safetyNote: {
      hi: 'फफूंदनाशक का चयन रोग की सही पहचान व FRAC प्रतिरोध प्रबंधन को ध्यान में रखकर करें और पैक पर अंकित आधिकारिक लेबल खुराक का पालन करें।',
      en: 'Select fungicides after proper disease diagnosis with FRAC resistance rotation, and strictly follow the printed official label dosage.',
    },
  },
  {
    id: 'herbicides',
    route: '/herbicides',
    name: {
      hi: 'खरपतवारनाशक दवाइयां (Herbicides)',
      en: 'Herbicides & Weed Management',
    },
    shortName: {
      hi: 'खरपतवारनाशक',
      en: 'Herbicides',
    },
    description: {
      hi: 'सकरी पत्ती, चौड़ी पत्ती और मोथा खरपतवारों के बुवाई-पूर्व, अंकुरण-पूर्व व अंकुरण-पश्चात नियंत्रण हेतु खरपतवारनाशक उत्पाद।',
      en: 'Pre-emergence, post-emergence, and non-selective herbicide molecules for grassy, broadleaf, and sedge weed management.',
    },
    bannerImage: '/images/banners/agro-herbicides.webp',
    safetyNote: {
      hi: 'भारत में ग्लाइफोसेट सहित कई खरपतवारनाशकों पर विशेष सरकारी प्रतिबंध/दिशानिर्देश लागू हैं। प्रयोग से पूर्व CIB&RC नियम, सही नोज़ल और फसल-चयनात्मकता की जांच अवश्य करें।',
      en: 'Special Government of India Gazette / CIB&RC restrictions apply to molecules such as Glyphosate and others. Verify current registration, crop selectivity, and label rules before use.',
    },
  },
  {
    id: 'pgr',
    route: '/pgr',
    name: {
      hi: 'पौधों की वृद्धि नियंत्रक (Plant Growth Regulators)',
      en: 'Plant Growth Regulators (PGR) & Biostimulants',
    },
    shortName: {
      hi: 'वृद्धि नियंत्रक (PGR)',
      en: 'PGRs',
    },
    description: {
      hi: 'जड़ विकास, फूल-फल ठहराव, तनाव सहनशीलता और संतुलित वानस्पतिक वृद्धि के लिए PGR एवं बायोस्टिमुलेंट।',
      en: 'PGR molecules and natural biostimulants supporting rooting, flowering retention, stress tolerance, and balanced crop canopy.',
    },
    bannerImage: '/images/banners/agro-plant-growth-regulators.webp',
    safetyNote: {
      hi: 'PGR की अधिक मात्रा फसल की वृद्धि को प्रतिकूल प्रभावित कर सकती है। केवल फसल के उपयुक्त चरण और आधिकारिक लेबल निर्देशों के अनुसार ही प्रयोग करें।',
      en: 'Over-application of Plant Growth Regulators can adversely affect crop growth. Apply strictly at the recommended crop stage per official label instructions.',
    },
  },
  {
    id: 'micronutrients',
    route: '/micronutrients',
    name: {
      hi: 'सूक्ष्म पोषक तत्व (Micronutrients)',
      en: 'Micronutrients & Secondary Nutrients',
    },
    shortName: {
      hi: 'सूक्ष्म पोषक तत्व',
      en: 'Micronutrients',
    },
    description: {
      hi: 'जिंक, बोरॉन, आयरन, मैंगनीज, कॉपर, मोलिब्डेनम, सल्फर, कैल्शियम, मैग्नीशियम तथा EDTA कीलेटेड मिश्रण।',
      en: 'Essential secondary and trace nutrients including Zinc, Boron, Iron, Manganese, Copper, Molybdenum, Calcium, Magnesium, Sulphur, and EDTA chelates.',
    },
    bannerImage: '/images/banners/agro-micronutrients.webp',
    safetyNote: {
      hi: 'सूक्ष्म पोषक तत्वों का प्रयोग मिट्टी या पत्ती परीक्षण में कमी पाए जाने पर ही FCO ग्रेड मानकों एवं पैक लेबल के अनुसार करें।',
      en: 'Apply micronutrients when soil or foliar diagnostics confirm deficiency, strictly following FCO grade standards and label instructions.',
    },
  },
  {
    id: 'biopesticides',
    route: '/biopesticides',
    name: {
      hi: 'जैविक कीटनाशक एवं फफूंदनाशक (Biopesticides)',
      en: 'Biopesticides & Biological Control',
    },
    shortName: {
      hi: 'जैविक सुरक्षा',
      en: 'Biopesticides',
    },
    description: {
      hi: 'नीम तेल, एजाडिरेक्टिन, ट्राइकोडर्मा, ब्यूवेरिया, मेटाराइजियम, Bt और स्यूडोमोनास आधारित पर्यावरण-अनुकूल जैविक उत्पाद।',
      en: 'Botanical and microbial biocontrol agents including Neem Oil, Azadirachtin, Trichoderma, Beauveria, Bt, NPV, and Pseudomonas for IPM and organic farming.',
    },
    bannerImage: '/images/banners/agro-biopesticides.webp',
    safetyNote: {
      hi: 'जैविक उत्पादों की प्रभावशीलता जीवित CFU / सक्रिय मात्रा, सही नमी, छायादार भंडारण और रासायनिक दवाओं से उचित अंतराल पर निर्भर करती है।',
      en: 'Biological efficacy depends on viable CFU count, field moisture, shaded cool storage, and maintaining a safe interval from incompatible chemical sprays.',
    },
  },
  {
    id: 'soil-conditioners',
    route: '/soil-conditioners',
    name: {
      hi: 'मिट्टी सुधारक (Soil Conditioners)',
      en: 'Soil Conditioners & Amendments',
    },
    shortName: {
      hi: 'मिट्टी सुधारक',
      en: 'Soil Conditioners',
    },
    description: {
      hi: 'अम्लीय, क्षारीय व सख्त मिट्टी के pH सुधार, जल धारण क्षमता और जैविक कार्बन बढ़ाने हेतु कृषि चूना, जिप्सम, बायोचार, ह्यूमिक एसिड आदि।',
      en: 'Soil pH correctors and structure enhancers including Agricultural Lime, Gypsum, Biochar, Humic Acid, Cocopeat, and Organic Carbon inputs.',
    },
    bannerImage: '/images/banners/agro-soil-conditioners.webp',
    safetyNote: {
      hi: 'मिट्टी सुधारक चुनने से पहले मिट्टी का pH, EC (लवणता) और जैविक कार्बन जांच कराएं ताकि सही सुधारक का चयन हो सके।',
      en: 'Test soil pH, electrical conductivity (EC), and organic carbon before selecting acidic or sodic soil amendments.',
    },
  },
  {
    id: 'seed-treatment',
    route: '/seed-treatment',
    name: {
      hi: 'बीज उपचार उत्पाद (Seed Treatment Products)',
      en: 'Seed Treatment & Inoculants',
    },
    shortName: {
      hi: 'बीज उपचार',
      en: 'Seed Treatment',
    },
    description: {
      hi: 'मृदा व बीज जनित रोगों, शुरुआती कीटों से सुरक्षा और नाइट्रोजन स्थिरीकरण हेतु रासायनिक व जैविक बीज उपचार उत्पाद।',
      en: 'Chemical, polymeric, and biological seed dressing inputs protecting early germination from seed-borne pathogens, pests, and aiding nodulation.',
    },
    bannerImage: '/images/banners/agro-seed-treatment.webp',
    safetyNote: {
      hi: 'बीज उपचार करते समय F.I.R. (Fungicide -> Insecticide -> Rhizobium/Bio) क्रम व अनुमोदित लेबल नियमों का पालन करें; उपचारित बीज को भोजन या पशु चारे में उपयोग न करें।',
      en: 'Follow standard F.I.R. sequence (Fungicide -> Insecticide -> Rhizobium) and official label rules. Never use treated seeds for food or animal feed.',
    },
  },
  {
    id: 'spray-adjuvants',
    route: '/spray-adjuvants',
    name: {
      hi: 'स्प्रे सहायक उत्पाद (Spray Adjuvants)',
      en: 'Spray Adjuvants & Water Conditioners',
    },
    shortName: {
      hi: 'स्प्रे सहायक',
      en: 'Spray Adjuvants',
    },
    description: {
      hi: 'छिड़काव के घोल के समान फैलाव, चिपकाव, पानी के pH संतुलन, झाग नियंत्रण और बहाव कम करने वाले स्प्रे एडजुवेंट।',
      en: 'Silicone spreaders, stickers, non-ionic surfactants, pH buffers, water conditioners, anti-foaming agents, and drift-control adjuvants.',
    },
    bannerImage: '/images/banners/agro-spray-adjuvants.webp',
    safetyNote: {
      hi: 'स्प्रे एडजुवेंट मिलाने से पहले मुख्य कीटनाशक/फफूंदनाशक के लेबल पर संगतता (compatibility) और जार-टेस्ट निर्देश अवश्य जांचें।',
      en: 'Verify tank-mix compatibility on the primary agrochemical label and conduct a small jar test before mixing adjuvants.',
    },
  },
];

export const AGRI_SECTIONS_MAP: Record<AgriSectionId, AgriSectionMeta> = AGRI_SECTIONS_META.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<AgriSectionId, AgriSectionMeta>
);
