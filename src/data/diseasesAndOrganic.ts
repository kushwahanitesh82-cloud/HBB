import type { CalendarEntry, DiseaseItem, OrganicTopic } from '../types/agriculture';

export const DEFAULT_DISEASES: DiseaseItem[] = [
  // WHEAT (4)
  {
    id: 'dis-wheat-rust',
    slug: 'wheat-rust',
    name: { hi: 'गेहूँ का रतुआ (पीला, भूरा एवं काला रतुआ)', en: 'Wheat Rust (Yellow, Brown & Black Rust)' },
    affectedCrop: { hi: 'गेहूँ (Wheat)', en: 'Wheat' },
    cropSlug: 'wheat',
    type: 'fungal',
    visualPattern: 'rust',
    symptoms: {
      hi: 'पत्तियों या तने पर पीली धारियाँ (पीला रतुआ), बिखरे हुए नारंगी-भूरे दाने (भूरा रतुआ), या गहरे भूरे-काले फफोले (काला रतुआ) जो छूने पर हाथ में पाउडर जैसा रंग छोड़ते हैं।',
      en: 'Yellow stripes on leaves (Stripe/Yellow rust), scattered orange-brown pustules (Leaf/Brown rust), or dark reddish-black pustules on stems (Stem rust) leaving powdery spores on touch.',
    },
    possibleCauses: {
      hi: 'पक्सिनिया (Puccinia) फफूंद; ठंडी व नम हवाएँ, ओस या बेमौसम बारिश तथा संवेदनशील किस्मों की बुवाई।',
      en: 'Puccinia fungal species favored by cool, humid morning dew, windborne spores, and susceptible cultivars.',
    },
    preventionMethods: {
      hi: ['क्षेत्र-अनुमोदित रतुआ प्रतिरोधी किस्मों की बुवाई करें', 'समय पर बुवाई (पछेती बुवाई से बचें)', 'अतिरिक्त नाइट्रोजन/यूरिया से बचें'],
      en: ['Grow region-recommended rust-resistant wheat varieties', 'Sow on time and avoid excessive late nitrogen top-dressing', 'Monitor fields weekly from January onward'],
    },
    integratedManagement: {
      hi: 'गर्म-हॉटस्पॉट क्षेत्रों में शुरुआती पैच दिखते ही अलग-अलग क्षेत्रों में रोग प्रतिरोधी किस्में बदलें; खेत के पास खरपतवार न रखें।',
      en: 'Adopt varietal mosaic across villages, remove volunteer wheat plants, and scout hotspots early.',
    },
    verifiedTreatmentOptions: {
      hi: 'प्रारंभिक लक्षण पुष्टि होने पर KVK की सलाह व लेबल-अनुमोदित ट्राईएज़ोल/स्ट्रॉबिलुरिन फफूंदनाशी का उपयोग करें।',
      en: 'On verified early infection, apply CIB&RC label-approved fungicides (such as registered triazoles) strictly as advised by KVK.',
    },
  },
  {
    id: 'dis-wheat-mildew',
    slug: 'wheat-powdery-mildew',
    name: { hi: 'गेहूँ का चूर्णिल आसिता (Powdery Mildew)', en: 'Wheat Powdery Mildew' },
    affectedCrop: { hi: 'गेहूँ (Wheat)', en: 'Wheat' },
    cropSlug: 'wheat',
    type: 'fungal',
    visualPattern: 'mildew',
    symptoms: {
      hi: 'पत्तियों की ऊपरी सतह और तने पर सफेद से हल्के भूरे आटे जैसी चूर्णिल परत, जो बाद में पीली पड़कर सूख जाती है।',
      en: 'White to greyish flour-like powdery fungal patches on upper leaf surfaces and leaf sheaths, later turning dull yellow/brown.',
    },
    possibleCauses: {
      hi: 'ब्लूमेरिया ग्रैमिनिस (Blumeria graminis); घनी बुवाई, छायादार खेत और उच्च आर्द्रता वाला ठंडा मौसम।',
      en: 'Blumeria graminis fungus thriving in dense canopies, high humidity, and cool temperatures.',
    },
    preventionMethods: {
      hi: ['अनुशंसित बीज दर और कतार दूरी अपनाएँ', 'संतुलित उर्वरक प्रबंधन करें', 'प्रतिरोधी किस्में चुनें'],
      en: ['Avoid overly dense seeding rates', 'Balance nitrogen with adequate potash', 'Select tolerant varieties'],
    },
    integratedManagement: {
      hi: 'हवा का संचार बेहतर रखने हेतु अत्यधिक घनी फसल और अनावश्यक सिंचाई से बचें।',
      en: 'Improve canopy airflow and avoid excessive nitrogen or unnecessary late irrigation.',
    },
    verifiedTreatmentOptions: {
      hi: 'आर्थिक नुकसान की स्थिति में KVK मार्गदर्शन के अनुसार सल्फर या पंजीकृत फफूंदनाशी लेबल के अनुरूप प्रयोग करें।',
      en: 'If severity warrants intervention, consult KVK for label-approved wettable sulphur or registered systemic fungicides.',
    },
  },
  {
    id: 'dis-wheat-smut',
    slug: 'wheat-loose-smut',
    name: { hi: 'गेहूँ का अनावृत कंडुआ (Loose Smut)', en: 'Wheat Loose Smut' },
    affectedCrop: { hi: 'गेहूँ (Wheat)', en: 'Wheat' },
    cropSlug: 'wheat',
    type: 'fungal',
    visualPattern: 'smut',
    symptoms: {
      hi: 'बाली निकलते समय दानों की जगह काला कालिख जैसा चूर्ण दिखाई देता है, जो हवा में उड़कर केवल खाली डंठल छोड़ देता है।',
      en: 'Entire wheat ears emerge filled with loose black powdery spore mass instead of grains, blowing away to leave a bare rachis.',
    },
    possibleCauses: {
      hi: 'अस्टिलैगो ट्रिटिसी (Ustilago tritici) — यह पूर्णतः बीज-जनित (Internally seed-borne) रोग है।',
      en: 'Ustilago tritici fungus carried internally inside infected seed from the previous flowering season.',
    },
    preventionMethods: {
      hi: ['रोगमुक्त प्रमाणित बीज का उपयोग करें', 'बुवाई से पहले प्रणालीगत बीज उपचार अवश्य करें', 'रोगी बालियों को कागज की थैली में ढककर सावधानी से उखाड़ें'],
      en: ['Use certified disease-free seed', 'Mandatory systemic seed treatment prior to sowing', 'Carefully bag and rogue out smutted heads before spores disperse'],
    },
    integratedManagement: {
      hi: 'बीज उत्पादन भूखंड में फूल आने पर निगरानी और गर्म-जल या सौर ऊर्जा उपचार (प्रशिक्षित मार्गदर्शन में) के साथ प्रणालीगत बीज ड्रेसिंग।',
      en: 'Focus on clean seed production and systemic seed dressing before planting, since sprays on standing crop do not cure internal infection.',
    },
    verifiedTreatmentOptions: {
      hi: 'खड़ी फसल में कोई छिड़काव काम नहीं करता; केवल बुवाई से पूर्व कार्बोक्सिन या टेबुकोनाज़ोल आधारित लेबल-स्वीकृत बीज उपचार प्रभावी है।',
      en: 'Foliar sprays are ineffective; control relies exclusively on label-approved systemic seed treatment before sowing.',
    },
  },
  {
    id: 'dis-wheat-bunt',
    slug: 'wheat-karnal-bunt',
    name: { hi: 'करनाल बंट (Karnal Bunt)', en: 'Wheat Karnal Bunt' },
    affectedCrop: { hi: 'गेहूँ (Wheat)', en: 'Wheat' },
    cropSlug: 'wheat',
    type: 'fungal',
    visualPattern: 'bunt',
    symptoms: {
      hi: 'बाली के केवल कुछ दाने आंशिक रूप से काले पाउडर में बदल जाते हैं और दानों से सड़ी मछली जैसी गंध आती है।',
      en: 'Only a few grains per ear are partially converted into black sooty powder emitting a distinct fishy odor (trimethylamine).',
    },
    possibleCauses: {
      hi: 'टिलिशिया इंडिका (Tilletia indica) — बाली निकलने व फूल आने के समय बारिश, बादल व उच्च नमी होने पर संक्रमण बढ़ता है।',
      en: 'Tilletia indica (soil- and seed-borne) infecting florets during humid, rainy weather at heading/anthesis.',
    },
    preventionMethods: {
      hi: ['संवेदनशील क्षेत्रों में प्रतिरोधी किस्में (जैसे ड्यूरम या अनुमोदित ब्रेड गेहूँ) उगाएँ', 'स्वच्छ बीज और फसल चक्र अपनाएँ', 'फूल अवस्था पर अतिरिक्त सिंचाई न करें'],
      en: ['Plant tolerant varieties in endemic northern zones', 'Use clean certified seed and practice crop rotation', 'Avoid excess irrigation during heading'],
    },
    integratedManagement: {
      hi: 'बीज उपचार, समय पर बुवाई और सिंचाई प्रबंधन से बाली निकलने के समय आर्द्रता कम रखें।',
      en: 'Combine seed hygiene, timely sowing, and avoiding wet canopy during anthesis.',
    },
    verifiedTreatmentOptions: {
      hi: 'बीज उत्पादन वाली फसलों में बाली निकलने की अवस्था पर KVK सलाह अनुसार लेबल-स्वीकृत फफूंदनाशी का सुरक्षात्मक प्रयोग किया जाता है।',
      en: 'In seed-production plots with high weather risk, consult KVK regarding registered heading-stage protective sprays.',
    },
  },
  // RICE (4)
  {
    id: 'dis-rice-blast',
    slug: 'rice-blast',
    name: { hi: 'धान का झोंका रोग (Rice Blast)', en: 'Rice Blast' },
    affectedCrop: { hi: 'धान (Rice)', en: 'Rice' },
    cropSlug: 'rice',
    type: 'fungal',
    visualPattern: 'blast',
    symptoms: {
      hi: 'पत्तियों पर आँख या नाव के आकार (Spindle-shaped) के भूरे धब्बे जिनका मध्य भाग राख जैसा सफेद होता है; बाली के आधार पर काला धब्बा (Neck blast) लगने से बाली खाली रह जाती है।',
      en: 'Spindle/eye-shaped lesions on leaves with grey centers and brown margins; dark necrotic rotting at panicle neck (Neck Blast) causing chaffy white ears.',
    },
    possibleCauses: {
      hi: 'मैग्नापोर्थे ओराइज़ी (Magnaporthe oryzae); रात की ओस, बादल, ठंडी रातें और अत्यधिक नाइट्रोजन खाद।',
      en: 'Magnaporthe oryzae favored by prolonged leaf wetness, cool humid nights, and excess nitrogen fertilization.',
    },
    preventionMethods: {
      hi: ['रोग प्रतिरोधी किस्में चुनें', 'बीज उपचार अवश्य करें', 'नाइट्रोजन की संतुलित मात्रा विभाजित करके दें'],
      en: ['Choose blast-resistant rice varieties', 'Treat seeds prior to nursery sowing', 'Avoid excess urea; apply nitrogen in split doses'],
    },
    integratedManagement: {
      hi: 'खेत की मेड़ों से घास खरपतवार हटाएँ, उचित पौध दूरी रखें और बाली निकलने से पहले निगरानी बढ़ाएँ।',
      en: 'Remove weed hosts on bunds, maintain recommended spacing, and scout closely at tillering and panicle emergence.',
    },
    verifiedTreatmentOptions: {
      hi: 'लक्षण दिखने पर KVK की पुष्टि के बाद धान में लेबल-अनुमोदित ट्राइसाइक्लाज़ोल या एज़ोक्सीस्ट्रोबिन आधारित फफूंदनाशी का प्रयोग करें।',
      en: 'Following KVK confirmation, apply CIB&RC label-approved blast fungicides strictly at registered timings.',
    },
  },
  {
    id: 'dis-rice-blb',
    slug: 'rice-bacterial-leaf-blight',
    name: { hi: 'धान का जीवाणु झुलसा (Bacterial Leaf Blight)', en: 'Rice Bacterial Leaf Blight (BLB)' },
    affectedCrop: { hi: 'धान (Rice)', en: 'Rice' },
    cropSlug: 'rice',
    type: 'bacterial',
    visualPattern: 'blight',
    symptoms: {
      hi: 'पत्तियों के किनारों या नोक से पीली से पुआल रंग की लहरदार धारियाँ नीचे की ओर बढ़ती हैं; सुबह के समय पत्तियों पर दूधिया बूँदें (Bacterial ooze) दिख सकती हैं।',
      en: 'Water-soaked yellow-to-straw wavy streaks starting from leaf tips/margins and progressing downward; milky bacterial ooze may appear early morning.',
    },
    possibleCauses: {
      hi: 'ज़ैंथोमोनास ओराइज़ी (Xanthomonas oryzae); तेज हवा, भारी बारिश, बाढ़ का पानी और अधिक यूरिया।',
      en: 'Xanthomonas oryzae pv. oryzae spread by wind-driven rain, splashing water, flooded field-to-field drainage, and excess nitrogen.',
    },
    preventionMethods: {
      hi: ['BLB प्रतिरोधी किस्में लगाएँ', 'एक खेत का पानी दूसरे खेत में न बहाएँ', 'लक्षण दिखने पर यूरिया का टॉप ड्रेसिंग तुरंत रोक दें'],
      en: ['Plant BLB-tolerant varieties', 'Avoid field-to-field irrigation drainage', 'Immediately stop nitrogen top-dressing when symptoms appear'],
    },
    integratedManagement: {
      hi: 'खेत से अतिरिक्त पानी निकालकर हल्की सुखाई (Drainage) करें, पोटाश की संतुलित उपलब्धता रखें।',
      en: 'Drain standing water temporarily if feasible, manage bund weeds, and ensure balanced potassium.',
    },
    verifiedTreatmentOptions: {
      hi: 'यह जीवाणु रोग है—सामान्य फफूंदनाशी इस पर काम नहीं करते। KVK व राज्य कृषि विभाग के वर्तमान अनुमोदित जीवाणु प्रबंधन परामर्श का पालन करें।',
      en: 'Standard fungicides do not control bacteria; follow current state agricultural university / KVK advisories on registered bactericide/copper formulations.',
    },
  },
  {
    id: 'dis-rice-sheath',
    slug: 'rice-sheath-blight',
    name: { hi: 'धान का शीथ ब्लाइट (Sheath Blight)', en: 'Rice Sheath Blight' },
    affectedCrop: { hi: 'धान (Rice)', en: 'Rice' },
    cropSlug: 'rice',
    type: 'fungal',
    visualPattern: 'blight',
    symptoms: {
      hi: 'पानी की सतह के ठीक ऊपर तने के आवरण (Sheath) पर अंडाकार हरे-भूरे धब्बे जिनके किनारे गहरे भूरे होते हैं—ये साँप की केंचुली या कोबरा जैसे धब्बे दिखते हैं।',
      en: 'Oval, greenish-grey water-soaked lesions with dark brown borders on leaf sheaths near the waterline, giving a banded snake-skin appearance.',
    },
    possibleCauses: {
      hi: 'राइज़ोक्टोनिया सोलैनी (Rhizoctonia solani); घनी रोपाई, लगातार खड़ा पानी, अधिक नाइट्रोजन और गर्म-नम मौसम।',
      en: 'Rhizoctonia solani favored by dense spacing, continuous deep standing water, high humidity, and heavy nitrogen.',
    },
    preventionMethods: {
      hi: ['उचित दूरी पर रोपाई करें', 'नाइट्रोजन व पोटाश का संतुलन रखें', 'मेड़ों की सफाई रखें'],
      en: ['Maintain proper transplanting spacing', 'Balance N and K fertilization', 'Keep bunds clean of grassy weeds'],
    },
    integratedManagement: {
      hi: 'कल्ले फूटने के बाद बीच-बीच में पानी सुखाना (AWD) और जैविक ट्राइकोडर्मा का भूमि शोधन सहायक है।',
      en: 'Practice alternate wetting and drying (AWD) and Trichoderma-enriched organic amendments.',
    },
    verifiedTreatmentOptions: {
      hi: 'लक्षण पानी से ऊपर बढ़ने लगें तो KVK मार्गदर्शन में लेबल-अनुमोदित हेक्साकोनाज़ोल/एज़ोक्सीस्ट्रोबिन समूह का प्रयोग करें।',
      en: 'Consult KVK for registered label-approved fungicides directed at the lower canopy if lesions spread upward.',
    },
  },
  {
    id: 'dis-rice-brownspot',
    slug: 'rice-brown-spot',
    name: { hi: 'धान का भूरा धब्बा रोग (Brown Spot)', en: 'Rice Brown Spot' },
    affectedCrop: { hi: 'धान (Rice)', en: 'Rice' },
    cropSlug: 'rice',
    type: 'fungal',
    visualPattern: 'spot',
    symptoms: {
      hi: 'पत्तियों व दानों पर छोटे गोल से अंडाकार गहरे भूरे तिल के दाने जैसे धब्बे, जिनके चारों ओर हल्का पीला घेरा हो सकता है।',
      en: 'Numerous circular-to-oval dark brown sesame-seed-like spots across leaves and glumes, sometimes surrounded by a yellow halo.',
    },
    possibleCauses: {
      hi: 'बाइपोलैरिस ओराइज़ी (Bipolaris oryzae); अक्सर पोटाश, जिंक या अन्य पोषक तत्वों की कमी व सूखा तनाव वाली कमजोर मिट्टी में अधिक दिखता है।',
      en: 'Bipolaris oryzae—strongly associated with nutrient-deficient (low K, Zn, Si) or moisture-stressed poor soils.',
    },
    preventionMethods: {
      hi: ['मृदा परीक्षण के अनुसार संतुलित NPK व जिंक दें', 'प्रमाणित बीज का बीज उपचार करें', 'नमी का तनाव न होने दें'],
      en: ['Correct soil nutrient deficiencies (balanced NPK + Zinc)', 'Treat seeds before sowing', 'Avoid prolonged drought stress'],
    },
    integratedManagement: {
      hi: 'जैविक खाद से मिट्टी सुधार और पोषक तत्व संतुलन इस रोग को नियंत्रित करने का सबसे टिकाऊ तरीका है।',
      en: 'Soil fertility correction is the primary long-term pillar alongside seed hygiene.',
    },
    verifiedTreatmentOptions: {
      hi: 'गंभीर संक्रमण पर ही KVK सलाह से लेबल-स्वीकृत संपर्क/प्रणालीगत फफूंदनाशी का उपयोग करें।',
      en: 'Apply registered foliar fungicides only under KVK guidance when leaf spotting threatens panicle health.',
    },
  },
  // MUSTARD (3)
  {
    id: 'dis-mustard-alternaria',
    slug: 'mustard-alternaria-blight',
    name: { hi: 'सरसों का अल्टरनेरिया झुलसा (Alternaria Blight)', en: 'Mustard Alternaria Blight' },
    affectedCrop: { hi: 'सरसों (Mustard)', en: 'Mustard' },
    cropSlug: 'mustard',
    type: 'fungal',
    visualPattern: 'spot',
    symptoms: {
      hi: 'निचली पत्तियों, तने और फलियों पर भूरे से काले गोल धब्बे जिनमें स्पष्ट संकेंद्रित छल्ले (Target rings) दिखते हैं।',
      en: 'Dark brown to black circular spots with characteristic concentric target-board rings on lower leaves, stems, and siliquae (pods).',
    },
    possibleCauses: {
      hi: 'अल्टरनेरिया ब्रैसिकी (Alternaria brassicae); बादल छाए रहना, कोहरा, रुक-रुक कर वर्षा और पछेती बुवाई।',
      en: 'Alternaria brassicae favored by cloudy skies, fog, intermittent winter rain, and late sowing.',
    },
    preventionMethods: {
      hi: ['समय पर (अक्टूबर) बुवाई करें', 'बीज उपचार के बाद बुवाई करें', 'पिछली फसल के रोगग्रस्त अवशेष नष्ट करें'],
      en: ['Sow timely in October', 'Treat seeds prior to planting', 'Remove infected crop debris and practice rotation'],
    },
    integratedManagement: {
      hi: 'उचित कतार दूरी और पोटाश युक्त संतुलित पोषण से पौधों में सहनशीलता बढ़ती है।',
      en: 'Maintain recommended row spacing for airflow and balanced potassium nutrition.',
    },
    verifiedTreatmentOptions: {
      hi: 'शुरुआती लक्षणों पर KVK निर्देशानुसार पंजीकृत फफूंदनाशी (जैसे मैंकोज़ेब या इप्रोडायोन लेबल अनुसार) का प्रयोग करें।',
      en: 'If symptoms appear early on leaves/pods, follow KVK advice for CIB&RC registered fungicides per label.',
    },
  },
  {
    id: 'dis-mustard-whiterust',
    slug: 'mustard-white-rust',
    name: { hi: 'सरसों का सफेद रतुआ (White Rust)', en: 'Mustard White Rust' },
    affectedCrop: { hi: 'सरसों (Mustard)', en: 'Mustard' },
    cropSlug: 'mustard',
    type: 'fungal',
    visualPattern: 'rust',
    symptoms: {
      hi: 'पत्तियों की निचली सतह पर सफेद चमकदार उभरे फफोले और बाद में फूलों व फलियों का विकृत होकर हिरण के सींग जैसा मोटा होना (Staghead)।',
      en: 'Creamy-white raised pustules on the underside of leaves; systemic floral infection leads to swollen, deformed "staghead" galls.',
    },
    possibleCauses: {
      hi: 'अल्ब्यूगो कैंडिडा (Albugo candida) — ठंडी, कोहरे वाली एवं उच्च आर्द्रता वाली परिस्थितियाँ।',
      en: 'Albugo candida oomycete thriving in cool, misty, high-humidity winters.',
    },
    preventionMethods: {
      hi: ['प्रतिरोधी सरसों किस्में चुनें', 'समय पर बुवाई और बीज उपचार करें', 'संक्रमित स्टेगहेड टहनियाँ तोड़कर नष्ट करें'],
      en: ['Grow tolerant mustard cultivars', 'Sow early and treat seeds', 'Prune and destroy staghead galls before soil contamination'],
    },
    integratedManagement: {
      hi: 'फसल चक्र अपनाएँ ताकि मिट्टी में ऊस्पोर (Oospores) की संख्या कम रहे।',
      en: 'Rotate out of brassicas for 2–3 years in severely affected fields.',
    },
    verifiedTreatmentOptions: {
      hi: 'ओमीसीट रोग होने के कारण KVK से पुष्टि कर लेबल-अनुमोदित सुरक्षात्मक उपचार अपनाएँ।',
      en: 'Because Albugo is an oomycete, consult KVK for registered oomycete-active label treatments.',
    },
  },
  {
    id: 'dis-mustard-downy',
    slug: 'mustard-downy-mildew',
    name: { hi: 'सरसों का मृदुरोमिल आसिता (Downy Mildew)', en: 'Mustard Downy Mildew' },
    affectedCrop: { hi: 'सरसों (Mustard)', en: 'Mustard' },
    cropSlug: 'mustard',
    type: 'fungal',
    visualPattern: 'mildew',
    symptoms: {
      hi: 'पत्तियों के ऊपरी भाग पर पीले कोणीय धब्बे और ठीक नीचे की सतह पर सफेद-बैंगनी रुई जैसी फफूंद परत; अक्सर सफेद रतुआ के साथ दिखता है।',
      en: 'Yellow angular spots on upper leaves matched by whitish-grey downy growth underneath; often occurs alongside White Rust.',
    },
    possibleCauses: {
      hi: 'हायलोपेरनोस्पोरा पैरासिटिका (Hyaloperonospora parasitica); ठंडी सुबह की ओस व घना कोहरा।',
      en: 'Hyaloperonospora parasitica favored by prolonged dew, fog, and cool temperatures.',
    },
    preventionMethods: {
      hi: ['स्वस्थ व उपचारित बीज का प्रयोग करें', 'अतिरिक्त सिंचाई और घनी बुवाई से बचें'],
      en: ['Use clean treated seeds and avoid dense canopy', 'Avoid excessive winter irrigation'],
    },
    integratedManagement: {
      hi: 'बुवाई के बाद खेत में जल निकासी और खरपतवार नियंत्रण बनाए रखें।',
      en: 'Ensure good air circulation and weed-free fields.',
    },
    verifiedTreatmentOptions: {
      hi: 'लक्षण दिखने पर KVK विशेषज्ञ के परामर्श अनुसार पंजीकृत लेबल फफूंदनाशी का उपयोग करें।',
      en: 'Apply registered downy mildew-active label products strictly under KVK advice.',
    },
  },
  // TOMATO (4)
  {
    id: 'dis-tomato-early',
    slug: 'tomato-early-blight',
    name: { hi: 'टमाटर का अगेती झुलसा (Early Blight)', en: 'Tomato Early Blight' },
    affectedCrop: { hi: 'टमाटर (Tomato)', en: 'Tomato' },
    cropSlug: 'tomato',
    type: 'fungal',
    visualPattern: 'spot',
    symptoms: {
      hi: 'निचली पुरानी पत्तियों पर गहरे भूरे धब्बे जिनमें लक्ष्य के गोल छल्ले (Concentric rings) होते हैं और चारों ओर पीलापन आ जाता है।',
      en: 'Dark brown lesions with concentric rings ("bullseye" pattern) starting on older lower leaves, often with yellow halos.',
    },
    possibleCauses: {
      hi: 'अल्टरनेरिया सोलैनी (Alternaria solani); गर्म-नम मौसम, मिट्टी से पानी के छींटे और कमजोर पौध पोषण।',
      en: 'Alternaria solani splashed from soil debris onto lower leaves during warm, humid conditions.',
    },
    preventionMethods: {
      hi: ['मल्चिंग (Mulching) व सहारा (Staking) दें ताकि निचली पत्तियाँ मिट्टी से न छुएँ', 'ड्रिप सिंचाई अपनाएँ', 'गैर-सोलेनेसी फसल चक्र अपनाएँ'],
      en: ['Stake plants and mulch beds to prevent soil splash', 'Prefer drip irrigation over overhead watering', 'Rotate away from potato/brinjal/chilli'],
    },
    integratedManagement: {
      hi: 'प्रारंभिक संक्रमित निचली पत्तियों को तोड़कर खेत से बाहर नष्ट करें।',
      en: 'Prune heavily infected lowest leaves carefully and maintain balanced N-K nutrition.',
    },
    verifiedTreatmentOptions: {
      hi: 'KVK की पुष्टि पर टमाटर हेतु पंजीकृत संपर्क व प्रणालीगत फफूंदनाशी लेबल एवं PHI का पालन करते हुए उपयोग करें।',
      en: 'Use registered contact/systemic fungicides labeled for tomato per KVK guidance while observing PHI.',
    },
  },
  {
    id: 'dis-tomato-late',
    slug: 'tomato-late-blight',
    name: { hi: 'टमाटर का पछेती झुलसा (Late Blight)', en: 'Tomato Late Blight' },
    affectedCrop: { hi: 'टमाटर (Tomato)', en: 'Tomato' },
    cropSlug: 'tomato',
    type: 'fungal',
    visualPattern: 'blight',
    symptoms: {
      hi: 'पत्तियों पर तेजी से फैलने वाले जलीय (Water-soaked) हरे-काले धब्बे जिनके नीचे सुबह सफेद फफूंद का किनारा दिखता है; तने काले और फल सख्त भूरे होकर सड़ते हैं।',
      en: 'Rapidly expanding water-soaked dark blotches on leaves with white downy margins beneath during humid mornings; dark stem lesions and firm brown fruit rot.',
    },
    possibleCauses: {
      hi: 'फाइटोफ्थोरा इन्फेस्टैंस (Phytophthora infestans); ठंडा, बादल वाला व लगातार बारिश/कोहरे वाला मौसम।',
      en: 'Phytophthora infestans oomycete spreading explosively in cool, wet, foggy weather.',
    },
    preventionMethods: {
      hi: ['सहनशील संकर किस्में चुनें', 'कोहरे/बारिश के मौसम में नियमित निगरानी करें', 'खेत में पानी न रुकने दें'],
      en: ['Select tolerant hybrids', 'Inspect daily during cloudy, misty weather', 'Ensure brisk field drainage'],
    },
    integratedManagement: {
      hi: 'पड़ोसी आलू के खेतों से संक्रमण आ सकता है—नर्सरी स्वस्थ रखें और संदिग्ध पौधे तुरंत हटाएँ।',
      en: 'Monitor nearby potato fields, maintain airy staking, and rogue early foci.',
    },
    verifiedTreatmentOptions: {
      hi: 'मौसम चेतावनी और प्रारंभिक लक्षण पर KVK द्वारा अनुमोदित ओमीसीट फफूंदनाशी का समय पर उपयोग करें।',
      en: 'On weather alerts or first lesion detection, consult KVK for registered oomycete fungicides per label PHI.',
    },
  },
  {
    id: 'dis-tomato-curl',
    slug: 'tomato-leaf-curl',
    name: { hi: 'टमाटर का पर्ण कुंचन विषाणु (Tomato Leaf Curl Virus)', en: 'Tomato Leaf Curl Virus (ToLCV)' },
    affectedCrop: { hi: 'टमाटर (Tomato)', en: 'Tomato' },
    cropSlug: 'tomato',
    type: 'viral',
    visualPattern: 'curl',
    symptoms: {
      hi: 'नई पत्तियाँ छोटी रहकर ऊपर या नीचे की ओर मुड़ जाती हैं, किनारे पीले हो जाते हैं, पौधा झाड़ीनुमा व बौना दिखता है तथा फल बहुत कम लगते हैं।',
      en: 'Severe upward/downward curling and puckering of small young leaves with yellow margins, stunted bushy plants, and drastic drop in fruit set.',
    },
    possibleCauses: {
      hi: 'बेगोमोवायरस (Begomovirus), जो सफेद मक्खी (Whitefly - Bemisia tabaci) द्वारा एक पौधे से दूसरे पौधे में फैलता है।',
      en: 'Begomovirus transmitted persistently by the whitefly vector (Bemisia tabaci).',
    },
    preventionMethods: {
      hi: ['विषाणु-सहिष्णु (ToLCV tolerant) किस्में लगाएँ', 'नर्सरी को 40-मेष कीट-रोधी जाली (Insect-proof net) में उगाएँ', 'खेत के चारों ओर मक्का/ज्वार की बॉर्डर फसल लगाएँ'],
      en: ['Choose ToLCV-tolerant varieties', 'Raise nursery under 40-mesh insect-proof net', 'Plant barrier rows (maize/sorghum) and install yellow sticky traps'],
    },
    integratedManagement: {
      hi: 'विषाणु का कोई सीधा इलाज नहीं है—रोपाई के 45 दिन तक सफेद मक्खी नियंत्रण और प्रारंभिक रोगी पौधों को उखाड़ना सबसे जरूरी है।',
      en: 'No chemical cures the virus itself; rogue infected plants early and manage whiteflies using sticky traps and IPM.',
    },
    verifiedTreatmentOptions: {
      hi: 'नीम आधारित छिड़काव व आवश्यकता पड़ने पर KVK सलाह अनुसार लेबल-स्वीकृत सफेद मक्खी नियंत्रण अपनाएँ।',
      en: 'Use neem-based IPM sprays and KVK-recommended label vector management only when thresholds are reached.',
    },
  },
  {
    id: 'dis-tomato-rot',
    slug: 'tomato-fruit-rot',
    name: { hi: 'टमाटर का फल सड़न (Fruit Rot / Buckeye Rot)', en: 'Tomato Fruit Rot' },
    affectedCrop: { hi: 'टमाटर (Tomato)', en: 'Tomato' },
    cropSlug: 'tomato',
    type: 'fungal',
    visualPattern: 'rot',
    symptoms: {
      hi: 'मिट्टी के पास लगे फलों पर भूरे, जल-सिक्त धब्बे जो बाद में छल्लों जैसे फैलकर पूरे फल को सड़ा देते हैं।',
      en: 'Greyish-brown water-soaked spots on fruits near the soil surface, expanding in concentric rings (Buckeye rot) and causing soft decay.',
    },
    possibleCauses: {
      hi: 'फाइटोफ्थोरा या अन्य मृदा-जनित फफूंद; बारिश के छींटे और जमीन से सटे हुए फल।',
      en: 'Soil-borne Phytophthora/fungal pathogens splashed onto low-hanging fruits during rain or furrow irrigation.',
    },
    preventionMethods: {
      hi: ['बांस व तार से पौधों को ऊँचा सहारा (Staking) दें', 'नीचे की जमीन पर प्लास्टिक या पुआल मल्चिंग करें', 'सड़े फलों को इकट्ठा कर खेत से दूर दबा दें'],
      en: ['Stake plants off the ground', 'Use straw or polythene mulching', 'Collect and bury rotten fruits away from field'],
    },
    integratedManagement: {
      hi: 'खेत में जल निकासी और ट्राइकोडर्मा आधारित मिट्टी प्रबंधन अपनाएँ।',
      en: 'Maintain raised beds for drainage and avoid water stagnation.',
    },
    verifiedTreatmentOptions: {
      hi: 'बारिश में KVK की सलाह अनुसार टमाटर के लेबल-स्वीकृत सुरक्षात्मक फफूंदनाशी व PHI का ध्यान रखें।',
      en: 'During wet spells, consult KVK for labeled protective sprays observing vegetable PHI.',
    },
  },
  // CHILLI (3)
  {
    id: 'dis-chilli-curl',
    slug: 'chilli-leaf-curl',
    name: { hi: 'मिर्च का मुरदा / पर्ण कुंचन रोग (Chilli Leaf Curl)', en: 'Chilli Leaf Curl (Murda Complex)' },
    affectedCrop: { hi: 'मिर्च (Chilli)', en: 'Chilli' },
    cropSlug: 'chilli',
    type: 'viral',
    visualPattern: 'curl',
    symptoms: {
      hi: 'पत्तियाँ नाव जैसी ऊपर मुड़ती हैं (थ्रिप्स) या नीचे की ओर मुड़कर छोटी, मोटी व पीली हो जाती हैं (माइट्स व विषाणु); फूल व फल झड़ जाते हैं।',
      en: 'Upward boat-shaped leaf curling (thrips), downward curling (mites), or severe puckered, stunted yellow shoots (ChiLCV virus transmitted by whiteflies).',
    },
    possibleCauses: {
      hi: 'थ्रिप्स, पीली मकड़ी (Mites) और सफेद मक्खी द्वारा फैलने वाला मिर्च लीफ कर्ल वायरस (ChiLCV) का संयुक्त प्रभाव।',
      en: 'Complex of Thrips, Yellow Mites, and Begomovirus spread by Whitefly vectors.',
    },
    preventionMethods: {
      hi: ['सहनशील किस्में व कीट-जाली वाली स्वस्थ नर्सरी', 'नीले व पीले चिपचिपे जाल (Sticky traps) लगाएँ', 'संक्रमित शुरुआती पौधे हटाएँ'],
      en: ['Use tolerant cultivars and net-protected nurseries', 'Install blue (thrips) and yellow (whitefly) sticky traps', 'Rogue severely virus-infected plants early'],
    },
    integratedManagement: {
      hi: 'पहले जांच करें कि समस्या थ्रिप्स की है, मकड़ी (Mite) की या वायरस की—क्योंकि तीनों का प्रबंधन अलग होता है।',
      en: 'Distinguish thrips vs. mite vs. viral curl via hand-lens/KVK inspection before selecting any control.',
    },
    verifiedTreatmentOptions: {
      hi: 'नीम का तेल व कीट पहचान के आधार पर KVK निर्देशित लेबल-स्वीकृत कीटनाशी या मकड़ीनाशी का रोटेशन में प्रयोग करें।',
      en: 'Use neem-based sprays and KVK-verified label insecticides/acaricides targeted strictly to the confirmed pest.',
    },
  },
  {
    id: 'dis-chilli-anthracnose',
    slug: 'chilli-anthracnose',
    name: { hi: 'मिर्च का एन्थ्रेक्नोज / फल सड़न व डाईबैक (Anthracnose)', en: 'Chilli Anthracnose (Dieback & Fruit Rot)' },
    affectedCrop: { hi: 'मिर्च (Chilli)', en: 'Chilli' },
    cropSlug: 'chilli',
    type: 'fungal',
    visualPattern: 'anthracnose',
    symptoms: {
      hi: 'पकी या हरी मिर्च पर धँसे हुए गोल काले-भूरे धब्बे जिनमें केंद्र में गुलाबी/काले बिंदुओं के छल्ले दिखते हैं; टहनियाँ ऊपर से नीचे की ओर सूखती हैं (Dieback)।',
      en: 'Sunken circular necrotic spots on pods with concentric rings of black/salmon spore masses; twigs die back from the tip downward.',
    },
    possibleCauses: {
      hi: 'कोलेटोट्रिकम (Colletotrichum) फफूंद; बीज-जनित एवं बारिश के छींटों तथा उच्च आर्द्रता में तेजी से फैलता है।',
      en: 'Colletotrichum spp. carried on seed/debris and spread by warm, humid rain splashes.',
    },
    preventionMethods: {
      hi: ['रोगमुक्त बीज का बीज उपचार करें', 'सूखी व सड़ी टहनियाँ काटकर नष्ट करें', 'फल लगने पर पानी का ठहराव न होने दें'],
      en: ['Use clean, treated seed', 'Prune infected dieback twigs and remove affected fruits', 'Avoid waterlogging and overhead irrigation'],
    },
    integratedManagement: {
      hi: 'फसल चक्र अपनाएँ और कटाई के बाद फसल अवशेष नष्ट करें।',
      en: 'Follow 2–3 year rotation away from solanaceous crops and sanitize field debris.',
    },
    verifiedTreatmentOptions: {
      hi: 'शुरुआती लक्षणों पर KVK सलाह से मिर्च में लेबल-अनुमोदित फफूंदनाशी का छिड़काव प्रतीक्षा अवधि (PHI) मानकर करें।',
      en: 'Apply CIB&RC labeled fungicides under KVK advisory observing strict pre-harvest intervals.',
    },
  },
  {
    id: 'dis-chilli-damping',
    slug: 'chilli-damping-off',
    name: { hi: 'मिर्च नर्सरी का आर्द्र गलन (Damping Off)', en: 'Chilli Nursery Damping Off' },
    affectedCrop: { hi: 'मिर्च (Chilli)', en: 'Chilli' },
    cropSlug: 'chilli',
    type: 'fungal',
    visualPattern: 'damping',
    symptoms: {
      hi: 'नर्सरी में नन्हे पौधों का तना जमीन की सतह के पास पानी से भीगा, पतला और सड़ा हुआ होकर अचानक गिर जाता है।',
      en: 'Young nursery seedlings develop water-soaked constriction at the collar near the soil line and topple over suddenly in patches.',
    },
    possibleCauses: {
      hi: 'पाइथियम (Pythium) व राइज़ोक्टोनिया फफूंद; अधिक पानी, जल निकासी की कमी और घनी बुवाई।',
      en: 'Pythium / Rhizoctonia fungi favored by overwatering, poor drainage, and overcrowded nursery beds.',
    },
    preventionMethods: {
      hi: ['ऊँची उठी क्यारियाँ (Raised nursery beds) या प्रो-ट्रे में कोकोपीट का उपयोग करें', 'संतुलित सिंचाई और सुबह पानी दें', 'ट्राइकोडर्मा या अनुमोदित बीज उपचार करें'],
      en: ['Use raised beds or sterilized cocopeat pro-trays', 'Avoid overwatering and water in morning hours', 'Treat seeds and nursery media with Trichoderma or registered dressings'],
    },
    integratedManagement: {
      hi: 'क्यारी में धूप व हवा का उचित संचार रखें और अधिक नाइट्रोजन खाद न डालें।',
      en: 'Ensure well-drained, sunny, uncrowded nurseries.',
    },
    verifiedTreatmentOptions: {
      hi: 'प्रारंभिक प्रकोप होने पर KVK निर्देशित सुरक्षित ड्रेंचिंग (Soil drench) अपनाएँ।',
      en: 'Consult KVK for safe nursery drenching options strictly per registered label.',
    },
  },
  // MAIZE (3)
  {
    id: 'dis-maize-faw',
    slug: 'maize-fall-armyworm',
    name: { hi: 'मक्का का फॉल आर्मीवर्म (Fall Armyworm)', en: 'Maize Fall Armyworm (Spodoptera frugiperda)' },
    affectedCrop: { hi: 'मक्का (Maize)', en: 'Maize' },
    cropSlug: 'maize',
    type: 'pest',
    visualPattern: 'armyworm',
    symptoms: {
      hi: 'नयी पत्तियों पर पारदर्शी खिड़की जैसे खुरचे निशान, पोंगी (Whorl) में बड़े गोल छेद और लकड़ी के बुरादे जैसी ताजी विष्ठा (Frass); इल्ली के सिर पर उल्टा "Y" और पीछे 4 काले बिंदु होते हैं।',
      en: 'Window-pane scraping on young leaves, ragged holes in the whorl filled with sawdust-like frass; larva shows an inverted "Y" on the head and 4 square spots on the 8th abdominal segment.',
    },
    possibleCauses: {
      hi: 'स्पोडोप्टेरा फ्रूगीपर्डा (Spodoptera frugiperda) कीट का प्रकोप; विशेषकर असमान बुवाई वाले क्षेत्रों व सूखे अंतराल में।',
      en: 'Migratory moth pest thriving in staggered plantings and warm dry spells.',
    },
    preventionMethods: {
      hi: ['एक क्षेत्र में एक साथ समय पर बुवाई करें', 'खेत में फेरोमोन ट्रैप (4–5/एकड़) व पक्षी बैठने के खूँटे (Bird perches) लगाएँ', 'अंतःफसल के रूप में दलहन (मूँग/उड़द) लगाएँ'],
      en: ['Synchronize sowing across the village', 'Install pheromone traps and bird perches', 'Intercrop maize with pulses to encourage natural enemies'],
    },
    integratedManagement: {
      hi: 'ICAR-IIMR IPM सलाह: अंडे के गुच्छे हाथ से नष्ट करें; प्रारंभिक अवस्था में नीम (एज़ाडिरैक्टिन) या मेटाराइजियम/ब्यूवेरिया का पोंगी में प्रयोग करें।',
      en: 'Follow ICAR-IIMR IPM: crush egg masses, spray neem formulations at early window-pane stage, and deploy biological agents.',
    },
    verifiedTreatmentOptions: {
      hi: 'आर्थिक क्षति स्तर पार होने पर KVK से पूछकर मक्का के लिए लेबल-अनुमोदित इमामेक्टिन बेंजोएट या क्लोरेंट्रानिलिप्रोल का पोंगी में लक्ष्यित उपयोग करें।',
      en: 'When threshold is exceeded, consult KVK for registered whorl-targeted maize label insecticides.',
    },
  },
  {
    id: 'dis-maize-tlb',
    slug: 'maize-turcicum-leaf-blight',
    name: { hi: 'मक्का का टर्सिकम पत्ता झुलसा (Turcicum Leaf Blight)', en: 'Maize Turcicum Leaf Blight (TLB)' },
    affectedCrop: { hi: 'मक्का (Maize)', en: 'Maize' },
    cropSlug: 'maize',
    type: 'fungal',
    visualPattern: 'blight',
    symptoms: {
      hi: 'निचली पत्तियों पर लंबे सिगार या नाव के आकार के हरे-भूरे (Grey-green to tan) 2.5–15 सेमी लंबे धब्बे, जो बाद में आपस में मिलकर पत्ती सुखा देते हैं।',
      en: 'Long elliptical, cigar-shaped greyish-green to tan lesions (2.5–15 cm) starting on lower leaves and coalescing to blight foliage.',
    },
    possibleCauses: {
      hi: 'एक्ससेरोहिलम टर्सिकम (Exserohilum turcicum); ठंडी, नम एवं भारी ओस वाली परिस्थितियाँ।',
      en: 'Exserohilum turcicum favored by moderate temperatures, heavy dew, and humid conditions.',
    },
    preventionMethods: {
      hi: ['TLB सहनशील संकर किस्में चुनें', 'रोगग्रस्त फसल अवशेष गहरी जुताई कर मिट्टी में दबाएँ', 'संतुलित उर्वरक प्रबंधन करें'],
      en: ['Choose TLB-tolerant hybrids', 'Plough under infected residues and rotate crops', 'Maintain balanced NPK nutrition'],
    },
    integratedManagement: {
      hi: 'समय पर बुवाई और अधिक घनी आबादी से बचकर पत्तियों को सूखा रखने में मदद करें।',
      en: 'Maintain recommended plant density for good airflow.',
    },
    verifiedTreatmentOptions: {
      hi: 'फूल आने के समय ऊपरी पत्तियाँ प्रभावित होने लगें तो KVK मार्गदर्शन में मक्का-लेबल फफूंदनाशी का उपयोग करें।',
      en: 'Consult KVK if upper ear-leaf blight threatens early during silking for registered label treatments.',
    },
  },
  {
    id: 'dis-maize-downy',
    slug: 'maize-downy-mildew',
    name: { hi: 'मक्का का मृदुरोमिल आसिता (Downy Mildew)', en: 'Maize Downy Mildew' },
    affectedCrop: { hi: 'मक्का (Maize)', en: 'Maize' },
    cropSlug: 'maize',
    type: 'fungal',
    visualPattern: 'mildew',
    symptoms: {
      hi: 'पत्तियों के आधार से ऊपर तक हल्की पीली-सफेद लंबी धारियाँ (Chlorotic streaks), सुबह पत्तियों के नीचे सफेद चूर्ण जैसी परत और मंजरियों का पत्तियों जैसा विकृत होना (Crazy top)।',
      en: 'Pale yellow-white chlorotic streaks originating from leaf base, white downy fungal growth on undersides in humid mornings, and malformed leafy tassels ("Crazy top").',
    },
    possibleCauses: {
      hi: 'पेरोनोस्क्लेरोस्पोरा (Peronosclerospora) प्रजातियाँ; जलभराव, उच्च आर्द्रता और बिना उपचारित बीज।',
      en: 'Peronosclerospora oomycetes spreading in warm humid weather, waterlogged pockets, and untreated seeds.',
    },
    preventionMethods: {
      hi: ['सहनशील किस्मों का चयन करें', 'बुवाई पूर्व अनुमोदित बीज उपचार अवश्य करें', 'संक्रमित पौधों को शुरुआती अवस्था में उखाड़कर नष्ट करें'],
      en: ['Plant resistant hybrids', 'Mandatory pre-sowing seed treatment where endemic', 'Rogue infected seedlings early'],
    },
    integratedManagement: {
      hi: 'खेत में जल निकासी सुधारें और मक्का के पास जंगली घास खरपतवार (जैसे कांस) न उगने दें।',
      en: 'Improve drainage and eliminate collateral wild grass hosts near fields.',
    },
    verifiedTreatmentOptions: {
      hi: 'रोग नियंत्रण हेतु KVK द्वारा सुझाए गए बीज उपचार एवं प्रारंभिक सुरक्षात्मक उपायों का पालन करें।',
      en: 'Rely on KVK-advised labeled seed treatment and early roguing.',
    },
  },
  {
    id: 'dis-pest-aphids',
    slug: 'aphids',
    name: { hi: 'माहू / चेंपा (Aphids)', en: 'Aphids (Chempa / Mahu)' },
    affectedCrop: { hi: 'सरसों, गेहूँ, कपास, चना, टमाटर, मिर्च व सब्जियाँ', en: 'Mustard, Wheat, Cotton, Chickpea, Tomato, Chilli & Vegetables' },
    cropSlug: 'mustard',
    type: 'pest',
    visualPattern: 'curl',
    symptoms: {
      hi: 'कोमल तनों, पत्तियों की निचली सतह और फूलों के गुच्छों पर हरे, पीले या काले छोटे कीटों के झुंड रस चूसते हैं; चिपचिपा मधुस्राव (Honeydew) व काली कालिख (Sooty mold) तथा पत्तियों का मुड़ना दिखता है।',
      en: 'Dense colonies of small green, yellow, or black soft-bodied insects sucking sap on tender shoots, leaf undersides, and flower racemes; causes leaf curling, sticky honeydew, and black sooty mold.',
    },
    possibleCauses: {
      hi: 'लिपैफिस एरिसिमी, एफिस गॉसिपी व माइजस पर्सिकी; पछेती बुवाई, बदली व ठंडी हवाएँ तथा अतिरिक्त नाइट्रोजन खाद।',
      en: 'Lipaphis erysimi, Aphis gossypii, and Myzus persicae thriving during late sowings, cloudy cool weather, and excessive nitrogen.',
    },
    preventionMethods: {
      hi: ['समय पर बुवाई करें (जैसे सरसों अक्टूबर में)', 'पीले चिपचिपे ट्रैप (Yellow sticky traps) लगाएँ', 'लेडीबर्ड बीटल व सिरफिड मक्खी जैसे मित्र कीटों की रक्षा करें'],
      en: ['Sow timely (avoid late mustard planting)', 'Install yellow sticky traps around field edges', 'Preserve natural predators like ladybird beetles and lacewings'],
    },
    integratedManagement: {
      hi: 'शुरुआती प्रकोप केवल खेत के किनारों पर हो तो प्रभावित टहनियाँ तोड़कर नष्ट करें; संतुलित यूरिया का उपयोग करें।',
      en: 'Clip border-row infested twigs early before spread; apply balanced N fertilization.',
    },
    verifiedTreatmentOptions: {
      hi: 'आर्थिक क्षति स्तर (ETL) पार होने पर नीम तेल/एज़ाडिरैक्टिन या KVK द्वारा अनुशंसित फसल-लेबल प्रणालीगत कीटनाशी का सुरक्षित प्रयोग करें।',
      en: 'Deploy neem-based IPM sprays early; only above ETL apply KVK-recommended crop-labeled systemic insecticides.',
    },
  },
  {
    id: 'dis-pest-whiteflies',
    slug: 'whiteflies',
    name: { hi: 'सफेद मक्खी (Whiteflies — Bemisia tabaci)', en: 'Whiteflies (Bemisia tabaci)' },
    affectedCrop: { hi: 'कपास, टमाटर, मिर्च, भिंडी, सोयाबीन, मूँग व बैंगन', en: 'Cotton, Tomato, Chilli, Okra, Soybean, Moong & Brinjal' },
    cropSlug: 'tomato',
    type: 'pest',
    visualPattern: 'curl',
    symptoms: {
      hi: 'पत्तियों के नीचे छोटे सफेद पंख वाले कीट जो पौधा हिलाने पर उड़ते हैं; पत्तियाँ पीली पड़कर मुड़ती हैं तथा लीफ कर्ल और पीला मोज़ेक वायरस तेजी से फैलता है।',
      en: 'Tiny white winged flies on leaf undersides scattering when foliage is disturbed; causes sap depletion, sooty mold, and rapid spread of Leaf Curl & Yellow Mosaic viruses.',
    },
    possibleCauses: {
      hi: 'बेमिसिया टैबेसी (Bemisia tabaci); गर्म व शुष्क मौसम, सिंथेटिक पायरेथ्रॉयड का बार-बार छिड़काव और आसपास खरपतवार।',
      en: 'Hot dry spells, repeated pyrethroid sprays triggering resurgence, and alternate weed hosts.',
    },
    preventionMethods: {
      hi: ['वायरस सहनशील किस्में व कीट-जाली नर्सरी अपनाएँ', 'पीले चिपचिपे कार्ड (Yellow sticky traps) लगाएँ', 'खेत के पास गाजरघास व मकोय जैसे खरपतवार नष्ट करें'],
      en: ['Use tolerant hybrids and insect-net nurseries', 'Deploy yellow sticky traps (6–8/acre)', 'Keep bunds clean of alternate host weeds'],
    },
    integratedManagement: {
      hi: 'प्रारंभिक अवस्था में नीम अर्क/एज़ाडिरैक्टिन या वर्टिसिलियम/ब्यूवेरिया जैविक छिड़काव को प्राथमिकता दें।',
      en: 'Prioritize neem azadirachtin and entomopathogenic Verticillium/Beauveria before chemical sprays.',
    },
    verifiedTreatmentOptions: {
      hi: 'गंभीर प्रकोप पर ही KVK सलाह से फसल-विशिष्ट अनुमोदित IGR या रस-चूसक कीटनाशी रोटेशन में उपयोग करें।',
      en: 'Under severe infestation above ETL, follow KVK advice on rotating registered IGRs or label insecticides.',
    },
  },
  {
    id: 'dis-pest-stemborer',
    slug: 'stem-borer',
    name: { hi: 'तना छेदक कीट (Stem Borer)', en: 'Stem Borer (Paddy, Maize & Sugarcane)' },
    affectedCrop: { hi: 'धान, गन्ना, मक्का एवं ज्वार', en: 'Paddy, Sugarcane, Maize & Sorghum' },
    cropSlug: 'rice',
    type: 'pest',
    visualPattern: 'armyworm',
    symptoms: {
      hi: 'वानस्पतिक अवस्था में बीच की गाभा/गोभ सूखकर आसानी से खिंच जाती है (Dead Heart); धान में बाली निकलने पर सफेद खाली बाली (White Ear) दिखती है।',
      en: 'Central shoot dries up cleanly ("Dead Heart") during vegetative stage; panicles emerge white and empty ("White Ear") at reproductive stage in paddy.',
    },
    possibleCauses: {
      hi: 'सिर्पोफैगा इन्सर्टुलस (धान पीला तना छेदक) व काइलो पार्टेलस (मक्का/गन्ना); ठूँठों में जीवित सुंडियाँ व उच्च नाइट्रोजन।',
      en: 'Scirpophaga incertulas / Chilo spp. surviving in crop stubbles and multiplying under lush nitrogen canopies.',
    },
    preventionMethods: {
      hi: ['धान में रोपाई से पहले पौध की ऊपर की नोक (अंडा समूह सहित) हल्की काटकर रोपें', 'फेरोमोन ट्रैप लगाएँ व कटाई के बाद ठूँठ नष्ट करें', 'नाइट्रोजन का संतुलित प्रयोग करें'],
      en: ['Clip seedling leaf tips carrying egg masses before paddy transplanting', 'Use pheromone traps and plough under stubbles after harvest', 'Avoid excess urea'],
    },
    integratedManagement: {
      hi: 'अंडा परजीवी ट्राइकोग्रामा कार्ड (Trichocards) छोड़ना और मेड़ों पर पक्षी बैठने के खूँटे लगाना प्रभावी IPM है।',
      en: 'Release Trichogramma egg parasitoids and erect bird perches as proven IPM practices.',
    },
    verifiedTreatmentOptions: {
      hi: 'आर्थिक क्षति सीमा (जैसे 5% डेड हार्ट) पार होने पर KVK की पुष्टि अनुसार फसल-लेबल कीटनाशी प्रयोग करें।',
      en: 'Apply crop-labeled insecticides only when ETL is breached, strictly under KVK guidance.',
    },
  },
  {
    id: 'dis-pest-termites',
    slug: 'termites',
    name: { hi: 'दीमक (Termites / White Ants)', en: 'Termites (Soil & Root Pest)' },
    affectedCrop: { hi: 'गेहूँ, गन्ना, मूँगफली, चना, मक्का व फल वृक्ष', en: 'Wheat, Sugarcane, Groundnut, Chickpea, Maize & Orchards' },
    cropSlug: 'wheat',
    type: 'pest',
    visualPattern: 'rot',
    symptoms: {
      hi: 'पौधे अचानक सूखकर मुरझाते हैं और हल्का खींचने पर बिना जड़ के ऊपर आ जाते हैं; तने या गन्ने के टुकड़ों के अंदर मिट्टी भरी खोखली सुरंगें दिखती हैं।',
      en: 'Patches of plants wilt and pull out easily showing hollow soil-packed stems/roots; mud galleries visible on bark and sugarcane setts.',
    },
    possibleCauses: {
      hi: 'ओडोन्टोटर्मीस व माइक्रोटर्मीस प्रजातियाँ; हल्की रेतीली कम-नमी मिट्टी और अधकच्ची (बिना सड़ी) गोबर खाद का प्रयोग।',
      en: 'Odontotermes / Microtermes thriving in dry sandy loams and fields with undecomposed manure or crop wood debris.',
    },
    preventionMethods: {
      hi: ['सदैव पूरी तरह सड़ी हुई गोबर खाद ही खेत में डालें', 'गहरी ग्रीष्मकालीन जुताई करें और दीमक की बांबी नष्ट करें', 'बारानी व रेतीली जमीन में समय पर हल्की सिंचाई दें'],
      en: ['Apply ONLY well-decomposed manure (never raw fresh dung)', 'Practice deep summer ploughing and destroy nearby mounds', 'Ensure timely irrigation in sandy soils'],
    },
    integratedManagement: {
      hi: 'नीम खली का मिट्टी में समावेश और मेटाराइजियम एनिसोप्लिए जैसे जैव-कारक दीमक दबाव घटाने में मददगार हैं।',
      en: 'Incorporate Neem Cake and Metarhizium anisopliae biological formulations where suitable.',
    },
    verifiedTreatmentOptions: {
      hi: 'दीमक प्रवण खेतों में बुवाई पूर्व KVK द्वारा अनुशंसित पंजीकृत बीज उपचार अथवा अनुमोदित मिट्टी प्रबंधन का पालन करें।',
      en: 'In endemic belts, follow KVK advice on registered pre-sowing seed dressings or labeled soil management.',
    },
  },
];

export const DEFAULT_ORGANIC_TOPICS: OrganicTopic[] = [
  {
    id: 'org-intro',
    slug: 'organic-farming-introduction',
    title: { hi: 'जैविक खेती परिचय एवं सिद्धांत (Organic Farming Introduction)', en: 'Introduction & Principles of Organic Farming' },
    summary: {
      hi: 'सिंथेटिक रसायनों पर निर्भरता कम कर जीवंत मिट्टी, प्राकृतिक पोषण चक्र, फसल विविधता और जैविक सुरक्षा द्वारा टिकाऊ कृषि प्रणाली।',
      en: 'Ecological farming system minimizing synthetic inputs in favor of living soil biology, natural nutrient cycling, and biodiversity.',
    },
    preparationMethod: {
      hi: [
        'पहले वर्ष से ही एक साथ रासायनिक खाद बंद करने के बजाय चरणबद्ध बदलाव (Conversion period 2–3 वर्ष) अपनाएँ।',
        'खेत के चारों ओर जैविक बाड़ (Trap/border crops), कम्पोस्ट इकाई और गोवंश आधारित घोल तैयार करने की व्यवस्था करें।',
        'फसल चक्र, हरी खाद, जीवामृत व प्रमाणित जैविक बीजों को प्राथमिकता दें।',
      ],
      en: [
        'Adopt a planned 2–3 year soil-rebuilding transition rather than abrupt nutrient cutoff.',
        'Establish on-farm composting pits, liquid manure drums, and biodiversity border strips.',
        'Integrate crop rotation, green manures, biofertilizers, and botanical pest deterrence.',
      ],
    },
    appropriateUses: {
      hi: 'उच्च मूल्य सब्जियाँ, मसाले, दलहन, बासमती धान व घरेलू/निर्यात जैविक बाजार के लिए आदर्श।',
      en: 'Ideal for high-value spices, pulses, vegetables, aromatic rice, and soil-restoration farms.',
    },
    limitations: {
      hi: 'प्रारंभिक रूपांतरण के पहले 1–2 वर्षों में उपज थोड़ी कम रह सकती है; प्रमाणन (NPOP / PGS-India) हेतु रिकॉर्ड रखना आवश्यक है।',
      en: 'Yields may dip slightly during the initial 1–2 conversion years; certification (PGS-India / NPOP) requires clean records.',
    },
  },
  {
    id: 'org-soil',
    slug: 'organic-soil-management',
    title: { hi: 'जैविक मृदा प्रबंधन (Organic Soil Management)', en: 'Organic Soil Management' },
    summary: {
      hi: 'रासायनिक निर्भरता घटाकर जीवांश कार्बन, मिट्टी के सूक्ष्मजीवों और प्राकृतिक उर्वरता का निर्माण करना।',
      en: 'Building soil organic carbon, beneficial microbial diversity, and physical tilth naturally.',
    },
    preparationMethod: {
      hi: [
        'हर 2–3 वर्ष में मिट्टी की जांच (Soil Health Card) कराएँ।',
        'खेत की तैयारी में अच्छी तरह सड़ी गोबर खाद या कम्पोस्ट मिलाएँ।',
        'फसल अवशेष जलाने के बजाय मल्चिंग या मिट्टी में मिलाने की पद्धति अपनाएँ।',
      ],
      en: [
        'Start with a baseline soil test (Soil Health Card) to know organic carbon and pH.',
        'Incorporate well-decomposed FYM or compost before each major crop.',
        'Retain crop residues as surface mulch instead of burning stubble.',
      ],
    },
    appropriateUses: {
      hi: 'सभी प्रकार की फसलों में टिकाऊ उपज क्षमता और सूखा सहनशीलता बढ़ाने के लिए उपयुक्त।',
      en: 'Beneficial across all cropping systems to boost water retention and soil structure.',
    },
    limitations: {
      hi: 'मिट्टी में जीवांश कार्बन सुधारने में 2–3 फसल चक्र का समय लगता है; तुरंत भारी कमी पूरा करने में केवल खाद धीमी होती है।',
      en: 'Organic carbon builds gradually over 2–3 seasons; bulky manures release nutrients slowly compared to soluble fertilizers.',
    },
  },
  {
    id: 'org-compost',
    slug: 'compost-preparation',
    title: { hi: 'कम्पोस्ट तैयार करने की विधि (Compost Preparation)', en: 'Compost Preparation (NADEP / Pit)' },
    summary: {
      hi: 'खेत के सूखे-हरे कचरे और गोबर को वैज्ञानिक परतदार विधि से 90–120 दिनों में उत्तम खाद में बदलना।',
      en: 'Turning farm wastes, dry leaves, and animal dung into dark, nutrient-stable humus in 90–120 days.',
    },
    preparationMethod: {
      hi: [
        'छायादार व ऊँचे स्थान पर गड्ढा या NADEP टैंक बनाएँ।',
        'सूखा कचरा (कार्बन), हरा कचरा व गोबर का घोल (नाइट्रोजन) और थोड़ी मिट्टी की परतें बारी-बारी लगाएँ।',
        'लगभग 50–60% नमी बनाए रखें और 30–40 दिन में पलटाई करें।',
      ],
      en: [
        'Select a shaded, elevated site free from waterlogging.',
        'Layer dry crop residue (carbon-rich), green biomass, and cow dung slurry (nitrogen-rich) alternately.',
        'Maintain ~50–60% moisture (squeeze test without dripping) and turn monthly for aeration.',
      ],
    },
    appropriateUses: {
      hi: 'बुवाई से 2–3 सप्ताह पहले आधार खाद के रूप में सभी फसलों में।',
      en: 'Basal incorporation 2–3 weeks before sowing for cereals, pulses, oilseeds, and vegetables.',
    },
    limitations: {
      hi: 'अधपका कम्पोस्ट डालने से दीमक, खरपतवार और नाइट्रोजन अवरोध हो सकता है।',
      en: 'Incomplete decomposition leads to weed survival, termites, and temporary nitrogen immobilization.',
    },
  },
  {
    id: 'org-vermi',
    slug: 'vermicomposting',
    title: { hi: 'वर्मीकम्पोस्टिंग / केंचुआ खाद (Vermicomposting)', en: 'Vermicomposting' },
    summary: {
      hi: 'आइसेनिया फेटिडा (Eisenia fetida) केंचुओं की मदद से 45–60 दिनों में उच्च गुणवत्ता वाली जैविक खाद तैयार करना।',
      en: 'Rapid bio-conversion of pre-rotted dung and farm waste using earthworms (Eisenia fetida) in 45–60 days.',
    },
    preparationMethod: {
      hi: [
        'कच्चे गोबर को 15–20 दिन ठंडा व आधा सड़ा होने दें ताकि गर्मी निकल जाए।',
        'छप्पर के नीचे बेड बनाकर सड़ा गोबर व कचरा डालें और ऊपर केंचुए छोड़ें।',
        'टाट की बोरी से ढककर नमी रखें और चींटियों व चूहों से बचाएँ; 45–60 दिन में ऊपर की चायपत्ती जैसी खाद छान लें।',
      ],
      en: [
        'Pre-decompose fresh cow dung for 15–20 days so thermophilic heat subsides.',
        'Prepare shaded beds, fill pre-rotted biomass, and release Eisenia fetida worms.',
        'Cover with gunny bags to keep dark & moist; harvest granular black castings after 45–60 days.',
      ],
    },
    appropriateUses: {
      hi: 'सब्जी नर्सरी, पॉलीहाउस, बागवानी, और ऊँचे मूल्य वाली सब्जियों के लिए सर्वश्रेष्ठ।',
      en: 'Ideal for vegetable nurseries, high-value horticulture, and side-dressing around roots.',
    },
    limitations: {
      hi: 'अत्यधिक गर्मी (>35°C) या जलभराव में केंचुए मर सकते हैं; छाया और नमी प्रबंधन जरूरी है।',
      en: 'Sensitive to overheating (>35°C), dryness, ants, and waterlogging.',
    },
  },
  {
    id: 'org-jeevamrit',
    slug: 'jeevamrit',
    title: { hi: 'जीवामृत निर्माण व उपयोग (Jeevamrit)', en: 'Jeevamrit Preparation & Use' },
    summary: {
      hi: 'देसी गाय के गोबर, गोमूत्र, गुड़, बेसन और सजीव मिट्टी से तैयार तरल सूक्ष्मजीव संवर्धक।',
      en: 'A fermented liquid microbial inoculant prepared from cow dung, cow urine, jaggery, pulse flour, and live topsoil.',
    },
    preparationMethod: {
      hi: [
        '200 लीटर पानी के ड्रम में 10 किग्रा ताजा देसी गाय का गोबर व 5–10 लीटर गोमूत्र मिलाएँ।',
        '2 किग्रा गुड़, 2 किग्रा दलहन का आटा (बेसन) और एक मुट्ठी पेड़/मेड़ की रसायन-मुक्त मिट्टी डालें।',
        'छाया में टाट से ढककर सुबह-शाम घड़ी की सुई की दिशा में हिलाएँ; 48–72 घंटे में उपयोग के लिए तैयार।',
      ],
      en: [
        'Mix 10 kg fresh cow dung and 5–10 L cow urine in 200 L water inside a shaded drum.',
        'Add 2 kg jaggery, 2 kg pulse flour (besan), and a handful of uncontaminated bund soil.',
        'Cover with breathable cloth, stir twice daily; ready in 48–72 hours for soil drenching.',
      ],
    },
    appropriateUses: {
      hi: 'सिंचाई के पानी के साथ हर 15–20 दिन पर मिट्टी में सूक्ष्मजीव गतिविधि बढ़ाने के लिए।',
      en: 'Applied with irrigation water or soil drench every 15–20 days to stimulate soil microbes.',
    },
    limitations: {
      hi: 'जीवामृत अपने आप में पूर्ण NPK खाद नहीं है—यह सूक्ष्मजीव संवर्धक है; इसे गोबर खाद/कम्पोस्ट और फसल चक्र के साथ उपयोग करना चाहिए। इसे 7 दिन के भीतर उपयोग कर लेना चाहिए।',
      en: 'Jeevamrit is a microbial stimulant, not a standalone bulk NPK source; pair it with compost/FYM and use within 7 days of preparation.',
    },
  },
  {
    id: 'org-beejamrit',
    slug: 'beejamrit',
    title: { hi: 'बीजामृत (Beejamrit — जैविक बीज उपचार)', en: 'Beejamrit (Natural Seed Coating)' },
    summary: {
      hi: 'बुवाई से पहले बीजों और पौध की जड़ों को प्रारंभिक मिट्टी-जनित फफूंद से सुरक्षा देने वाला पारंपरिक जैविक घोल।',
      en: 'Traditional organic seed and seedling-root treatment solution supporting healthy germination and early protection.',
    },
    preparationMethod: {
      hi: [
        '5 किग्रा देसी गाय का गोबर कपड़े में बांधकर 20 लीटर पानी में रात भर (12 घंटे) लटकाएँ।',
        'दूसरे बर्तन में 50 ग्राम बुझा चूना 1 लीटर पानी में रात भर भिगोएँ।',
        'अगली सुबह गोबर का रस निचोड़कर उसमें चूने का पानी, 5 लीटर गोमूत्र और एक मुट्ठी शुद्ध मिट्टी मिलाएँ।',
      ],
      en: [
        'Tie 5 kg fresh cow dung in cloth and suspend in 20 L water overnight (12 hours).',
        'Separately soak 50 g slaked lime in 1 L water overnight.',
        'Squeeze dung extract, mix lime water, 5 L cow urine, and a handful of clean soil.',
      ],
    },
    appropriateUses: {
      hi: 'बीज पर हल्का लेप कर छाया में सुखाने के बाद तुरंत बुवाई या रोपाई से पहले जड़ डुबोने में।',
      en: 'Coat seeds gently, shade-dry before sowing, or dip seedling roots prior to transplanting.',
    },
    limitations: {
      hi: 'अत्यधिक गंभीर बीज-जनित रोगों (जैसे अनावृत कंडुआ) में प्रमाणित रोगमुक्त बीज आवश्यक है।',
      en: 'Does not replace certified disease-free seed against severe internal seed-borne smuts.',
    },
  },
  {
    id: 'org-biofert',
    slug: 'biofertilizers-organic',
    title: { hi: 'जैविक खेती में जैव-उर्वरक (Biofertilizers)', en: 'Biofertilizers in Organic Systems' },
    summary: {
      hi: 'राइजोबियम, एजोटोबैक्टर, एजोस्पिरिलम, PSB और KMB के माध्यम से प्राकृतिक पोषक तत्व उपलब्ध कराना।',
      en: 'Harnessing Rhizobium, Azotobacter, Azospirillum, PSB, and KMB to unlock soil nutrients.',
    },
    preparationMethod: {
      hi: [
        'फसल के अनुसार सही कल्चर चुनें (दलहन: राइजोबियम; अनाज/सब्जी: एजोटोबैक्टर/PSB)।',
        'ठंडे गुड़ घोल में मिलाकर बीज उपचार करें या 25 किग्रा सड़ी खाद में मिलाकर खेत में बिखेरें।',
      ],
      en: [
        'Select crop-matched strains (Rhizobium for pulses; Azotobacter/PSB for cereals & vegetables).',
        'Apply via cool jaggery seed slurry or broadcast blended into moist compost.',
      ],
    },
    appropriateUses: {
      hi: 'रासायनिक खाद की लागत कम करने और प्राकृतिक पोषण चक्र को मजबूत करने में।',
      en: 'Reduces synthetic fertilizer requirement and enhances root nutrient uptake.',
    },
    limitations: {
      hi: 'तेज धूप, सूखी मिट्टी या रासायनिक फफूंदनाशियों के साथ सीधे मिलाने पर जीवाणु निष्क्रिय हो जाते हैं।',
      en: 'Viability drops rapidly in hot dry soils, direct sunlight, or if mixed with chemical fungicides.',
    },
  },
  {
    id: 'org-pest',
    slug: 'natural-pest-management',
    title: { hi: 'प्राकृतिक कीट प्रबंधन (Natural Pest Management)', en: 'Natural & Biological Pest Management' },
    summary: {
      hi: 'नीमास्त्र, ब्रह्मास्त्र, दशपर्णी अर्क, फेरोमोन ट्रैप और मित्र कीट संरक्षण द्वारा कीट नियंत्रण।',
      en: 'Managing pests using botanicals (Neemastra, Dashparni), sticky/pheromone traps, and natural predators.',
    },
    preparationMethod: {
      hi: [
        'नीमास्त्र: 200 लीटर पानी में 10 किग्रा नीम की पिसी पत्तियाँ, 10 लीटर गोमूत्र व 2 किग्रा गोबर को 48 घंटे छाया में रखकर छानें।',
        'पीले व नीले चिपचिपे ट्रैप, लाइट ट्रैप और पक्षी बैठने के खूँटे खेत में लगाएँ।',
      ],
      en: [
        'Neemastra: Ferment crushed neem leaves (10 kg), cow urine (10 L), and cow dung (2 kg) in 200 L water for 48 hours and filter.',
        'Install sticky traps, pheromone lures, and bird perches for ongoing monitoring.',
      ],
    },
    appropriateUses: {
      hi: 'रस चूसक कीटों और छोटी इल्लियों की शुरुआती रोकथाम व लाभकारी कीटों की रक्षा में।',
      en: 'Preventive suppression of soft-bodied sucking pests and young caterpillars.',
    },
    limitations: {
      hi: 'अत्यधिक कीट प्रकोप (Outbreak) होने पर वानस्पतिक घोल धीमे असर करते हैं; समय पर निगरानी जरूरी है।',
      en: 'Botanical sprays act slower during severe pest outbreaks, requiring early preventive timing.',
    },
  },
  {
    id: 'org-rotation',
    slug: 'crop-rotation',
    title: { hi: 'फसल चक्र (Crop Rotation)', en: 'Scientific Crop Rotation' },
    summary: {
      hi: 'एक ही खेत में लगातार एक जैसी फसल न उगाकर अनाज के बाद दलहन या तिलहन फसल बदलकर उगाना।',
      en: 'Alternating cereals with legumes/oilseeds across seasons to break pest cycles and balance soil nutrients.',
    },
    preparationMethod: {
      hi: [
        'गहरी जड़ वाली फसल के बाद उथली जड़ वाली फसल लें (जैसे धान/मक्का के बाद चना, मसूर या सरसों)।',
        'कम से कम एक दलहनी फसल को वार्षिक चक्र में शामिल करें।',
      ],
      en: [
        'Alternate deep-rooted and shallow-rooted crops (e.g., Rice/Maize followed by Chickpea/Lentils/Mustard).',
        'Include at least one nitrogen-fixing legume crop in the annual cycle.',
      ],
    },
    appropriateUses: {
      hi: 'गेहूँ-धान फसल प्रणाली के दबाव को कम करने, उकठा रोग व खरपतवार (जैसे गेहूँसा) घटाने में।',
      en: 'Breaks persistent weed cycles (like Phalaris minor in wheat) and soil-borne wilt diseases.',
    },
    limitations: {
      hi: 'बाजार मांग, सिंचाई उपलब्धता और स्थानीय मंडी के अनुसार फसल चुनना आवश्यक है।',
      en: 'Must align with local water availability and market access.',
    },
  },
  {
    id: 'org-greenmanure',
    slug: 'green-manuring',
    title: { hi: 'हरी खाद (Green Manuring — ढैंचा व सनई)', en: 'Green Manuring (Dhaincha & Sunnhemp)' },
    summary: {
      hi: 'मुख्य फसल से पहले ढैंचा या सनई उगाकर 40–45 दिन में मिट्टी में पलटना जिससे भारी मात्रा में जीवांश व नाइट्रोजन मिलता है।',
      en: 'Growing fast legume crops (Dhaincha / Sunnhemp) and ploughing them in at 40–45 days before flowering.',
    },
    preparationMethod: {
      hi: [
        'रबी कटाई के बाद अप्रैल–मई में ढैंचा (Sesbania) या सनई की बुवाई करें।',
        'बुवाई के 40–45 दिन बाद (फूल आने से पहले) रोटावेटर या मिट्टी पलट हल से खेत में दबाकर हल्की सिंचाई दें।',
        'सड़ने के 7–10 दिन बाद धान की रोपाई करें।',
      ],
      en: [
        'Sow Dhaincha or Sunnhemp in April–May after Rabi harvest if summer water is available.',
        'Plough down lush plants at 40–45 days (before stems turn woody) and allow 7–10 days to decompose before transplanting rice.',
      ],
    },
    appropriateUses: {
      hi: 'धान-गेहूँ प्रणाली व क्षारीय/लवणीय (Usar) मिट्टी सुधार के लिए अत्यंत लाभदायक।',
      en: 'Exceptional for Rice-Wheat belts and reclaiming sodic/alkaline soils.',
    },
    limitations: {
      hi: 'ग्रीष्मकाल में बुवाई और सड़ने के लिए पर्याप्त नमी या सिंचाई पानी की आवश्यकता होती है।',
      en: 'Requires summer moisture/irrigation for germination and timely decomposition.',
    },
  },
  {
    id: 'org-sustainable',
    slug: 'sustainable-agriculture',
    title: { hi: 'टिकाऊ एवं जलवायु-स्मार्ट कृषि (Sustainable Agriculture)', en: 'Sustainable & Climate-Resilient Farming' },
    summary: {
      hi: 'कम पानी, कम लागत, मल्चिंग, मिश्रित खेती और मृदा संरक्षण के साथ दीर्घकालिक कृषि लाभ सुरक्षित करना।',
      en: 'Integrating soil conservation, water-saving irrigation, biodiversity, and balanced inputs for resilient farm incomes.',
    },
    preparationMethod: {
      hi: [
        'मेड़बंदी, लेज़र भूमि समतलीकरण और टपक/फव्वारा सिंचाई अपनाएँ।',
        'सह-फसली खेती (Intercropping) व मेड़ों पर औषधीय/फलदार पौधे लगाएँ।',
        'फसल अवशेष प्रबंधन और नियमित मृदा स्वास्थ्य परीक्षण को आदत बनाएँ।',
      ],
      en: [
        'Adopt laser land leveling, raised-bed planting, and micro-irrigation.',
        'Practice intercropping and boundary agroforestry for windbreaks and beneficial insects.',
        'Combine organic matter recycling with need-based scientific nutrients.',
      ],
    },
    appropriateUses: {
      hi: 'छोटे व सीमांत किसानों के लिए मौसम जोखिम घटाने और मिट्टी को आने वाली पीढ़ियों हेतु सुरक्षित रखने में।',
      en: 'Reduces climate risk for smallholder farms while preserving soil productivity long term.',
    },
    limitations: {
      hi: 'नई तकनीकों (जैसे ड्रिप या ज़ीरो टिलेज) के लिए प्रारंभिक प्रशिक्षण व क्षेत्रीय अनुकूलन की जरूरत होती है।',
      en: 'Requires local adaptation and training via KVKs when adopting new machinery or micro-irrigation.',
    },
  },
  {
    id: 'org-inm',
    slug: 'integrated-nutrient-management',
    title: { hi: 'एकीकृत पोषक तत्व प्रबंधन (Integrated Nutrient Management - INM)', en: 'Integrated Nutrient Management (INM)' },
    summary: {
      hi: 'मिट्टी परीक्षण के आधार पर गोबर/वर्मीकम्पोस्ट खाद, जैव-उर्वरक (Rhizobium/PSB), हरी खाद और संतुलित उर्वरकों का समन्वित उपयोग।',
      en: 'Soil-test guided synergy combining organic manures, green manuring, biofertilizers, and need-based mineral nutrients.',
    },
    preparationMethod: {
      hi: [
        'मृदा स्वास्थ्य कार्ड (SHC) के आधार पर मिट्टी के NPK व सूक्ष्म तत्व स्तर की जाँच कराएँ।',
        'बुवाई से पूर्व 25–30% पोषण गोबर खाद/वर्मीकम्पोस्ट या हरी खाद से दें तथा बीजों को जैव-उर्वरकों से उपचारित करें।',
        'शेष आवश्यकता के लिए फसल की क्रांतिक अवस्थाओं पर विभाजित उर्वरक व सूक्ष्म पोषक तत्व दें।',
      ],
      en: [
        'Base nutrition plans strictly on Soil Health Card macro & micronutrient analysis.',
        'Meet base organic carbon needs with compost, FYM, or green manures plus biofertilizers.',
        'Supplement remaining crop demand in split stages timed to root uptake peaks.',
      ],
    },
    appropriateUses: {
      hi: 'लगातार अधिक उपज लेने वाली धान-गेहूँ, गन्ना, कपास और सब्जी फसलों में मिट्टी की सेहत बचाने हेतु सर्वश्रेष्ठ।',
      en: 'Best balance for intensive cereal, sugarcane, cotton, and vegetable systems to sustain high yields and soil health.',
    },
    limitations: {
      hi: 'प्रत्येक फसल चक्र में मिट्टी जांच और जैविक-खनिज अनुपात की सही योजना की आवश्यकता होती है।',
      en: 'Requires periodic soil testing and timely availability of well-composted organic matter.',
    },
  },
];

export const DEFAULT_CALENDAR: CalendarEntry[] = [
  {
    id: 'cal-rice',
    season: 'kharif',
    cropName: { hi: 'धान (Rice)', en: 'Rice (Paddy)' },
    cropSlug: 'rice',
    sowingWindow: {
      north: { hi: 'नर्सरी: मध्य मई–जून; रोपाई: जून मध्य–जुलाई मध्य', en: 'Nursery: Mid May–Jun; Transplant: Mid Jun–Mid Jul' },
      central: { hi: 'जून मध्य – जुलाई प्रथम सप्ताह', en: 'Mid Jun – Early Jul' },
      west: { hi: 'जून अंत – जुलाई मध्य (सिंचित क्षेत्र)', en: 'Late Jun – Mid Jul (Irrigated pockets)' },
      east: { hi: 'जून – जुलाई (मानसून अनुसार); बोरो धान: नव–दिस', en: 'Jun–Jul (Kharif); Nov–Dec (Boro)' },
      south: { hi: 'जून–जुलाई (खरीफ); अक्टू–नव (रबी)', en: 'Jun–Jul (Kharif); Oct–Nov (Rabi)' },
    },
    nurseryOrTransplant: { hi: '21–25 दिन की स्वस्थ पौध (3–4 पत्ती अवस्था) की रोपाई।', en: 'Transplant 21–25 day old seedlings (3–4 leaf stage).' },
    irrigationMilestones: { hi: 'रोपाई स्थापन, कल्ले निकलना, बाली निकलना (Panicle initiation) और फूल अवस्था।', en: 'Rooting, active tillering, panicle initiation, and flowering.' },
    harvestWindow: { hi: 'अक्टूबर – नवंबर (80–85% बालियाँ सुनहरी होने पर)', en: 'Oct – Nov (when 80–85% panicles turn golden)' },
    regionalNote: { hi: 'मानसून आगमन व अवधि (अल्प/मध्यम/दीर्घ) के अनुसार तिथियाँ बदलती हैं।', en: 'Dates shift with monsoon onset and variety duration.' },
  },
  {
    id: 'cal-maize',
    season: 'kharif',
    cropName: { hi: 'मक्का (Maize)', en: 'Maize' },
    cropSlug: 'maize',
    sowingWindow: {
      north: { hi: 'जून मध्य – जुलाई मध्य (खरीफ)', en: 'Mid Jun – Mid Jul (Kharif)' },
      central: { hi: 'जून अंत – जुलाई मध्य', en: 'Late Jun – Mid Jul' },
      west: { hi: 'जून अंत – जुलाई (वर्षा आधारित)', en: 'Late Jun – Jul (Monsoon onset)' },
      east: { hi: 'जून–जुलाई (खरीफ) एवं अक्टू–नव (रबी मक्का)', en: 'Jun–Jul (Kharif) & Oct–Nov (Rabi Maize)' },
      south: { hi: 'जून–जुलाई तथा अक्टू–नव', en: 'Jun–Jul & Oct–Nov' },
    },
    nurseryOrTransplant: { hi: 'सीधी बुवाई (मेड़ या कतार में 4–5 सेमी गहराई)।', en: 'Direct line/ridge sowing at 4–5 cm depth.' },
    irrigationMilestones: { hi: 'घुटने की ऊँचाई, नर मंजरी (Tasseling), सिल्किंग और दूधिया दाना अवस्था।', en: 'Knee-high stage, tasseling, silking, and grain-filling.' },
    harvestWindow: { hi: 'सितंबर अंत – अक्टूबर (भुट्टे के छिलके सूखने पर)', en: 'Late Sep – Oct (when husks dry)' },
    regionalNote: { hi: 'बिहार व दक्षिण भारत में रबी मक्का भी प्रमुखता से बोया जाता है।', en: 'Rabi maize is widely grown in Bihar & Peninsular India.' },
  },
  {
    id: 'cal-soybean',
    season: 'kharif',
    cropName: { hi: 'सोयाबीन (Soybean)', en: 'Soybean' },
    cropSlug: 'soybean',
    sowingWindow: {
      north: { hi: 'जून अंत – जुलाई प्रथम सप्ताह', en: 'Late Jun – Early Jul' },
      central: { hi: '20 जून – 10 जुलाई (पर्याप्त वर्षा के बाद)', en: '20 Jun – 10 Jul (after good monsoon soak)' },
      west: { hi: 'जून अंत – जुलाई मध्य (विदर्भ/मराठवाड़ा/हाड़ौती)', en: 'Late Jun – Mid Jul' },
      east: { hi: 'जून अंत – जुलाई', en: 'Late Jun – Jul' },
      south: { hi: 'जून – जुलाई मध्य', en: 'Jun – Mid Jul' },
    },
    nurseryOrTransplant: { hi: 'सीधी बुवाई (BBF / मेड़-नाली प्रणाली जल निकासी हेतु श्रेष्ठ)।', en: 'Direct sowing (Broad Bed Furrow recommended).' },
    irrigationMilestones: { hi: 'फूल आने व फली में दाना भरते समय सूखा पड़े तो जीवनरक्षक सिंचाई।', en: 'Protective irrigation if dry spell hits flowering or pod fill.' },
    harvestWindow: { hi: 'सितंबर अंत – अक्टूबर (पत्ते पीले होकर झड़ने पर)', en: 'Late Sep – Oct (at physiological maturity)' },
    regionalNote: { hi: 'अच्छी मानसूनी बारिश (~100 मिमी) के बाद ही बुवाई करें।', en: 'Sow only after adequate monsoon soil moisture.' },
  },
  {
    id: 'cal-wheat',
    season: 'rabi',
    cropName: { hi: 'गेहूँ (Wheat)', en: 'Wheat' },
    cropSlug: 'wheat',
    sowingWindow: {
      north: { hi: 'अगेती/समय पर: 1–25 नवंबर; पछेती: 15 दिसंबर तक', en: 'Timely: 1–25 Nov; Late: up to 15 Dec' },
      central: { hi: 'नवंबर प्रथम से अंतिम सप्ताह', en: 'Early to Late Nov' },
      west: { hi: 'नवंबर मध्य – दिसंबर प्रथम सप्ताह', en: 'Mid Nov – Early Dec' },
      east: { hi: '15 नवंबर – 10 दिसंबर (धान कटाई के बाद)', en: '15 Nov – 10 Dec (post-paddy)' },
      south: { hi: 'नवंबर (सीमित ठंडे उच्च क्षेत्र)', en: 'Nov (cooler plateau pockets)' },
    },
    nurseryOrTransplant: { hi: 'सीड ड्रिल / ज़ीरो टिल से सीधी बुवाई (4–5 सेमी गहराई)।', en: 'Direct line sowing via seed drill / zero-till (4–5 cm).' },
    irrigationMilestones: { hi: 'CRI (21 दिन), कल्ले फूटने (40–45), गाँठ बनना (60–65), फूल (80–85), दूधिया (100–105) व दाना पकना।', en: 'CRI (21 DAS), tillering, late jointing, flowering, milk, and dough stages.' },
    harvestWindow: { hi: 'मार्च मध्य – अप्रैल मध्य', en: 'Mid Mar – Mid Apr' },
    regionalNote: { hi: 'देर से बोई गई फसल में मार्च की गर्मी से बचने हेतु पछेती किस्में चुनें।', en: 'Choose terminal heat-tolerant varieties for December sowing.' },
  },
  {
    id: 'cal-mustard',
    season: 'rabi',
    cropName: { hi: 'सरसों (Mustard)', en: 'Mustard' },
    cropSlug: 'mustard',
    sowingWindow: {
      north: { hi: 'अक्टूबर प्रथम से अंतिम सप्ताह', en: 'Oct (1st to 4th week)' },
      central: { hi: 'अक्टूबर मध्य – नवंबर प्रथम सप्ताह', en: 'Mid Oct – Early Nov' },
      west: { hi: 'अक्टूबर (भरपूर तापमान अनुकूलता पर)', en: 'Oct (post-monsoon conserved moisture)' },
      east: { hi: 'अक्टूबर अंत – नवंबर मध्य', en: 'Late Oct – Mid Nov' },
      south: { hi: 'अक्टू–नव (सीमित क्षेत्र)', en: 'Oct–Nov (limited areas)' },
    },
    nurseryOrTransplant: { hi: 'कतार बुवाई (30 सेमी दूरी; 15–20 दिन पर विरलीकरण)।', en: 'Line sowing (30 cm rows; thin plants at 15–20 DAS).' },
    irrigationMilestones: { hi: 'फूल से पूर्व (30–35 दिन) एवं फली भरने की अवस्था (65–70 दिन)।', en: 'Pre-flowering (30–35 DAS) & pod-filling (65–70 DAS).' },
    harvestWindow: { hi: 'फरवरी अंत – मार्च (75–80% फलियां पीली होने पर)', en: 'Late Feb – Mar (75–80% yellow pods)' },
    regionalNote: { hi: 'नवंबर मध्य के बाद बुवाई में माहू (Aphids) का प्रकोप बढ़ सकता है।', en: 'Late sowing increases aphid risk in Feb.' },
  },
  {
    id: 'cal-chickpea',
    season: 'rabi',
    cropName: { hi: 'चना (Chickpea)', en: 'Chickpea' },
    cropSlug: 'chickpea',
    sowingWindow: {
      north: { hi: 'अक्टूबर मध्य – नवंबर मध्य', en: 'Mid Oct – Mid Nov' },
      central: { hi: 'अक्टूबर मध्य – नवंबर प्रथम सप्ताह', en: 'Mid Oct – Early Nov' },
      west: { hi: 'अक्टूबर – नवंबर मध्य', en: 'Oct – Mid Nov' },
      east: { hi: 'नवंबर (धान की परती भूमि में)', en: 'Nov (rice-fallow)' },
      south: { hi: 'अक्टूबर – नवंबर प्रथम सप्ताह', en: 'Oct – Early Nov' },
    },
    nurseryOrTransplant: { hi: 'सीधी गहरी बुवाई (6–8 सेमी); वर्षा आधारित में नमी संरक्षण।', en: 'Direct sowing at 6–8 cm depth.' },
    irrigationMilestones: { hi: 'फूल आने से पहले (40–45 दिन) व फली बनते समय (जरूरत अनुसार 1–2 हल्की सिंचाई)।', en: 'Pre-flowering (40–45 DAS) & pod development (light irrigation only).' },
    harvestWindow: { hi: 'फरवरी अंत – मार्च', en: 'Late Feb – Mar' },
    regionalNote: { hi: 'अधिक सिंचाई से चने में वानस्पतिक बढ़वार ज्यादा और उकठा रोग बढ़ सकता है।', en: 'Avoid waterlogging or excess irrigation in chickpea.' },
  },
  {
    id: 'cal-watermelon',
    season: 'zaid',
    cropName: { hi: 'तरबूज एवं खीरा (Watermelon & Cucumber)', en: 'Watermelon & Cucumber' },
    cropSlug: 'watermelon',
    sowingWindow: {
      north: { hi: 'मध्य फरवरी – मार्च (पाला समाप्त होने पर)', en: 'Mid Feb – Mar (post-frost)' },
      central: { hi: 'जनवरी अंत – फरवरी', en: 'Late Jan – Feb' },
      west: { hi: 'जनवरी – फरवरी (नदी कछार व थाला विधि)', en: 'Jan – Feb' },
      east: { hi: 'जनवरी – मार्च', en: 'Jan – Mar' },
      south: { hi: 'दिसंबर – फरवरी एवं खरीफ भी', en: 'Dec – Feb (plus Kharif)' },
    },
    nurseryOrTransplant: { hi: 'थाला विधि (Pits/channels) या अगेती फसल हेतु पॉलीबैग नर्सरी।', en: 'Direct sowing on raised channels/pits or polybag nursery for early harvest.' },
    irrigationMilestones: { hi: 'बेल बढ़वार, फूल आने और फल आकार बढ़ने तक 5–7 दिन के अंतराल पर।', en: 'Regular 5–7 day intervals; reduce gradually near fruit ripening for sweetness.' },
    harvestWindow: { hi: 'अप्रैल – जून (75–90 दिन में)', en: 'Apr – Jun (75–90 days)' },
    regionalNote: { hi: 'कटाई से 5–7 दिन पहले सिंचाई कम करने से तरबूज में मिठास अच्छी आती है।', en: 'Reduce watering slightly near maturity to improve TSS/sweetness.' },
  },
  {
    id: 'cal-greengram',
    season: 'zaid',
    cropName: { hi: 'ग्रीष्मकालीन मूँग (Summer Green Gram)', en: 'Summer Green Gram (Moong)' },
    cropSlug: 'green-gram',
    sowingWindow: {
      north: { hi: 'मार्च – मध्य अप्रैल (गेहूँ/सरसों कटाई के तुरंत बाद)', en: 'Mar – Mid Apr (after wheat/mustard)' },
      central: { hi: 'फरवरी अंत – मार्च', en: 'Late Feb – Mar' },
      west: { hi: 'मार्च प्रथम सप्ताह – अप्रैल प्रथम सप्ताह', en: 'Early Mar – Early Apr' },
      east: { hi: 'फरवरी मध्य – मार्च (गर्मी मूँग)', en: 'Mid Feb – Mar' },
      south: { hi: 'जनवरी – फरवरी (धान परती में)', en: 'Jan – Feb (rice fallows)' },
    },
    nurseryOrTransplant: { hi: 'राइजोबियम से बीज उपचारित कर सीधी कतार बुवाई।', en: 'Direct line sowing treated with Rhizobium.' },
    irrigationMilestones: { hi: 'बुवाई के 20–25 दिन, फूल आने व फली बनते समय 10–12 दिन पर।', en: '20–25 DAS, flowering, and pod-fill every 10–12 days.' },
    harvestWindow: { hi: 'मई अंत – जून प्रथम सप्ताह (मानसून से पहले)', en: 'Late May – Early Jun (before monsoon rain)' },
    regionalNote: { hi: 'अल्प अवधि (60–65 दिन) की एकसाथ पकने वाली किस्में चुनें।', en: 'Select synchronous 60–65 day summer varieties.' },
  },
];
