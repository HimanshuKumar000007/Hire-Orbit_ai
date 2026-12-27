export interface OfficialLinkItem {
  id: string;
  labelHi: string;
  labelEn: string;
  url: string;
  displayUrl: string;
  purposeHi: string;
  badgeHi: string;
  isPrimary?: boolean;
}

export interface SchemeOverviewRow {
  labelHi: string;
  valueHi: string;
  highlight?: boolean;
}

export interface SectorItem {
  id: number;
  nameHi: string;
  nameEn: string;
  category: "farm" | "food" | "craft" | "services" | "retail";
  examplesHi: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ApplicationStep {
  step: number;
  titleHi: string;
  detailHi: string;
  tipHi?: string;
}

export interface StatusMeaning {
  statusLabel: string;
  meaningHi: string;
  actionHi: string;
}

export const SCHEME_META = {
  shortNameHi: "सीएम कमल योजना (CM KAMAL Yojana)",
  fullNameHi: "मुख्यमंत्री कर्मशील आत्मनिर्भर महिला लाभ योजना",
  fullNameEn: "Mukhyamantri Karmasheel Atmanirbhar Mahila Labh Yojana",
  stateHi: "उत्तर प्रदेश सरकार",
  officialPortalUrl: "https://cmkamal.up.gov.in/",
  officialPortalDisplay: "cmkamal.up.gov.in",
  announcedDateHi: "11 दिसंबर 2026",
  portalLaunchDateHi: "15 दिसंबर 2026",
  ageCutoffDateHi: "1 जनवरी 2027",
  lastUpdatedIso: "2026-12-27T08:00:00+05:30",
  lastUpdatedDisplayHi: "27 दिसंबर 2026",
  publishedIso: "2026-12-27T08:00:00+05:30",
  helplineNumber: "1076",
  cmoEmail: "cmup@nic.in",
  igrsEmail: "jansunwai-up@gov.in",
  cmoAddressHi: "मुख्यमंत्री कार्यालय, लोक भवन, लखनऊ – 226001, उत्तर प्रदेश",
  canonicalPath: "/cm-kamal-yojana",
};

export const OFFICIAL_LINKS: OfficialLinkItem[] = [
  {
    id: "cm-kamal-portal",
    labelHi: "सीएम कमल योजना आधिकारिक पोर्टल",
    labelEn: "CM KAMAL Yojana Official Portal",
    url: "https://cmkamal.up.gov.in/",
    displayUrl: "cmkamal.up.gov.in",
    purposeHi: "ऑनलाइन स्व-आवेदन, सहायता प्राप्त आवेदन, आवेदन की स्थिति (Status) और योजना दिशा-निर्देश।",
    badgeHi: "मुख्य पोर्टल",
    isPrimary: true,
  },
  {
    id: "up-family-id",
    labelHi: "यूपी फैमिली आईडी (एक परिवार एक पहचान)",
    labelEn: "UP Family ID Portal",
    url: "https://familyid.up.gov.in/",
    displayUrl: "familyid.up.gov.in",
    purposeHi: "12 अंकों की फैमिली आईडी बनाने या राशन कार्ड से जुड़े पारिवारिक विवरण की पुष्टि करने हेतु।",
    badgeHi: "UP Govt",
  },
  {
    id: "eci-voters",
    labelHi: "मतदाता सेवा पोर्टल (निर्वाचन आयोग)",
    labelEn: "ECI Voters' Service Portal",
    url: "https://voters.eci.gov.in/",
    displayUrl: "voters.eci.gov.in",
    purposeHi: "वोटर लिस्ट में नाम जांचने, EPIC नंबर निकालने या फॉर्म-6 ऑनलाइन आवेदन की स्थिति देखने के लिए।",
    badgeHi: "भारत सरकार",
  },
  {
    id: "myaadhaar-uidai",
    labelHi: "myAadhaar (UIDAI) पोर्टल",
    labelEn: "UIDAI myAadhaar Portal",
    url: "https://myaadhaar.uidai.gov.in/",
    displayUrl: "myaadhaar.uidai.gov.in",
    purposeHi: "आधार से बैंक खाते की सीडिंग (DBT लिंक) स्थिति जांचने, मोबाइल अपडेट सत्यापन और ई-आधार डाउनलोड करने के लिए।",
    badgeHi: "भारत सरकार",
  },
  {
    id: "pfms-dbt",
    labelHi: "PFMS DBT भुगतान स्थिति ट्रैकर",
    labelEn: "PFMS DBT Status Tracker",
    url: "https://pfms.nic.in/SitePages/DBT_StatusTracker.aspx",
    displayUrl: "pfms.nic.in",
    purposeHi: "सीधा लाभ अंतरण (DBT) के तहत सरकारी किस्त की प्रोसेसिंग व बैंक ट्रांसफर स्थिति जांचने हेतु।",
    badgeHi: "DBT ट्रैक",
  },
  {
    id: "jansunwai-igrs",
    labelHi: "जनसुनवाई – समाधान (IGRS UP)",
    labelEn: "Jansunwai Samadhan Portal",
    url: "https://jansunwai.up.nic.in/",
    displayUrl: "jansunwai.up.nic.in",
    purposeHi: "योजना से जुड़ी समस्या, अयोग्य शुल्क वसूली की शिकायत या आवेदन सत्यापन में देरी दर्ज करने हेतु।",
    badgeHi: "शिकायत निवारण",
  },
  {
    id: "up-cmo",
    labelHi: "उत्तर प्रदेश मुख्यमंत्री कार्यालय (CMO)",
    labelEn: "UP Chief Minister's Office",
    url: "https://upcmo.up.nic.in/",
    displayUrl: "upcmo.up.nic.in",
    purposeHi: "राज्य सरकार की आधिकारिक घोषणाओं, प्रेस विज्ञप्तियों और हेल्पलाइन सूचना के लिए।",
    badgeHi: "CMO UP",
  },
  {
    id: "myscheme",
    labelHi: "myScheme (राष्ट्रीय योजना पोर्टल)",
    labelEn: "myScheme National Portal",
    url: "https://www.myscheme.gov.in/",
    displayUrl: "myscheme.gov.in",
    purposeHi: "केंद्र व राज्य सरकार की प्रमाणित कल्याणकारी योजनाओं और पात्रता नियमों की खोज के लिए।",
    badgeHi: "खोज पोर्टल",
  },
  {
    id: "vikaspedia",
    labelHi: "Vikaspedia (भारत सरकार ज्ञान पोर्टल)",
    labelEn: "Vikaspedia Official Guide",
    url: "https://vikaspedia.in/",
    displayUrl: "vikaspedia.in",
    purposeHi: "महिला सशक्तिकरण व सरकारी योजनाओं की सरल भाषा में सत्यापित संदर्भ जानकारी।",
    badgeHi: "संदर्भ पोर्टल",
  },
];

export const SCHEME_OVERVIEW_ROWS: SchemeOverviewRow[] = [
  { labelHi: "योजना का पूरा नाम", valueHi: "मुख्यमंत्री कर्मशील आत्मनिर्भर महिला लाभ योजना (CM KAMAL Yojana)" },
  { labelHi: "संचालित सरकार", valueHi: "उत्तर प्रदेश सरकार" },
  { labelHi: "आधिकारिक वेबसाइट", valueHi: "cmkamal.up.gov.in (ऑनलाइन पंजीकरण एवं स्टेटस)", highlight: true },
  { labelHi: "घोषणा तिथि", valueHi: "11 दिसंबर 2026" },
  { labelHi: "पोर्टल प्रारंभ तिथि", valueHi: "15 दिसंबर 2026" },
  { labelHi: "पहले चरण का लक्ष्य", valueHi: "लगभग 3 करोड़ पात्र महिलाएं" },
  { labelHi: "कुल सरकारी अनुदान (वापस नहीं करना)", valueHi: "₹20,000 (दो किस्तों में: ₹10,000 + ₹10,000, DBT द्वारा)", highlight: true },
  { labelHi: "वैकल्पिक बैंक ऋण सुविधा", valueHi: "₹5 लाख से ₹10 लाख तक (घोषणा के अनुसार ब्याज-मुक्त व गारंटी-मुक्त; पात्रता व बैंक मंजूरी के अधीन)" },
  { labelHi: "आयु सीमा", valueHi: "18 वर्ष से 60 वर्ष (1 जनवरी 2027 तक की गणना)" },
  { labelHi: "परिवार नियम", valueHi: "एक परिवार से केवल एक महिला सदस्य" },
  { labelHi: "आवेदन शुल्क", valueHi: "₹0 (पूर्णतः निःशुल्क — किसी भी केंद्र को शुल्क न दें)", highlight: true },
  { labelHi: "आवेदन माध्यम", valueHi: "ऑनलाइन स्व-आवेदन या ग्राम सचिवालय / जन सेवा केंद्र (CSC) / नगरीय निकाय कार्यालय" },
  { labelHi: "आयु/अंतिम तिथि", valueHi: "आवेदन विंडो पोर्टल के चालू चरणों के अनुसार; सटीक अपडेट के लिए cmkamal.up.gov.in देखें" },
  { labelHi: "सहायता व शिकायत", valueHi: "यूपी सीएम हेल्पलाइन 1076 (टोल-फ्री) एवं जनसुनवाई पोर्टल (jansunwai.up.nic.in)" },
];

export const SECTOR_FILTERS = [
  { id: "all", labelHi: "सभी 16 क्षेत्र" },
  { id: "farm", labelHi: "कृषि एवं पशुपालन" },
  { id: "food", labelHi: "खाद्य एवं डेयरी" },
  { id: "craft", labelHi: "सिलाई व हस्तशिल्प" },
  { id: "services", labelHi: "सेवा व सौंदर्य" },
  { id: "retail", labelHi: "खुदरा व पैकेजिंग" },
] as const;

export const ELIGIBLE_SECTORS: SectorItem[] = [
  {
    id: 1,
    nameHi: "कृषि",
    nameEn: "Agriculture",
    category: "farm",
    examplesHi: "लघु स्तर की खेती, फसल उत्पादन, बीज व कृषि आधारित सहायक कार्य।",
  },
  {
    id: 2,
    nameHi: "एमएसएमई एवं स्थानीय कारीगरी",
    nameEn: "MSME and Local Crafts",
    category: "craft",
    examplesHi: "छोटी विनिर्माण इकाइयां, आटा चक्की, दोना-पत्तल व स्थानीय उत्पाद निर्माण।",
  },
  {
    id: 3,
    nameHi: "सेवा एवं तकनीकी क्षेत्र",
    nameEn: "Services and Technical Work",
    category: "services",
    examplesHi: "ग्राहक-उन्मुख सेवाएं, तकनीकी सहायता, रिपेयर व कौशल आधारित स्वरोजगार।",
  },
  {
    id: 4,
    nameHi: "खाद्य प्रसंस्करण एवं सूखे खाद्य पदार्थ",
    nameEn: "Food Processing and Dry Foods",
    category: "food",
    examplesHi: "मसाले पीसना व पैकिंग, अचार, पापड़, बरी और अन्य सूखे खाद्य उत्पाद।",
  },
  {
    id: 5,
    nameHi: "स्नैक्स, बेकरी एवं रेडी-टू-ईट",
    nameEn: "Snacks, Bakery and Ready-to-Eat",
    category: "food",
    examplesHi: "बेकरी उत्पाद, नमकीन, बिस्किट, मिठाई और रेडी-टू-ईट खाद्य तैयारी।",
  },
  {
    id: 6,
    nameHi: "खाद्य सेवाएं एवं स्ट्रीट वेंडिंग",
    nameEn: "Food Services and Street Vending",
    category: "food",
    examplesHi: "टिफिन सेवा, चाय-नाश्ता स्टॉल, घरेलू केटरिंग और स्ट्रीट फूड व्यवसाय।",
  },
  {
    id: 7,
    nameHi: "डेयरी एवं ताजा खाद्य व्यापार",
    nameEn: "Dairy and Fresh Food Trade",
    category: "food",
    examplesHi: "दूध वितरण, दही-पनीर-घी निर्माण एवं ताजी सब्जी व फल व्यापार।",
  },
  {
    id: 8,
    nameHi: "कृषि, बागवानी एवं नर्सरी",
    nameEn: "Agriculture, Horticulture and Nursery",
    category: "farm",
    examplesHi: "पौध नर्सरी, सब्जी के पौधे, फूलों की खेती और बागवानी उत्पादन।",
  },
  {
    id: 9,
    nameHi: "पशुपालन, कुक्कुट पालन एवं संबद्ध व्यापार",
    nameEn: "Animal Husbandry, Poultry and Allied Trade",
    category: "farm",
    examplesHi: "गाय-भैंस पालन, बकरी पालन, मुर्गी पालन और पशु चारा/संबद्ध व्यवसाय।",
  },
  {
    id: 10,
    nameHi: "सिलाई, वस्त्र एवं परिधान",
    nameEn: "Tailoring, Textiles and Garments",
    category: "craft",
    examplesHi: "सिलाई केंद्र, बुटीक, कढ़ाई और रेडीमेड गारमेंट्स तैयार करना।",
  },
  {
    id: 11,
    nameHi: "हस्तशिल्प, उपहार एवं सजावटी उत्पाद",
    nameEn: "Handicrafts, Gifts and Decorative Products",
    category: "craft",
    examplesHi: "हाथ से बनी कलाकृतियां, मिट्टी के बर्तन, जरी-चिकनकारी व सजावटी सामान।",
  },
  {
    id: 12,
    nameHi: "सौंदर्य एवं व्यक्तिगत देखभाल",
    nameEn: "Beauty and Personal Care",
    category: "services",
    examplesHi: "ब्यूटी पार्लर, मेहंदी सेवा, ग्रूमिंग और व्यक्तिगत देखभाल उत्पाद।",
  },
  {
    id: 13,
    nameHi: "सफाई, स्वच्छता एवं गृह देखभाल",
    nameEn: "Cleaning, Sanitation and Home Care",
    category: "services",
    examplesHi: "घरेलू सफाई उत्पाद निर्माण, डिटर्जेंट/फिनाइल और स्वच्छता सेवाएं।",
  },
  {
    id: 14,
    nameHi: "कागज, पैकेजिंग एवं पर्यावरण-अनुकूल उत्पाद",
    nameEn: "Paper, Packaging and Eco-Friendly Products",
    category: "retail",
    examplesHi: "कागज/कपड़े के थैले, लिफाफे और पर्यावरण-अनुकूल पैकेजिंग सामग्री।",
  },
  {
    id: 15,
    nameHi: "खुदरा एवं ग्रामीण वितरण",
    nameEn: "Retail and Rural Distribution",
    category: "retail",
    examplesHi: "जनरल स्टोर, किराना दुकान, माइक्रो-रिटेल और ग्रामीण वितरण नेटवर्क।",
  },
  {
    id: 16,
    nameHi: "अन्य स्वरोजगार",
    nameEn: "Other",
    category: "retail",
    examplesHi: "वे सभी वैध आय-सृजक छोटे व्यवसाय जो उपरोक्त 15 श्रेणियों में शामिल नहीं हैं।",
  },
];

export const APPLICATION_STEPS: ApplicationStep[] = [
  {
    step: 1,
    titleHi: "केवल आधिकारिक पोर्टल खोलें",
    detailHi: "अपने मोबाइल या कंप्यूटर के ब्राउज़र में सीधे https://cmkamal.up.gov.in/ टाइप करें। जांच लें कि वेबसाइट के अंत में .up.gov.in लिखा हो ताकि किसी नकली साइट से बचाव रहे।",
  },
  {
    step: 2,
    titleHi: "आवेदन का माध्यम चुनें",
    detailHi: "होमपेज पर 'स्वयं आवेदन करना है' (Self-Registration) का विकल्प चुनें। यदि आप स्वयं फॉर्म नहीं भर सकतीं, तो नजदीकी ग्राम सचिवालय, जन सेवा केंद्र (CSC) या शहरी निकाय सहायता केंद्र से निःशुल्क सहायता ले सकती हैं।",
  },
  {
    step: 3,
    titleHi: "आधार e-KYC और OTP सत्यापन करें",
    detailHi: "अपना 12 अंकों का आधार नंबर दर्ज करें, e-KYC हेतु सहमति दें और आधार से लिंक मोबाइल नंबर पर आए OTP को दर्ज कर सत्यापन पूरा करें।",
    tipHi: "सुनिश्चित करें कि आधार कार्ड में सही मोबाइल नंबर लिंक हो।",
  },
  {
    step: 4,
    titleHi: "यूपी फैमिली आईडी व वोटर आईडी विवरण भरें",
    detailHi: "अपनी फैमिली आईडी या राशन कार्ड से जुड़े पारिवारिक विवरण की जांच करें। इसके बाद अपना मतदाता पहचान पत्र (EPIC नंबर) या नया पंजीकरण होने पर फॉर्म-6 की वैध रसीद संख्या दर्ज करें।",
  },
  {
    step: 5,
    titleHi: "व्यक्तिगत विवरण व प्रस्तावित कार्य क्षेत्र चुनें",
    detailHi: "अपना वर्तमान पता, आवश्यक व्यक्तिगत जानकारी भरें और 16 सूचीबद्ध क्षेत्रों में से वह व्यवसाय/कार्य क्षेत्र चुनें जिसमें आप काम शुरू करना या आगे बढ़ाना चाहती हैं। इसके अंतर्गत उप-व्यवसाय का चयन खुलता है।",
  },
  {
    step: 6,
    titleHi: "स्व-घोषणा पत्र पढ़ें व सहमति दें",
    detailHi: "आयकरदाता न होने, नियमित सरकारी नौकरी में न होने और 'एक परिवार – एक महिला' नियम से जुड़ी स्व-घोषणाओं को ध्यान से पढ़कर सहमति बॉक्स पर टिक करें।",
    tipHi: "गलत जानकारी देने पर सत्यापन के दौरान आवेदन निरस्त हो सकता है।",
  },
  {
    step: 7,
    titleHi: "अंतिम OTP सत्यापन, सबमिट और पावती रसीद सहेजें",
    detailHi: "सभी जानकारी दोबारा जांचने के बाद अंतिम मोबाइल OTP सत्यापन करें और फॉर्म सबमिट कर दें। स्क्रीन पर मिली आवेदन संख्या (Application Number) व पावती रसीद को प्रिंट या PDF में सुरक्षित रख लें।",
  },
];

export const STATUS_MEANINGS: StatusMeaning[] = [
  {
    statusLabel: "Submitted (आवेदन प्राप्त)",
    meaningHi: "आपका ऑनलाइन फॉर्म सफलतापूर्वक पोर्टल पर जमा हो चुका है और सत्यापन की कतार में है।",
    actionHi: "पावती रसीद सुरक्षित रखें और कुछ दिनों बाद पुनः जांचें।",
  },
  {
    statusLabel: "Under Verification (सत्यापन प्रक्रियाधीन)",
    meaningHi: "स्थानीय प्रशासन (जैसे ग्राम पंचायत / BDO / SDM या नगरीय निकाय स्तर) पर दस्तावेजों व पात्रता की जांच चल रही है।",
    actionHi: "यदि कोई त्रुटि दिखे तो नजदीकी सहायता केंद्र से संपर्क करें।",
  },
  {
    statusLabel: "Approved (जिला समिति द्वारा स्वीकृत)",
    meaningHi: "आपका आवेदन सत्यापित व स्वीकृत हो गया है। अब DBT भुगतान के लिए आधार-बैंक सीडिंग महत्वपूर्ण है।",
    actionHi: "myaadhaar.uidai.gov.in पर बैंक सीडिंग सक्रिय होना सुनिश्चित करें।",
  },
  {
    statusLabel: "Payment Status / DBT",
    meaningHi: "अनुदान की किस्त PFMS / DBT प्रणाली के माध्यम से सीधे आपके आधार-लिंक्ड बैंक खाते में भेजी जाती है।",
    actionHi: "pfms.nic.in के DBT Status Tracker पर लेन-देन की स्थिति देख सकती हैं।",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "सीएम कमल योजना (CM KAMAL Yojana) क्या है?",
    answer: "सीएम कमल योजना (पूरा नाम: मुख्यमंत्री कर्मशील आत्मनिर्भर महिला लाभ योजना) उत्तर प्रदेश सरकार द्वारा महिलाओं को आर्थिक रूप से आत्मनिर्भर बनाने और स्वरोजगार को बढ़ावा देने के लिए शुरू की गई योजना है। इसके अंतर्गत पात्र महिलाओं को दो किस्तों में कुल ₹20,000 का सरकारी अनुदान (DBT द्वारा) तथा आगे व्यवसाय विस्तार के लिए वैकल्पिक रूप से ₹5 लाख से ₹10 लाख तक के ब्याज-मुक्त व गारंटी-मुक्त बैंक ऋण की सुविधा घोषित की गई है।",
  },
  {
    question: "सीएम कमल योजना की आधिकारिक वेबसाइट (Official Website) कौन सी है?",
    answer: "सीएम कमल योजना की एकमात्र आधिकारिक सरकारी वेबसाइट https://cmkamal.up.gov.in/ है। ऑनलाइन आवेदन, आवेदन की स्थिति (Status) और योजना से जुड़े आधिकारिक निर्देश केवल इसी .up.gov.in पोर्टल पर देखें। किसी भी अन्य प्राइवेट या मिलती-जुलती वेबसाइट पर आधार या OTP साझा न करें।",
  },
  {
    question: "सीएम कमल योजना में कुल कितने पैसे मिलते हैं और किस्त कैसे आती है?",
    answer: "योजना के अंतर्गत कुल ₹20,000 का गैर-वापसी योग्य सरकारी अनुदान दो बराबर किस्तों में सीधे आधार-लिंक्ड बैंक खाते में (DBT से) दिया जाता है। पहली किस्त ₹10,000 सत्यापन व स्वीकृति के बाद मिलती है, और दूसरी किस्त ₹10,000 व्यवसाय चयन, आवश्यक कौशल प्रशिक्षण और जिला स्तरीय सत्यापन/बैंक प्रक्रिया पूर्ण होने के बाद दी जाती है। इसके अलावा व्यवसाय बढ़ाने के लिए ₹5 लाख (पहले चरण में) से ₹10 लाख (सफल पुनर्भुगतान पर) तक की वैकल्पिक ऋण सुविधा भी घोषित की गई है।",
  },
  {
    question: "क्या ₹5 लाख से ₹10 लाख का बैंक लोन लेना अनिवार्य है?",
    answer: "नहीं। बैंक ऋण लेना पूर्णतः वैकल्पिक है। यह सरकारी अनुदान (₹20,000) से अलग व्यवस्था है। जो महिलाएं अपना व्यवसाय बड़े स्तर पर बढ़ाना चाहती हैं, वे पात्रता व बैंक की मंजूरी के अनुसार इस ऋण सुविधा के लिए आवेदन कर सकती हैं।",
  },
  {
    question: "सीएम कमल योजना के लिए आयु सीमा क्या है और गणना किस तारीख से होगी?",
    answer: "आवेदक महिला की आयु 1 जनवरी 2027 को न्यूनतम 18 वर्ष और अधिकतम 60 वर्ष के बीच होनी चाहिए।",
  },
  {
    question: "क्या एक ही परिवार से मां और बहू या दो महिलाएं आवेदन कर सकती हैं?",
    answer: "नहीं। योजना में 'एक परिवार – एक महिला' नियम लागू है। उपलब्ध दिशा-निर्देशों के अनुसार परिवार में पति-पत्नी, अविवाहित बच्चे और आश्रित माता-पिता को शामिल माना जाता है, तथा एक परिवार से केवल एक ही पात्र महिला को लाभ मिल सकता है।",
  },
  {
    question: "क्या वोटर आईडी कार्ड के बिना आवेदन किया जा सकता है?",
    answer: "आवेदक का नाम उत्तर प्रदेश की मतदाता सूची (Voter List) में दर्ज होना आवश्यक है। यदि नया नाम जुड़वाने के लिए आवेदन किया है, तो पोर्टल पर वैध फॉर्म-6 (Form-6) की आवेदन रसीद का विवरण देने का प्रावधान उपलब्ध कराया गया है। अपना नाम voters.eci.gov.in पर जांचा जा सकता है।",
  },
  {
    question: "क्या सरकारी कर्मचारी, संविदा कर्मी या पेंशनभोगी परिवार की महिलाएं पात्र हैं?",
    answer: "नियमित/स्थायी केंद्र या राज्य सरकारी कर्मचारी (तथा PSU/स्वायत्त/स्थानीय निकाय के नियमित कर्मचारी) और आयकर दाता इस योजना के लिए अपात्र हैं। वहीं संविदा या आउटसोर्सिंग पर कार्यरत वे महिलाएं जो नियमित काडर में नहीं आतीं और अन्य शर्तें पूरी करती हैं, वे पात्रता के दायरे में शामिल की गई हैं। सेवानिवृत्त पेंशनभोगी केवल पूर्व सेवा के कारण स्वतः अयोग्य नहीं होते, लेकिन यदि कुल पेंशन/पारिवारिक आय कर योग्य सीमा पार करती है तो आयकरदाता नियम के तहत अपात्रता लागू होती है।",
  },
  {
    question: "सीएम कमल योजना का आवेदन शुल्क कितना है?",
    answer: "आवेदन शुल्क शून्य (₹0) है। ऑनलाइन स्व-आवेदन हो या ग्राम सचिवालय / जन सेवा केंद्र (CSC) / नगरीय निकाय कार्यालय के माध्यम से सहायता प्राप्त आवेदन — यह प्रक्रिया पूर्णतः निःशुल्क है। यदि कोई व्यक्ति पैसे मांगता है, तो सीएम हेल्पलाइन 1076 या जनसुनवाई पोर्टल (jansunwai.up.nic.in) पर शिकायत दर्ज करें।",
  },
  {
    question: "सीएम कमल योजना आवेदन की स्थिति (Application Status) कैसे जांचें?",
    answer: "आधिकारिक पोर्टल https://cmkamal.up.gov.in/ पर जाएं और 'आवेदन की स्थिति' विकल्प चुनें। अपना आवेदन नंबर (Application Number) या पंजीकृत मोबाइल नंबर व कैप्चा दर्ज कर Search पर क्लिक करें। DBT किस्त भुगतान की जांच pfms.nic.in तथा आधार-बैंक सीडिंग की जांच myaadhaar.uidai.gov.in पर भी की जा सकती है।",
  },
  {
    question: "दूसरी किस्त ₹10,000 के लिए कौशल प्रशिक्षण कहां से होगा?",
    answer: "जिन महिलाओं ने पहले से किसी सरकारी मान्यता प्राप्त योजना/संस्थान से संबंधित ट्रेड में प्रशिक्षण प्राप्त किया हो और वैध प्रमाण पत्र हो, उन्हें सत्यापन के बाद छूट मिल सकती है। अन्यथा UP Skill Development Mission, राज्य ग्रामीण आजीविका मिशन (SRLM), जिला उद्योग एवं उद्यम प्रोत्साहन केंद्र, और ITI/पॉलिटेक्निक जैसी अधिकृत संस्थाओं के माध्यम से प्रशिक्षण की सुविधा प्रदान की जाती है।",
  },
  {
    question: "सीएम कमल योजना की शिकायत या सहायता के लिए हेल्पलाइन नंबर क्या है?",
    answer: "राज्यव्यापी किसी भी समस्या, आवेदन सहायता या अवैध वसूली की शिकायत के लिए आप उत्तर प्रदेश सीएम हेल्पलाइन नंबर 1076 (टोल-फ्री) पर कॉल कर सकती हैं या जनसुनवाई – समाधान पोर्टल https://jansunwai.up.nic.in/ (ईमेल: jansunwai-up@gov.in) पर ऑनलाइन शिकायत दर्ज करा सकती हैं। स्थानीय स्तर पर ग्राम सचिवालय, ब्लॉक कार्यालय, जिला प्रोबेशन अधिकारी कार्यालय या नगर निकाय कार्यालय से भी संपर्क किया जा सकता है।",
  },
];

export const DATA_SOURCES = [
  { name: "CM KAMAL Yojana Official Portal (UP Govt)", url: "https://cmkamal.up.gov.in/" },
  { name: "Vikaspedia (भारत सरकार)", url: "https://vikaspedia.in/" },
  { name: "myScheme (भारत सरकार)", url: "https://www.myscheme.gov.in/" },
  { name: "Jansunwai – Samadhan (IGRS UP)", url: "https://jansunwai.up.nic.in/" },
  { name: "PFMS DBT Status Tracker", url: "https://pfms.nic.in/SitePages/DBT_StatusTracker.aspx" },
  { name: "UIDAI myAadhaar", url: "https://myaadhaar.uidai.gov.in/" },
  { name: "Election Commission Voters' Service Portal", url: "https://voters.eci.gov.in/" },
];
