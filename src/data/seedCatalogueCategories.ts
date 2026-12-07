import type { SeedCatalogueCategory } from '../types/agriculture';

export const SEED_CATALOGUE_CATEGORIES: SeedCatalogueCategory[] = [
  {
    id: 'cereals',
    slug: 'cereals-grain-seeds',
    name: { hi: 'अनाज एवं खाद्यान्न बीज (Cereals & Grains)', en: 'Cereals & Grain Seeds' },
    description: {
      hi: 'गेहूँ, धान, मक्का, जौ, बाजरा, ज्वार, रागी और जई के उन्नत एवं जलवायु-सहनशील बीज।',
      en: 'Wheat, Rice/Paddy, Maize, Barley, Bajra, Jowar, Ragi, and Oats suited to Indian agro-climatic zones.',
    },
    bannerImage: '/images/banners/cereals.webp',
  },
  {
    id: 'pulses',
    slug: 'pulses-legumes-seeds',
    name: { hi: 'दलहन एवं फली बीज (Pulses & Legumes)', en: 'Pulses & Legumes Seeds' },
    description: {
      hi: 'चना, मसूर, अरहर, मूँग, उड़द, मटर, लोबिया और राजमा की नाइट्रोजन-स्थिरीकरण किस्में।',
      en: 'Chickpea, Lentils, Pigeon Pea, Moong, Urad, Peas, Cowpea, and Rajma varieties enriching soil fertility.',
    },
    bannerImage: '/images/banners/pulses.webp',
  },
  {
    id: 'oilseeds',
    slug: 'oilseed-crops',
    name: { hi: 'तिलहन फसल बीज (Oilseed Crops)', en: 'Oilseed Crops' },
    description: {
      hi: 'सरसों, सोयाबीन, मूँगफली, तिल, सूरजमुखी, अरंडी, अलसी और कुसुम के उच्च तेल बीज।',
      en: 'Mustard, Soybean, Groundnut, Sesame, Sunflower, Castor, Linseed, and Safflower oilseed crops.',
    },
    bannerImage: '/images/banners/oilseeds.webp',
  },
  {
    id: 'vegetables',
    slug: 'vegetable-seeds',
    name: { hi: 'सब्जी के बीज (Vegetable Seeds)', en: 'Vegetable Seeds' },
    description: {
      hi: 'टमाटर, आलू, प्याज, बैंगन, मिर्च, गोभी, भिंडी, खीरा, लौकी, करेला, गाजर, मूली, पालक व लहसुन।',
      en: 'Tomato, Potato, Onion, Brinjal, Chilli, Cauliflower, Cabbage, Okra, Cucurbits, Root & Leafy Vegetables.',
    },
    bannerImage: '/images/banners/vegetables.webp',
  },
  {
    id: 'fruits',
    slug: 'fruit-seeds',
    name: { hi: 'फल एवं बेल फल बीज (Fruit Seeds)', en: 'Fruit Seeds' },
    description: {
      hi: 'तरबूज, खरबूजा, पपीता, स्ट्रॉबेरी, अमरूद और अनार की उन्नत बागवानी एवं मौसमी किस्में।',
      en: 'Watermelon, Muskmelon, Papaya, Strawberry, Guava, and Pomegranate planting seeds and varieties.',
    },
    bannerImage: '/images/banners/fruits.webp',
  },
  {
    id: 'spices',
    slug: 'spice-masala-seeds',
    name: { hi: 'मसाला बीज (Spice & Masala Seeds)', en: 'Spice & Masala Seeds' },
    description: {
      hi: 'धनिया, मेथी, जीरा, सौंफ, अजवाइन, हल्दी और अदरक की सुगंधित व निर्यात गुणवत्ता किस्में।',
      en: 'Coriander, Fenugreek, Cumin, Fennel, Ajwain, Turmeric, and Ginger spice crops.',
    },
    bannerImage: '/images/banners/spices.webp',
  },
  {
    id: 'flowers',
    slug: 'flower-seeds',
    name: { hi: 'फूलों के बीज (Flower Seeds)', en: 'Flower Seeds' },
    description: {
      hi: 'गेंदा, गुलाब, गुलदाउदी, चमेली/मोगरा और गुड़हल की व्यावसायिक पुष्प खेती किस्में।',
      en: 'Marigold, Rose, Chrysanthemum, Jasmine, and Hibiscus commercial floriculture varieties.',
    },
    bannerImage: '/images/banners/flowers.webp',
  },
  {
    id: 'fodder',
    slug: 'fodder-grass-seeds',
    name: { hi: 'हरा चारा एवं घास बीज (Fodder & Grass)', en: 'Fodder & Grass Seeds' },
    description: {
      hi: 'बरसीम, रिजका (अल्फाल्फा), नेपियर घास, चरी ज्वार और सूडान घास — डेयरी व पशुपालन हेतु।',
      en: 'Berseem, Lucerne, Napier Grass, Fodder Sorghum, and Sudan Grass for nutritious livestock feed.',
    },
    bannerImage: '/images/banners/fodder.webp',
  },
  {
    id: 'fibre',
    slug: 'fibre-crop-seeds',
    name: { hi: 'रेशा फसल बीज (Fibre Crop Seeds)', en: 'Fibre Crop Seeds' },
    description: {
      hi: 'कपास, जूट (पटसन), सनई और मेस्ता — वस्त्र और औद्योगिक रेशा उत्पादन के लिए।',
      en: 'Cotton, Jute, Sunnhemp, and Kenaf/Mesta crops for natural textile and industrial fibre.',
    },
    bannerImage: '/images/banners/fibre.webp',
  },
  {
    id: 'commercial',
    slug: 'commercial-plantation-crops',
    name: { hi: 'व्यावसायिक एवं बागान फसलें (Commercial & Plantation)', en: 'Commercial & Plantation Crops' },
    description: {
      hi: 'गन्ना, तम्बाकू, चाय, कॉफी और नारियल की नकद एवं दीर्घकालिक बागान कृषि किस्में।',
      en: 'Sugarcane, Tobacco, Tea, Coffee, and Coconut high-value commercial and plantation crops.',
    },
    bannerImage: '/images/banners/commercial.webp',
  },
  {
    id: 'medicinal',
    slug: 'medicinal-aromatic-seeds',
    name: { hi: 'औषधीय एवं सुगंधित पौधे (Medicinal & Aromatic)', en: 'Medicinal & Aromatic Plant Seeds' },
    description: {
      hi: 'अश्वगंधा, तुलसी, घृतकुमारी (एलोवेरा), लेमनग्रास, पुदीना (मेंथा) और ईसबगोल।',
      en: 'Ashwagandha, Tulsi, Aloe Vera, Lemongrass, Field Mint, and Isabgol high-value medicinal crops.',
    },
    bannerImage: '/images/banners/medicinal.webp',
  },
  {
    id: 'hybrid',
    slug: 'hybrid-seeds',
    name: { hi: 'संकर बीज (Hybrid Seeds)', en: 'Hybrid Seeds' },
    description: {
      hi: 'मीठा मक्का, शिमला मिर्च, ब्रोकली, चेरी टमाटर और ज़ुकीनी जैसी उच्च-उपज संकर किस्में।',
      en: 'High-vigor hybrid Sweet Corn, Bell Pepper, Broccoli, Cherry Tomato, and Zucchini seeds.',
    },
    bannerImage: '/images/banners/hybrid.webp',
  },
  {
    id: 'organic',
    slug: 'organic-seeds',
    name: { hi: 'जैविक एवं देसी बीज (Organic Seeds)', en: 'Organic Seeds' },
    description: {
      hi: 'राजगीरा, क्विनोआ, कुट्टू और काला नमक धान जैसी रसायन-मुक्त व परंपरागत जैविक किस्में।',
      en: 'Organic & heritage Amaranth (Rajgira), Quinoa, Buckwheat, and Kalanamak black rice seeds.',
    },
    bannerImage: '/images/banners/organic.webp',
  },
];
