import type { FAQItem, SeedCategory, SiteSettings } from '../types/agriculture';

export const DEFAULT_SEED_CATEGORIES: SeedCategory[] = [
  {
    id: 'cereal',
    slug: 'cereal-crops',
    name: { hi: 'अनाज फसलें (Cereal Crops)', en: 'Cereal Crops' },
    description: {
      hi: 'गेहूँ, धान और मक्का की प्रमुख उन्नत एवं जलवायु-अनुकूल किस्में।',
      en: 'High-performing wheat, rice, and maize varieties suited to Indian agro-climatic zones.',
    },
    icon: 'Wheat',
  },
  {
    id: 'pulses',
    slug: 'pulses',
    name: { hi: 'दलहन फसलें (Pulses)', en: 'Pulses' },
    description: {
      hi: 'चना, मसूर, अरहर, मूँग, उड़द और मटर की नाइट्रोजन-स्थिरीकरण वाली किस्में।',
      en: 'Nitrogen-fixing chickpea, lentils, pigeon pea, green gram, black gram, and peas.',
    },
    icon: 'Bean',
  },
  {
    id: 'oilseeds',
    slug: 'oilseeds',
    name: { hi: 'तिलहन फसलें (Oilseeds)', en: 'Oilseeds' },
    description: {
      hi: 'सरसों, सोयाबीन, मूँगफली और तिल की तेल-संपन्न व रोग-सहिष्णु किस्में।',
      en: 'Mustard, soybean, groundnut, and sesame varieties for reliable oilseed cultivation.',
    },
    icon: 'Droplets',
  },
  {
    id: 'vegetables',
    slug: 'vegetable-crops',
    name: { hi: 'सब्जी फसलें (Vegetable Crops)', en: 'Vegetable Crops' },
    description: {
      hi: 'टमाटर, मिर्च, बैंगन, भिंडी, आलू, प्याज, गोभी और बेल वाली सब्जियों के बीज।',
      en: 'Tomato, chilli, brinjal, okra, potato, onion, brassicas, and cucurbit seeds.',
    },
    icon: 'Sprout',
  },
];

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brandName: {
    hi: 'हिन्दुस्तान बीज भंडार',
    en: 'HINDUSTAN BIJ BHANDAR',
  },
  tagline: {
    hi: 'सही बीज • सही जानकारी • बेहतर खेती',
    en: 'Quality Seeds • Trusted Knowledge • Better Farming',
  },
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER as string) || '',
  phoneDisplay: '+91 (Store Phone — Configure in Admin)',
  email: 'contact@hindustanbijbhandar.example',
  address: {
    hi: 'मुख्य कृषि मंडी रोड, भारत (एडमिन पैनल से अपना वास्तविक पता अपडेट करें)',
    en: 'Main Krishi Mandi Road, India (Update your store address from Admin Panel)',
  },
  openingHours: {
    hi: 'सोमवार – शनिवार: सुबह 8:00 बजे से शाम 7:00 बजे तक',
    en: 'Monday – Saturday: 8:00 AM to 7:00 PM',
  },
  socialLinks: {
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
    instagram: 'https://instagram.com',
  },
  seo: {
    homeTitle: {
      hi: 'हिन्दुस्तान बीज भंडार | सही बीज • सही जानकारी • बेहतर खेती',
      en: 'HINDUSTAN BIJ BHANDAR | Quality Seeds • Trusted Knowledge • Better Farming',
    },
    homeDescription: {
      hi: 'भारतीय किसानों के लिए बीज कैटलॉग, संपूर्ण फसल खेती मार्गदर्शिका, उर्वरक, कीटनाशक सुरक्षा और रोग पहचान केंद्र।',
      en: 'Complete Indian digital agriculture platform for quality seeds, complete crop guides, fertilizers, safe crop protection, and disease library.',
    },
  },
};

export const DEFAULT_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'seeds',
    question: {
      hi: 'मैं अपने क्षेत्र और मिट्टी के लिए सही बीज किस्म कैसे चुनूँ?',
      en: 'How should I choose the right seed variety for my region and soil?',
    },
    answer: {
      hi: 'हमारी प्रत्येक फसल मार्गदर्शिका में उत्तरी, मध्य, पश्चिमी, पूर्वी और दक्षिणी भारत के अनुसार अनुशंसित किस्मों की जानकारी दी गई है। अंतिम चयन से पहले अपने जिले के कृषि विज्ञान केंद्र (KVK) या राज्य कृषि विश्वविद्यालय की स्थानीय सलाह अवश्य देखें।',
      en: 'Each crop guide highlights region-oriented varieties across Indian agro-climatic zones. Before final selection, confirm suitability for your soil type, sowing window, and irrigation availability with your local Krishi Vigyan Kendra (KVK) or State Agricultural University.',
    },
  },
  {
    id: 'faq-2',
    category: 'ordering',
    question: {
      hi: 'उत्पादों की कीमतें वेबसाइट पर क्यों नहीं दिख रही हैं और मैं पूछताछ कैसे करूँ?',
      en: 'Why are product prices not listed on the website and how do I enquire?',
    },
    answer: {
      hi: 'बीज और कृषि उत्पादों के दाम मौसम, पैक साइज और क्षेत्रीय उपलब्धता के अनुसार बदलते हैं। हम कोई अनुमानित या गलत मूल्य नहीं दिखाते। आप किसी भी उत्पाद कार्ड पर "व्हाट्सऐप पर ऑर्डर/पूछताछ" बटन दबाकर सीधे वर्तमान विवरण और उपलब्धता जान सकते हैं।',
      en: 'Seed and agricultural input availability and pricing vary by season, pack size, and location. Rather than listing unverified or fabricated prices, you can click "WhatsApp Order / Enquiry" on any product card to confirm real-time shop details.',
    },
  },
  {
    id: 'faq-3',
    category: 'safety',
    question: {
      hi: 'वेबसाइट पर कीटनाशक या फफूंदनाशी की सटीक मात्रा (डोज) क्यों नहीं लिखी है?',
      en: 'Why does the medicine library direct farmers to the product label instead of inventing fixed dosages?',
    },
    answer: {
      hi: 'किसानों और फसल की सुरक्षा सबसे महत्वपूर्ण है। किसी भी रसायन की सटीक मात्रा उसके फॉर्मूलेशन प्रतिशत, फसल की अवस्था और क्षेत्र के अनुसार बदलती है। हम केवल CIB&RC पंजीकृत सक्रिय तत्वों की शैक्षिक जानकारी देते हैं और वर्तमान स्वीकृत उत्पाद लेबल व कृषि विशेषज्ञ की सलाह के पालन की अनुशंसा करते हैं।',
      en: 'Farmer and crop safety come first. Registered application rates depend on exact formulation strength, crop stage, and regional label approvals. We never invent dosages; we provide educational guidance aligned with CIB&RC labels and advise verifying the current product leaflet and KVK guidance.',
    },
  },
  {
    id: 'faq-4',
    category: 'crops',
    question: {
      hi: 'क्या रोग पहचान पुस्तकालय में तस्वीर देखकर सीधे दवा छिड़क सकते हैं?',
      en: 'Can I spray treatment immediately based on photos in the Crop Disease Library?',
    },
    answer: {
      hi: 'नहीं। रोग पुस्तकालय के चित्र और लक्षण प्रारंभिक पहचान और एकीकृत रोग प्रबंधन (IDM) सिखाने के लिए हैं। कई पोषक तत्वों की कमी और रोगों के लक्षण एक जैसे दिख सकते हैं, इसलिए छिड़काव से पहले KVK या कृषि विशेषज्ञ से पुष्टि कराना बेहतर है।',
      en: 'No. Disease descriptions and visuals offer educational guidance, not guaranteed diagnosis. Nutrient deficiencies and abiotic stress can mimic infectious diseases, so confirm the cause with a local KVK or plant health specialist before spraying.',
    },
  },
  {
    id: 'faq-5',
    category: 'general',
    question: {
      hi: 'क्या मैं पूरी वेबसाइट को हिन्दी और अंग्रेजी दोनों में देख सकता हूँ?',
      en: 'Can I switch the entire website between Hindi and English?',
    },
    answer: {
      hi: 'हाँ। ऊपर नेविगेशन बार में दिए गए भाषा स्विचर (हिन्दी / EN) से आप एक क्लिक में नेविगेशन, फसल गाइड, उर्वरक, दवाइयाँ, रोग पुस्तकालय और उत्पाद जानकारी सब कुछ 100% हिन्दी या अंग्रेजी में देख सकते हैं।',
      en: 'Yes. Use the language switcher (हिन्दी / EN) in the top navigation bar to switch 100% of navigation, crop guides, fertilizers, medicines, disease library, FAQs, and products between Hindi and English.',
    },
  },
];
