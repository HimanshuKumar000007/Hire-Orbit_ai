import type { Metadata } from "next";
import Link from "next/link";
import { Noto_Sans_Devanagari } from "next/font/google";
import {
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileText,
  Landmark,
  PhoneCall,
  Calendar,
  ChevronRight,
  ChevronDown,
  IndianRupee,
  Users,
  SearchCheck,
  Sparkles,
  BookOpen,
  ArrowRight,
  Info,
  ClipboardList,
  GraduationCap,
} from "lucide-react";
import { Navigation } from "@/components/home/Navigation";
import { Footer } from "@/components/home/Footer";
import {
  APPLICATION_STEPS,
  DATA_SOURCES,
  FAQ_ITEMS,
  OFFICIAL_LINKS,
  SCHEME_META,
  SCHEME_OVERVIEW_ROWS,
  STATUS_MEANINGS,
} from "@/lib/schemes/cm-kamal-data";
import {
  EligibilitySelfChecker,
  OfficialPortalCopyButton,
  ReadingProgressStrip,
  SectorExplorer,
  ShareHindiPageButtons,
} from "@/components/schemes/CmKamalInteractiveHub";

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-devanagari",
});

const siteUrl = process.env.SITE_URL || "https://hireorbitai.in";
const canonicalUrl = `${siteUrl}${SCHEME_META.canonicalPath}`;

export const metadata: Metadata = {
  title:
    "सीएम कमल योजना 2026: ऑनलाइन आवेदन, पात्रता, ₹20,000 अनुदान व आधिकारिक लिंक | CM KAMAL Yojana",
  description:
    "उत्तर प्रदेश सीएम कमल योजना (cmkamal.up.gov.in) की संपूर्ण हिंदी गाइड: आधिकारिक लिंक, ₹20,000 अनुदान, ₹5–10 लाख लोन, पात्रता, 16 व्यवसाय क्षेत्र, दस्तावेज, ऑनलाइन आवेदन व स्टेटस जांच।",
  keywords: [
    "सीएम कमल योजना",
    "मुख्यमंत्री कर्मशील आत्मनिर्भर महिला लाभ योजना",
    "CM Kamal Yojana",
    "CM KAMAL Yojana 2026",
    "cmkamal.up.gov.in",
    "सीएम कमल योजना आधिकारिक वेबसाइट",
    "सीएम कमल योजना ऑनलाइन आवेदन",
    "सीएम कमल योजना पात्रता",
    "सीएम कमल योजना दस्तावेज",
    "सीएम कमल योजना स्टेटस कैसे चेक करें",
    "सीएम कमल योजना हेल्पलाइन नंबर 1076",
    "UP women entrepreneurship scheme 2026",
    "Mukhyamantri Karmasheel Atmanirbhar Mahila Labh Yojana",
  ],
  authors: [{ name: "HireOrbitAI संपादकीय एवं सरकारी योजना डेस्क" }],
  alternates: {
    canonical: canonicalUrl,
    languages: {
      "hi-IN": canonicalUrl,
    },
  },
  openGraph: {
    title:
      "सीएम कमल योजना 2026 (CM KAMAL Yojana): आधिकारिक लिंक, पात्रता, ₹20,000 अनुदान व आवेदन गाइड",
    description:
      "यूपी मुख्यमंत्री कर्मशील आत्मनिर्भर महिला लाभ योजना की पूरी जानकारी हिंदी में — आधिकारिक पोर्टल cmkamal.up.gov.in, दस्तावेज, 16 कार्य क्षेत्र, स्टेटस चेक व हेल्पलाइन 1076।",
    url: canonicalUrl,
    siteName: "HireOrbitAI",
    type: "article",
    locale: "hi_IN",
    publishedTime: SCHEME_META.publishedIso,
    modifiedTime: SCHEME_META.lastUpdatedIso,
  },
  twitter: {
    card: "summary_large_image",
    title: "सीएम कमल योजना 2026 हिंदी गाइड | आधिकारिक लिंक cmkamal.up.gov.in",
    description:
      "₹20,000 अनुदान, ₹5–10 लाख वैकल्पिक ऋण, पात्रता जांच, दस्तावेज और चरण-दर-चरण आवेदन प्रक्रिया।",
    creator: "@hireorbitai",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const TOC_LINKS = [
  { id: "overview", label: "संक्षिप्त विवरण तालिका" },
  { id: "what-is-it", label: "सीएम कमल योजना क्या है?" },
  { id: "benefits", label: "₹20,000 अनुदान व ₹5–10 लाख लोन" },
  { id: "eligibility", label: "पात्रता व अपात्रता नियम" },
  { id: "eligibility-checker", label: "पात्रता जांचें (टूल)" },
  { id: "documents", label: "आवश्यक दस्तावेज" },
  { id: "sectors", label: "सभी 16 व्यवसाय क्षेत्र" },
  { id: "how-to-apply", label: "ऑनलाइन आवेदन कैसे करें?" },
  { id: "status-check", label: "आवेदन स्थिति व DBT जांच" },
  { id: "safety", label: "फ़र्ज़ी साइटों से सावधानी" },
  { id: "helpline", label: "हेल्पलाइन 1076 व शिकायत" },
  { id: "official-links", label: "सभी आधिकारिक सरकारी लिंक" },
  { id: "faq", label: "अक्सर पूछे जाने वाले प्रश्न" },
];

const ELIGIBLE_LIST = [
  "आवेदक उत्तर प्रदेश राज्य की स्थायी निवासी महिला होनी चाहिए।",
  "आयु 1 जनवरी 2027 को न्यूनतम 18 वर्ष और अधिकतम 60 वर्ष के बीच होनी चाहिए।",
  "महिला का नाम उत्तर प्रदेश की मतदाता सूची (Voter List) में दर्ज होना चाहिए, अथवा फॉर्म-6 (Form-6) आवेदन की वैध रसीद होनी चाहिए।",
  "एक परिवार से केवल एक ही महिला सदस्य को इस योजना का लाभ मिल सकता है।",
  "आवेदक के पास स्वयं के नाम से सक्रिय एवं आधार-सीडेड (DBT सक्षम) बैंक खाता होना आवश्यक है।",
  "स्वयं सहायता समूह (SHG) से जुड़ी महिलाएं, निराश्रित/विधवा पेंशन एवं दिव्यांग पेंशन प्राप्त महिलाएं भी शर्तें पूरी होने पर आवेदन कर सकती हैं।",
  "संविदा या आउटसोर्सिंग पर कार्यरत महिलाएं (जो नियमित सरकारी काडर में नहीं हैं) अन्य पात्रता मानदंड पूरे करने पर पात्र हैं।",
];

const INELIGIBLE_LIST = [
  "केंद्र सरकार या राज्य सरकार की नियमित/स्थायी कर्मचारी महिलाएं।",
  "सार्वजनिक उपक्रमों (PSU), स्वायत्त निकायों अथवा स्थानीय निकायों के नियमित सरकारी कर्मचारी।",
  "आयकर दाता (Income Tax Payer) महिलाएं या वे परिवार जिनकी आय कर योग्य सीमा के अंतर्गत आती है।",
  "एक ही परिवार की दूसरी महिला सदस्य (जब परिवार में से किसी एक को पहले ही लाभ/स्वीकृति मिल चुकी हो)।",
  "अन्य राज्यों की निवासी महिलाएं (जो उत्तर प्रदेश की स्थायी निवासी/मतदाता नहीं हैं)।",
];

const REQUIRED_DOCS = [
  {
    title: "आधार कार्ड (Aadhaar Card)",
    note: "अनिवार्य — ऑनलाइन e-KYC और पहचान सत्यापन के लिए।",
  },
  {
    title: "मतदाता पहचान पत्र (Voter ID / EPIC) या फॉर्म-6 रसीद",
    note: "यूपी की मतदाता सूची में पंजीकरण की पुष्टि हेतु।",
  },
  {
    title: "आधार-लिंक्ड बैंक खाता पासबुक",
    note: "खाता स्वयं आवेदक महिला के नाम पर हो और NPCI/DBT सीडिंग सक्रिय हो।",
  },
  {
    title: "आधार से जुड़ा सक्रिय मोबाइल नंबर",
    note: "e-KYC और अंतिम आवेदन OTP सत्यापन के लिए।",
  },
  {
    title: "यूपी फैमिली आईडी / राशन कार्ड (यदि उपलब्ध हो)",
    note: "'एक परिवार – एक महिला' सत्यापन व पारिवारिक विवरण मिलान के लिए।",
  },
  {
    title: "पासपोर्ट साइज फोटो एवं निवास/आयु प्रमाण",
    note: "सत्यापन स्तर पर मांगे जाने पर तैयार रखें (जैसे पैन कार्ड, जन्म प्रमाण पत्र या शैक्षणिक प्रमाण पत्र)।",
  },
  {
    title: "स्व-घोषणा पत्र (ऑनलाइन सहमति)",
    note: "आयकरदाता न होने, नियमित सरकारी नौकरी में न होने व परिवार से एकल आवेदन की घोषणा।",
  },
  {
    title: "कौशल प्रशिक्षण प्रमाण पत्र (यदि पहले से प्राप्त हो)",
    note: "दूसरी किस्त ₹10,000 व बैंक लोन प्रक्रिया में पूर्व मान्यता प्राप्त प्रशिक्षण होने पर सत्यापन हेतु।",
  },
];

const TRAINING_AGENCIES = [
  "उत्तर प्रदेश कौशल विकास मिशन (UP Skill Development Mission)",
  "राज्य ग्रामीण आजीविका मिशन (SRLM)",
  "जिला उद्योग एवं उद्यम प्रोत्साहन केंद्र (DI&EPC)",
  "औद्योगिक प्रशिक्षण संस्थान (ITI) एवं मान्यता प्राप्त पॉलिटेक्निक / व्यावसायिक संस्थान",
];

const SAFETY_TIPS = [
  {
    title: "केवल .gov.in / .nic.in डोमेन पर भरोसा करें",
    detail:
      "सीएम कमल योजना का असली पोर्टल केवल cmkamal.up.gov.in है। मिलता-जुलता नाम रखने वाली .com, .org या अनजान .in वेबसाइटों पर अपना आधार नंबर या OTP न भरें।",
  },
  {
    title: "किसी को भी शुल्क या कमीशन न दें",
    detail:
      "इस योजना का पंजीकरण पूर्णतः निःशुल्क (₹0) है। यदि कोई दलाल, ऑपरेटर या केंद्र आवेदन या पहली किस्त दिलाने के नाम पर पैसे मांगे, तो तुरंत सीएम हेल्पलाइन 1076 पर शिकायत करें।",
  },
  {
    title: "OTP कभी साझा न करें",
    detail:
      "सरकारी अधिकारी कभी भी फोन पर आपसे आधार OTP, बैंक पिन या पासवर्ड नहीं मांगते। e-KYC केवल स्वयं अधिकृत पोर्टल पर या अपनी उपस्थिति में ही पूरा करें।",
  },
  {
    title: "आवेदन से पहले DBT / आधार सीडिंग जांच लें",
    detail:
      "कई बार आवेदन स्वीकृत होने के बाद भी बैंक खाते में NPCI सीडिंग न होने के कारण ₹10,000 की किस्त रुक जाती है। myaadhaar.uidai.gov.in पर पहले ही स्थिति जांच लें।",
  },
];

export default function CmKamalYojanaPage() {
  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: "सीएम कमल योजना 2026: ऑनलाइन आवेदन, पात्रता, ₹20,000 अनुदान व आधिकारिक लिंक",
        inLanguage: "hi-IN",
        isPartOf: { "@id": `${siteUrl}/#website` },
        datePublished: SCHEME_META.publishedIso,
        dateModified: SCHEME_META.lastUpdatedIso,
        description:
          "उत्तर प्रदेश मुख्यमंत्री कर्मशील आत्मनिर्भर महिला लाभ योजना (CM KAMAL Yojana) की आधिकारिक वेबसाइट लिंक, पात्रता, दस्तावेज, 16 व्यवसाय क्षेत्र, आवेदन प्रक्रिया और हेल्पलाइन 1076।",
      },
      {
        "@type": "Article",
        "@id": `${canonicalUrl}#article`,
        mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
        headline:
          "सीएम कमल योजना 2026: ऑनलाइन आवेदन, पात्रता, ₹20,000 अनुदान व आधिकारिक वेबसाइट लिंक",
        description:
          "मुख्यमंत्री कर्मशील आत्मनिर्भर महिला लाभ योजना (cmkamal.up.gov.in) के बारे में प्रमाणित हिंदी मार्गदर्शिका: पात्रता मानदंड, आवश्यक दस्तावेज, 16 व्यवसाय क्षेत्र, आवेदन स्थिति व शिकायत निवारण।",
        inLanguage: "hi-IN",
        datePublished: SCHEME_META.publishedIso,
        dateModified: SCHEME_META.lastUpdatedIso,
        author: {
          "@type": "Organization",
          name: "HireOrbitAI संपादकीय एवं सरकारी योजना डेस्क",
          url: siteUrl,
        },
        publisher: {
          "@type": "Organization",
          name: "HireOrbitAI",
          url: siteUrl,
          logo: {
            "@type": "ImageObject",
            url: `${siteUrl}/favicon.ico`,
          },
        },
        about: { "@id": `${canonicalUrl}#service` },
        citation: DATA_SOURCES.map((s) => s.url),
      },
      {
        "@type": "GovernmentService",
        "@id": `${canonicalUrl}#service`,
        name: "मुख्यमंत्री कर्मशील आत्मनिर्भर महिला लाभ योजना (CM KAMAL Yojana)",
        alternateName: "CM KAMAL Yojana",
        serviceType: "महिला उद्यमिता एवं वित्तीय सहायता योजना",
        url: SCHEME_META.officialPortalUrl,
        areaServed: {
          "@type": "State",
          name: "Uttar Pradesh",
          containedInPlace: {
            "@type": "Country",
            name: "India",
          },
        },
        serviceOperator: {
          "@type": "GovernmentOrganization",
          name: "Government of Uttar Pradesh",
          url: "https://upcmo.up.nic.in/",
        },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: SCHEME_META.officialPortalUrl,
          servicePhone: {
            "@type": "ContactPoint",
            telephone: "+91-1076",
            contactType: "customer service",
            areaServed: "IN",
            availableLanguage: ["hi", "en"],
          },
        },
        audience: {
          "@type": "PeopleAudience",
          suggestedGender: "female",
          suggestedMinAge: 18,
          suggestedMaxAge: 60,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "होम",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "सरकारी डेस्क",
            item: `${siteUrl}/gov`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "सीएम कमल योजना 2026",
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        inLanguage: "hi-IN",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <main
      lang="hi"
      className={`${notoDevanagari.className} ${notoDevanagari.variable} min-h-screen bg-white text-zinc-900 selection:bg-emerald-200 pt-16 lg:pt-20 overflow-x-hidden`}
    >
      <Navigation variant="light" />
      <ReadingProgressStrip />

      {/* Server-rendered Schema.org JSON-LD (@graph) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      {/* TOP OFFICIAL PORTAL BAR — Immediately visible above the fold */}
      <div className="bg-gradient-to-r from-emerald-50 via-white to-amber-50 border-b border-emerald-200 sticky top-16 lg:top-20 z-30 backdrop-blur-md shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 border border-emerald-300 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 shrink-0">
              <ShieldCheck className="w-3.5 h-3.5" />
              आधिकारिक लिंक
            </span>
            <a
              href={SCHEME_META.officialPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-zinc-900 hover:text-emerald-700 underline underline-offset-4 decoration-emerald-600/60 truncate inline-flex items-center gap-1"
            >
              cmkamal.up.gov.in
              <ExternalLink className="w-3.5 h-3.5 shrink-0 text-emerald-700" />
            </a>
            <span className="hidden md:inline text-zinc-600">
              • आवेदन पूर्णतः निःशुल्क (₹0) • हेल्पलाइन:{" "}
              <strong className="text-amber-800">1076</strong>
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#official-links"
              className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-zinc-800 hover:text-zinc-950 border border-zinc-300 bg-white px-3 py-1.5 rounded-lg transition hover:bg-zinc-50"
            >
              सभी सरकारी लिंक
            </a>
            <a
              href={SCHEME_META.officialPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white transition shadow-sm"
            >
              आवेदन पोर्टल खोलें
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* HERO SECTION */}
      <section className="relative pt-10 pb-12 sm:pt-14 sm:pb-16 border-b border-zinc-200 bg-gradient-to-b from-emerald-50/50 via-white to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumbs */}
          <nav
            aria-label="ब्रेडक्रम्ब नेविगेशन"
            className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 mb-6"
          >
            <Link href="/" className="hover:text-zinc-900 transition">
              होम
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
            <Link href="/gov" className="hover:text-zinc-900 transition">
              सरकारी डेस्क
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
            <span className="text-emerald-700 font-semibold">
              सीएम कमल योजना 2026
            </span>
          </nav>

          {/* Top badges */}
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-300 px-3 py-1 text-xs font-bold text-amber-800">
              <Landmark className="w-3.5 h-3.5" />
              उत्तर प्रदेश सरकार की योजना
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 border border-zinc-200 px-3 py-1 text-xs text-zinc-700">
              <Calendar className="w-3.5 h-3.5 text-emerald-700" />
              अंतिम अद्यतन: {SCHEME_META.lastUpdatedDisplayHi}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Hero Main Text */}
            <div className="lg:col-span-8 space-y-6">
              <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-zinc-900 tracking-tight leading-[1.3]">
                सीएम कमल योजना 2026:{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-700 via-teal-700 to-amber-700">
                  आधिकारिक लिंक, ₹20,000 अनुदान, पात्रता व ऑनलाइन आवेदन
                </span>
              </h1>

              {/* Answer-First Summary Box (Featured Snippet / AI Overview Friendly) */}
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 sm:p-6 shadow-xs">
                <p className="text-sm sm:text-base lg:text-[1.05rem] text-zinc-800 leading-[1.85]">
                  <strong>सीएम कमल योजना</strong> (पूरा नाम:{" "}
                  <em>मुख्यमंत्री कर्मशील आत्मनिर्भर महिला लाभ योजना</em>) उत्तर
                  प्रदेश सरकार द्वारा महिलाओं को आत्मनिर्भर बनाने के लिए शुरू की
                  गई योजना है। इसके तहत पात्र महिलाओं को दो किस्तों में कुल{" "}
                  <strong className="text-emerald-800">₹20,000 का सरकारी अनुदान</strong>{" "}
                  (DBT द्वारा) तथा वैकल्पिक रूप से{" "}
                  <strong className="text-amber-800">₹5 लाख से ₹10 लाख तक का ऋण</strong>{" "}
                  पाने की सुविधा घोषित की गई है। ऑनलाइन आवेदन, स्टेटस जांच और
                  सत्यापित जानकारी केवल आधिकारिक सरकारी वेबसाइट{" "}
                  <a
                    href={SCHEME_META.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 font-bold underline underline-offset-4 hover:text-emerald-900"
                  >
                    cmkamal.up.gov.in
                  </a>{" "}
                  पर उपलब्ध है।
                </p>
              </div>

              {/* Primary CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={SCHEME_META.officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-sm transition"
                >
                  आधिकारिक वेबसाइट पर आवेदन करें
                  <ExternalLink className="w-4 h-4" />
                </a>
                <OfficialPortalCopyButton label="आधिकारिक लिंक कॉपी करें" />
                <a
                  href="#eligibility-checker"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 px-4 py-2.5 text-sm font-semibold text-amber-900 transition"
                >
                  <SearchCheck className="w-4 h-4" />
                  पात्रता जांचें
                </a>
              </div>

              {/* Independent Info Disclaimer Strip */}
              <div className="flex items-start gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-xs sm:text-sm text-zinc-700 leading-relaxed">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p>
                  <strong>महत्वपूर्ण सूचना:</strong> HireOrbitAI एक स्वतंत्र
                  सूचनात्मक पोर्टल है, यह कोई सरकारी वेबसाइट नहीं है। पंजीकरण के
                  लिए केवल आधिकारिक पोर्टल{" "}
                  <a
                    href={SCHEME_META.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 font-semibold underline underline-offset-2"
                  >
                    cmkamal.up.gov.in
                  </a>{" "}
                  या अधिकृत ग्राम सचिवालय / CSC केंद्र का ही उपयोग करें।
                </p>
              </div>
            </div>

            {/* Hero Right Official Links Quick Card */}
            <aside className="lg:col-span-4 rounded-3xl border border-emerald-200 bg-white p-5 sm:p-6 shadow-md space-y-4">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                <ShieldCheck className="w-5 h-5" />
                त्वरित आधिकारिक लिंक बॉक्स
              </div>

              <div className="space-y-2.5">
                {OFFICIAL_LINKS.slice(0, 5).map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 border transition ${
                      link.isPrimary
                        ? "bg-emerald-50 border-emerald-300 hover:bg-emerald-100"
                        : "bg-zinc-50 border-zinc-200 hover:border-emerald-400 hover:bg-emerald-50/40"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold text-zinc-900 truncate">
                        {link.labelHi}
                      </div>
                      <div className="text-[11px] text-emerald-700 font-mono truncate">
                        {link.displayUrl}
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-zinc-500 shrink-0" />
                  </a>
                ))}
              </div>

              <div className="pt-2 border-t border-zinc-200 flex items-center justify-between text-xs">
                <span className="text-zinc-600">
                  सीएम हेल्पलाइन (टोल-फ्री):{" "}
                  <strong className="text-amber-700 text-sm">1076</strong>
                </span>
                <a
                  href="#official-links"
                  className="text-emerald-700 hover:text-emerald-900 font-semibold"
                >
                  सभी 9 लिंक →
                </a>
              </div>
            </aside>
          </div>

          {/* Key Fact Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-10">
            <div className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5 shadow-sm">
              <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold mb-1.5">
                <IndianRupee className="w-4 h-4" />
                कुल सरकारी अनुदान
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900">
                ₹20,000
              </div>
              <div className="text-xs text-zinc-600 mt-1">
                2 किस्तों में (₹10,000 + ₹10,000)
              </div>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5 shadow-sm">
              <div className="flex items-center gap-2 text-amber-700 text-xs font-semibold mb-1.5">
                <Landmark className="w-4 h-4" />
                वैकल्पिक व्यवसाय ऋण
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900">
                ₹5–10 लाख
              </div>
              <div className="text-xs text-zinc-600 mt-1">
                ब्याज व गारंटी-मुक्त (शर्तों के अधीन)
              </div>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5 shadow-sm">
              <div className="flex items-center gap-2 text-sky-700 text-xs font-semibold mb-1.5">
                <Users className="w-4 h-4" />
                पात्र आयु व लक्ष्य
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900">
                18–60 वर्ष
              </div>
              <div className="text-xs text-zinc-600 mt-1">
                चरण-1 लक्ष्य: ~3 करोड़ महिलाएं
              </div>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5 shadow-sm">
              <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold mb-1.5">
                <ShieldCheck className="w-4 h-4" />
                आवेदन शुल्क
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900">
                ₹0 निःशुल्क
              </div>
              <div className="text-xs text-zinc-600 mt-1">
                ऑनलाइन व CSC दोनों माध्यम
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN ARTICLE CONTENT + STICKY TOC SIDEBAR */}
      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Main Column */}
            <article lang="hi" className="lg:col-span-8 space-y-12 sm:space-y-14 min-w-0">
              {/* Mobile Table of Contents */}
              <div className="lg:hidden rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-zinc-900 mb-3">
                  <BookOpen className="w-4 h-4 text-emerald-700" />
                  विषय-सूची (सीधे अनुभाग पर जाएं)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                  {TOC_LINKS.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="text-zinc-700 hover:text-emerald-700 py-1 px-2 rounded-lg hover:bg-white transition"
                    >
                      • {item.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* 1. OVERVIEW TABLE */}
              <section id="overview" className="scroll-mt-36 space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 leading-snug">
                  सीएम कमल योजना 2026: संक्षिप्त विवरण तालिका
                </h2>
                <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
                  नीचे दी गई तालिका में मुख्यमंत्री कर्मशील आत्मनिर्भर महिला लाभ
                  योजना से जुड़े सभी प्रमुख तथ्य, तिथियां, लाभ और आधिकारिक वेबसाइट
                  विवरण एक ही स्थान पर दिए गए हैं।
                </p>
                <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white shadow-sm">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead className="bg-zinc-100 border-b border-zinc-200">
                      <tr>
                        <th className="px-4 py-3 font-bold text-emerald-800 w-2/5">
                          विवरण बिंदु
                        </th>
                        <th className="px-4 py-3 font-bold text-zinc-900">
                          जानकारी
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200">
                      {SCHEME_OVERVIEW_ROWS.map((row) => (
                        <tr
                          key={row.labelHi}
                          className={
                            row.highlight ? "bg-emerald-50/70" : "hover:bg-zinc-50"
                          }
                        >
                          <th
                            scope="row"
                            className="px-4 py-3.5 font-semibold text-zinc-900 align-top"
                          >
                            {row.labelHi}
                          </th>
                          <td className="px-4 py-3.5 text-zinc-800 leading-relaxed align-top">
                            {row.labelHi === "आधिकारिक वेबसाइट" ? (
                              <a
                                href={SCHEME_META.officialPortalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-emerald-700 font-bold underline underline-offset-4 hover:text-emerald-900"
                              >
                                {row.valueHi}
                                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                              </a>
                            ) : (
                              row.valueHi
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 2. WHAT IS IT */}
              <section id="what-is-it" className="scroll-mt-36 space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 leading-snug">
                  सीएम कमल योजना (CM KAMAL Yojana) क्या है?
                </h2>
                <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
                  उत्तर प्रदेश सरकार द्वारा <strong>11 दिसंबर 2026</strong> को
                  घोषित की गई{" "}
                  <strong>मुख्यमंत्री कर्मशील आत्मनिर्भर महिला लाभ योजना</strong>{" "}
                  (जिसे संक्षेप में <strong>सीएम कमल योजना</strong> कहा जाता है)
                  राज्य की महिलाओं के आर्थिक सशक्तिकरण और स्थानीय स्वरोजगार को
                  बढ़ावा देने के लिए शुरू की गई है। योजना का आधिकारिक पोर्टल{" "}
                  <a
                    href={SCHEME_META.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 font-semibold underline underline-offset-4 hover:text-emerald-900"
                  >
                    cmkamal.up.gov.in
                  </a>{" "}
                  <strong>15 दिसंबर 2026</strong> से ऑनलाइन पंजीकरण के लिए
                  प्रारंभ किया गया।
                </p>
                <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
                  इस पहल के पहले चरण में उत्तर प्रदेश की लगभग{" "}
                  <strong>3 करोड़ पात्र महिलाओं</strong> को जोड़ने का लक्ष्य रखा
                  गया है। इसका मुख्य उद्देश्य ग्रामीण और शहरी दोनों क्षेत्रों की
                  महिलाओं को सिलाई, डेयरी, खाद्य प्रसंस्करण, ब्यूटी पार्लर,
                  हस्तशिल्प, खुदरा व्यापार और अन्य स्थानीय उद्यम शुरू करने या
                  आगे बढ़ाने के लिए सीधी वित्तीय सहायता एवं कौशल प्रशिक्षण से
                  जोड़ना है।
                </p>
              </section>

              {/* 3. BENEFITS BREAKDOWN */}
              <section id="benefits" className="scroll-mt-36 space-y-5">
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 leading-snug">
                  वित्तीय सहायता व लाभ संरचना: ₹20,000 अनुदान और ₹5–10 लाख ऋण
                </h2>
                <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
                  सीएम कमल योजना के अंतर्गत सहायता को दो स्पष्ट हिस्सों में
                  समझा जा सकता है — पहला हिस्सा <strong>सरकारी अनुदान</strong>{" "}
                  है (जिसे वापस नहीं करना होता), और दूसरा हिस्सा{" "}
                  <strong>वैकल्पिक बैंक ऋण</strong> है।
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 space-y-2 shadow-sm">
                    <span className="inline-block text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                      पहली किस्त (अनुदान)
                    </span>
                    <div className="text-3xl font-extrabold text-zinc-900">
                      ₹10,000
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                      आवेदन के सत्यापन और स्वीकृति के बाद सीधे लाभार्थी महिला के
                      आधार-लिंक्ड बैंक खाते में <strong>DBT</strong> के माध्यम से
                      भेजी जाती है, ताकि प्रारंभिक स्वरोजगार गतिविधि शुरू की जा
                      सके।
                    </p>
                  </div>

                  <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 space-y-2 shadow-sm">
                    <span className="inline-block text-[11px] font-bold px-2.5 py-1 rounded-full bg-teal-100 text-teal-800 border border-teal-200">
                      दूसरी किस्त (अनुदान)
                    </span>
                    <div className="text-3xl font-extrabold text-zinc-900">
                      ₹10,000
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                      निर्धारित व्यवसाय/कार्य क्षेत्र चुनने, आवश्यक कौशल विकास
                      प्रशिक्षण पूरा करने तथा जिला स्तरीय समिति सत्यापन व बैंक
                      प्रक्रिया पूर्ण होने के पश्चात प्रदान की जाती है।
                    </p>
                  </div>

                  <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-5 space-y-2 shadow-sm">
                    <span className="inline-block text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                      वैकल्पिक बैंक ऋण
                    </span>
                    <div className="text-3xl font-extrabold text-zinc-900">
                      ₹5–10 लाख
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                      व्यवसाय बढ़ाने की इच्छुक महिलाओं के लिए पहले चरण में ₹5 लाख
                      तक और सफल पुनर्भुगतान पर ₹10 लाख तक ब्याज-मुक्त व
                      गारंटी-मुक्त ऋण (बैंक मूल्यांकन एवं शर्तों के अधीन)।
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">
                    <strong>स्पष्टीकरण:</strong> ₹5 लाख से ₹10 लाख का बैंक लोन
                    लेना <strong>पूर्णतः वैकल्पिक</strong> है। यह ₹20,000 के
                    सरकारी अनुदान से अलग व्यवस्था है। लोन स्वीकृति बैंक के
                    नियमों, व्यवसाय प्रस्ताव और सत्यापन पर निर्भर करती है।
                  </p>
                </div>
              </section>

              {/* 4. ELIGIBILITY & EXCLUSIONS */}
              <section id="eligibility" className="scroll-mt-36 space-y-5">
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 leading-snug">
                  सीएम कमल योजना पात्रता मानदंड एवं अपात्रता नियम
                </h2>
                <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
                  ऑनलाइन आवेदन भरने से पहले यह जांच लेना बहुत जरूरी है कि आप
                  सरकारी दिशा-निर्देशों के अनुसार पात्र हैं या नहीं:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5 space-y-3 shadow-sm">
                    <h3 className="text-lg font-bold text-emerald-800 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      कौन आवेदन कर सकता है? (पात्र)
                    </h3>
                    <ul className="space-y-2.5 text-sm text-zinc-800 leading-relaxed">
                      {ELIGIBLE_LIST.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-red-200 bg-red-50/40 p-5 space-y-3 shadow-sm">
                    <h3 className="text-lg font-bold text-red-700 flex items-center gap-2">
                      <XCircle className="w-5 h-5 shrink-0" />
                      कौन आवेदन नहीं कर सकता? (अपात्र)
                    </h3>
                    <ul className="space-y-2.5 text-sm text-zinc-800 leading-relaxed">
                      {INELIGIBLE_LIST.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Pensioner & Family rule clarification */}
                <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 space-y-3 text-sm text-zinc-700 leading-[1.85]">
                  <h3 className="text-base sm:text-lg font-bold text-zinc-900">
                    पेंशनभोगी परिवार व &ldquo;एक परिवार – एक महिला&rdquo; नियम की
                    विशेष जानकारी
                  </h3>
                  <p>
                    <strong>1. एक परिवार की परिभाषा:</strong> योजना के तहत एक
                    परिवार से केवल एक ही महिला सदस्य को लाभ दिया जाता है। सामान्य
                    दिशा-निर्देशों में पति-पत्नी, अविवाहित बच्चे और आश्रित
                    माता-पिता को एक परिवार माना जाता है। एक ही घर में एकाधिक
                    आवेदन होने पर सत्यापन में केवल एक पात्र सदस्य का चयन होता है।
                  </p>
                  <p>
                    <strong>2. सेवानिवृत्त पेंशनभोगी (Pensioners):</strong>{" "}
                    प्रतिबंध मुख्य रूप से <em>सक्रिय नियमित सरकारी सेवा</em>{" "}
                    कर रहे कर्मचारियों के लिए उल्लेखित है। अतः केवल पूर्व सेवा
                    के कारण कोई पेंशनभोगी परिवार स्वतः अयोग्य नहीं माना जाता;
                    परंतु यदि पेंशन या कुल पारिवारिक आय कर योग्य सीमा पार करती
                    है, तो आयकर दाता नियम के अंतर्गत अपात्रता लागू हो जाती है।
                  </p>
                </div>
              </section>

              {/* 5. INTERACTIVE ELIGIBILITY SELF-CHECKER */}
              <section id="eligibility-checker" className="scroll-mt-36">
                <EligibilitySelfChecker />
              </section>

              {/* 6. REQUIRED DOCUMENTS */}
              <section id="documents" className="scroll-mt-36 space-y-5">
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 leading-snug flex items-center gap-2.5">
                  <FileText className="w-7 h-7 text-emerald-700 shrink-0" />
                  सीएम कमल योजना के लिए आवश्यक दस्तावेज
                </h2>
                <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
                  आवेदन प्रक्रिया को सरल और डिजिटल रखा गया है। पंजीकरण करते समय
                  नीचे दिए गए दस्तावेज अपने पास रखें ताकि OTP व विवरण सत्यापन
                  बिना रुकावट पूरा हो सके:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {REQUIRED_DOCS.map((doc, idx) => (
                    <div
                      key={doc.title}
                      className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm flex items-start gap-3"
                    >
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-zinc-900 leading-snug">
                          {doc.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-zinc-600 mt-1 leading-relaxed">
                          {doc.note}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 7. 16 ELIGIBLE BUSINESS SECTORS + SKILL TRAINING */}
              <section id="sectors" className="scroll-mt-36 space-y-5">
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 leading-snug">
                  सभी 16 पात्र व्यवसाय क्षेत्र (जिनमें से एक चुनना होता है)
                </h2>
                <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
                  पोर्टल पर आधार e-KYC के बाद आवेदक को{" "}
                  <strong>प्रस्तावित कार्य क्षेत्र व व्यवसाय</strong> के अंतर्गत
                  इन 16 क्षेत्रों में से अपना क्षेत्र चुनना होता है। चुनने के बाद
                  उस क्षेत्र से जुड़े उप-व्यवसायों की सूची खुलती है। आप नीचे
                  खोजकर या फ़िल्टर करके सही श्रेणी देख सकती हैं:
                </p>

                <SectorExplorer />

                <div className="rounded-2xl border border-sky-200 bg-sky-50 p-5 space-y-3 mt-4">
                  <h3 className="text-base sm:text-lg font-bold text-sky-900 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-sky-700 shrink-0" />
                    कौशल विकास प्रशिक्षण संस्थाएं (दूसरी किस्त हेतु सहायक)
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-800 leading-relaxed">
                    यदि आपके पास पहले से किसी सरकारी मान्यता प्राप्त योजना या
                    संस्थान से संबंधित ट्रेड का वैध प्रमाण पत्र है, तो सत्यापन के
                    बाद दोबारा प्रशिक्षण से छूट मिल सकती है। अन्यथा निम्नलिखित
                    अधिकृत एजेंसियों के माध्यम से प्रशिक्षण कराया जाता है:
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-zinc-800">
                    {TRAINING_AGENCIES.map((agency) => (
                      <li key={agency} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
                        <span>{agency}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* 8. STEP-BY-STEP APPLICATION PROCESS */}
              <section id="how-to-apply" className="scroll-mt-36 space-y-5">
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 leading-snug flex items-center gap-2.5">
                  <ClipboardList className="w-7 h-7 text-emerald-700 shrink-0" />
                  सीएम कमल योजना ऑनलाइन आवेदन प्रक्रिया (चरण-दर-चरण)
                </h2>
                <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
                  आप घर बैठे मोबाइल फोन या कंप्यूटर से नीचे दिए गए 7 सरल चरणों
                  का पालन करके अपना निःशुल्क ऑनलाइन पंजीकरण कर सकती हैं:
                </p>

                <ol className="space-y-4">
                  {APPLICATION_STEPS.map((item) => (
                    <li
                      key={item.step}
                      className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm flex items-start gap-4"
                    >
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-emerald-600 text-white font-extrabold text-sm shrink-0 shadow-xs">
                        {item.step}
                      </span>
                      <div className="space-y-1.5 min-w-0">
                        <h3 className="text-base sm:text-lg font-bold text-zinc-900 leading-snug">
                          {item.titleHi}
                        </h3>
                        <p className="text-sm text-zinc-700 leading-[1.8]">
                          {item.detailHi}
                        </p>
                        {item.tipHi && (
                          <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1 inline-block font-medium mt-1">
                            सुझाव: {item.tipHi}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={SCHEME_META.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition shadow-sm"
                  >
                    सीधे cmkamal.up.gov.in खोलें
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href="https://voters.eci.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white hover:bg-zinc-50 px-4 py-3 text-sm font-semibold text-zinc-800 transition shadow-sm"
                  >
                    वोटर लिस्ट / फॉर्म-6 जांचें
                    <ExternalLink className="w-4 h-4 text-zinc-500" />
                  </a>
                </div>
              </section>

              {/* 9. APPLICATION STATUS & DBT CHECK */}
              <section id="status-check" className="scroll-mt-36 space-y-5">
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 leading-snug">
                  आवेदन की स्थिति (Application Status) और DBT भुगतान कैसे जांचें?
                </h2>
                <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
                  फॉर्म जमा करने के बाद आप अपने आवेदन की स्थिति ऑनलाइन देख सकती
                  हैं:
                </p>

                <ol className="list-decimal pl-6 space-y-2 text-sm sm:text-base text-zinc-800 leading-[1.8]">
                  <li>
                    आधिकारिक पोर्टल{" "}
                    <a
                      href={SCHEME_META.officialPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 font-semibold underline underline-offset-4"
                    >
                      cmkamal.up.gov.in
                    </a>{" "}
                    खोलें और मेनू में{" "}
                    <strong>&ldquo;आवेदन की स्थिति&rdquo;</strong> विकल्प पर
                    क्लिक करें।
                  </li>
                  <li>
                    अपना <strong>आवेदन नंबर (Application Number)</strong> या{" "}
                    <strong>पंजीकृत मोबाइल नंबर</strong> दर्ज करें।
                  </li>
                  <li>
                    स्क्रीन पर दिख रहा कैप्चा कोड भरें और <strong>Search</strong>{" "}
                    पर क्लिक करें।
                  </li>
                  <li>
                    अपनी आधार-बैंक सीडिंग जांचने के लिए{" "}
                    <a
                      href="https://myaadhaar.uidai.gov.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 font-semibold underline underline-offset-4"
                    >
                      myaadhaar.uidai.gov.in
                    </a>{" "}
                    और DBT भुगतान ट्रैक करने के लिए{" "}
                    <a
                      href="https://pfms.nic.in/SitePages/DBT_StatusTracker.aspx"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 font-semibold underline underline-offset-4"
                    >
                      PFMS DBT Status Tracker
                    </a>{" "}
                    का उपयोग करें।
                  </li>
                </ol>

                <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white shadow-sm">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead className="bg-zinc-100 border-b border-zinc-200">
                      <tr>
                        <th className="px-4 py-3 font-bold text-emerald-800">
                          पोर्टल स्टेटस
                        </th>
                        <th className="px-4 py-3 font-bold text-zinc-900">अर्थ</th>
                        <th className="px-4 py-3 font-bold text-amber-800">
                          आप क्या करें?
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200">
                      {STATUS_MEANINGS.map((row) => (
                        <tr key={row.statusLabel} className="hover:bg-zinc-50">
                          <td className="px-4 py-3 font-bold text-zinc-900 whitespace-nowrap align-top">
                            {row.statusLabel}
                          </td>
                          <td className="px-4 py-3 text-zinc-700 leading-relaxed align-top">
                            {row.meaningHi}
                          </td>
                          <td className="px-4 py-3 text-zinc-800 leading-relaxed align-top">
                            {row.actionHi}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 10. SCAM WARNING & SAFETY */}
              <section id="safety" className="scroll-mt-36 space-y-5">
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 leading-snug flex items-center gap-2.5">
                  <AlertTriangle className="w-7 h-7 text-amber-600 shrink-0" />
                  फ़र्ज़ी वेबसाइटों एवं ठगी से सावधान (सुरक्षा गाइड)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SAFETY_TIPS.map((tip) => (
                    <div
                      key={tip.title}
                      className="rounded-2xl border border-amber-200 bg-amber-50 p-5 space-y-2 shadow-sm"
                    >
                      <h3 className="text-base font-bold text-amber-900 leading-snug">
                        {tip.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-800 leading-relaxed">
                        {tip.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 11. HELPLINE & GRIEVANCE */}
              <section id="helpline" className="scroll-mt-36 space-y-5">
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 leading-snug flex items-center gap-2.5">
                  <PhoneCall className="w-7 h-7 text-emerald-700 shrink-0" />
                  हेल्पलाइन नंबर एवं शिकायत निवारण (Helpline 1076)
                </h2>
                <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
                  आवेदन भरने में तकनीकी समस्या हो, कोई अनधिकृत शुल्क मांगे, या
                  सत्यापन लंबे समय से लंबित हो — तो सोशल मीडिया पर मिलने वाले
                  अनजान नंबरों के बजाय केवल नीचे दिए गए आधिकारिक माध्यमों का ही
                  उपयोग करें:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 space-y-2 shadow-sm">
                    <div className="text-xs font-bold text-emerald-800 uppercase tracking-wide">
                      उत्तर प्रदेश सीएम हेल्पलाइन (टोल-फ्री)
                    </div>
                    <div className="text-3xl font-extrabold text-zinc-900 tracking-wide">
                      <a href="tel:1076" className="hover:text-emerald-700 transition">
                        {SCHEME_META.helplineNumber}
                      </a>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                      योजना संबंधी जानकारी, देरी या अवैध शुल्क वसूली की शिकायत
                      सीधे दर्ज करने हेतु।
                    </p>
                  </div>

                  <div className="rounded-2xl border border-zinc-200 bg-white p-5 space-y-2 text-sm text-zinc-800 leading-relaxed shadow-sm">
                    <div className="font-bold text-zinc-900">
                      जनसुनवाई – समाधान (IGRS UP) एवं कार्यालय संपर्क
                    </div>
                    <p className="text-xs sm:text-sm">
                      पोर्टल:{" "}
                      <a
                        href="https://jansunwai.up.nic.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 font-semibold underline underline-offset-2"
                      >
                        jansunwai.up.nic.in
                      </a>
                    </p>
                    <p className="text-xs sm:text-sm">
                      तकनीकी ईमेल:{" "}
                      <a
                        href={`mailto:${SCHEME_META.igrsEmail}`}
                        className="text-emerald-700 hover:underline"
                      >
                        {SCHEME_META.igrsEmail}
                      </a>
                    </p>
                    <p className="text-xs sm:text-sm">
                      सीएमओ ईमेल:{" "}
                      <a
                        href={`mailto:${SCHEME_META.cmoEmail}`}
                        className="text-emerald-700 hover:underline"
                      >
                        {SCHEME_META.cmoEmail}
                      </a>
                    </p>
                    <p className="text-xs text-zinc-600">
                      पता: {SCHEME_META.cmoAddressHi}
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  स्थानीय सहायता के लिए आप अपने <strong>ग्राम सचिवालय</strong>,{" "}
                  <strong>ब्लॉक कार्यालय</strong>,{" "}
                  <strong>जिला प्रोबेशन अधिकारी कार्यालय</strong> अथवा{" "}
                  <strong>नगर निकाय कार्यालय</strong> में भी संपर्क कर सकती हैं।
                </p>
              </section>

              {/* 12. ALL OFFICIAL LINKS DIRECTORY */}
              <section id="official-links" className="scroll-mt-36 space-y-5">
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 leading-snug">
                  सभी आधिकारिक वेबसाइट और महत्वपूर्ण सरकारी लिंक
                </h2>
                <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
                  नीचे दिए गए सभी लिंक सीधे सत्यापित{" "}
                  <code className="px-1.5 py-0.5 rounded bg-zinc-100 border border-zinc-200 text-emerald-800 text-xs">
                    .gov.in
                  </code>{" "}
                  /{" "}
                  <code className="px-1.5 py-0.5 rounded bg-zinc-100 border border-zinc-200 text-emerald-800 text-xs">
                    .nic.in
                  </code>{" "}
                  / सरकारी ज्ञान पोर्टल से जुड़े हैं:
                </p>
                <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white shadow-sm">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead className="bg-zinc-100 border-b border-zinc-200">
                      <tr>
                        <th className="px-4 py-3 font-bold text-emerald-800">
                          पोर्टल का नाम
                        </th>
                        <th className="px-4 py-3 font-bold text-zinc-900">
                          उपयोग
                        </th>
                        <th className="px-4 py-3 font-bold text-amber-800 text-right">
                          सीधा लिंक
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200">
                      {OFFICIAL_LINKS.map((item) => (
                        <tr
                          key={item.id}
                          className={
                            item.isPrimary ? "bg-emerald-50/70" : "hover:bg-zinc-50"
                          }
                        >
                          <td className="px-4 py-3.5 align-top">
                            <div className="font-bold text-zinc-900 leading-snug">
                              {item.labelHi}
                            </div>
                            <span className="inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-700">
                              {item.badgeHi}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-zinc-700 text-xs sm:text-sm leading-relaxed align-top">
                            {item.purposeHi}
                          </td>
                          <td className="px-4 py-3.5 text-right align-top whitespace-nowrap">
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                                item.isPrimary
                                  ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs"
                                  : "bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100"
                              }`}
                            >
                              {item.displayUrl}
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 13. FAQ SECTION (100% SSR HTML via native <details>) */}
              <section id="faq" className="scroll-mt-36 space-y-5">
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 leading-snug">
                  अक्सर पूछे जाने वाले प्रश्न (FAQ)
                </h2>
                <div className="space-y-3">
                  {FAQ_ITEMS.map((faq, idx) => (
                    <details
                      key={faq.question}
                      open={idx < 2}
                      className="group rounded-2xl border border-zinc-200 bg-white overflow-hidden open:border-emerald-400 shadow-xs"
                    >
                      <summary className="list-none flex items-center justify-between gap-4 px-5 py-4 cursor-pointer select-none font-bold text-sm sm:text-base text-zinc-900 hover:bg-zinc-50 transition">
                        <span>{faq.question}</span>
                        <ChevronDown className="w-4 h-4 text-emerald-700 shrink-0 transition-transform duration-200 group-open:rotate-180" />
                      </summary>
                      <div className="px-5 pb-5 pt-2 text-sm text-zinc-700 leading-[1.85] border-t border-zinc-100 bg-zinc-50/50">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </section>

              {/* Share Section */}
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-6 space-y-3">
                <h3 className="text-base sm:text-lg font-bold text-zinc-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-700" />
                  यह उपयोगी जानकारी परिवार और स्वयं सहायता समूहों में साझा करें
                </h3>
                <ShareHindiPageButtons
                  pageUrl={canonicalUrl}
                  title="सीएम कमल योजना 2026: ऑनलाइन आवेदन, पात्रता, ₹20,000 अनुदान व आधिकारिक लिंक"
                />
              </div>

              {/* Editorial Attribution, Sources & Disclaimer (E-E-A-T Trust Signals) */}
              <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 sm:p-7 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-zinc-200">
                  <div>
                    <div className="text-sm font-bold text-zinc-900">
                      संपादकीय स्रोत एवं पारदर्शिता विवरण
                    </div>
                    <p className="text-xs text-zinc-600 mt-0.5">
                      संकलन: HireOrbitAI सरकारी योजना एवं करियर सूचना डेस्क •
                      अंतिम समीक्षा: {SCHEME_META.lastUpdatedDisplayHi}
                    </p>
                  </div>
                  <Link
                    href="/disclaimer"
                    className="text-xs font-semibold text-emerald-700 hover:underline self-start sm:self-center"
                  >
                    पूर्ण अस्वीकरण पढ़ें →
                  </Link>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-zinc-800 uppercase tracking-wide">
                    संदर्भ व सत्यापित सरकारी स्रोत
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-zinc-600">
                    {DATA_SOURCES.map((src) => (
                      <li key={src.url}>
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-emerald-700 transition"
                        >
                          <span>• {src.name}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs text-zinc-600 leading-relaxed pt-2 border-t border-zinc-200">
                  <strong>अस्वीकरण (Disclaimer):</strong> यह पृष्ठ केवल जनहित
                  और सूचनात्मक उद्देश्य से तैयार किया गया है। HireOrbitAI का उत्तर
                  प्रदेश सरकार या किसी सरकारी विभाग से कोई आधिकारिक संबंध नहीं
                  है। सरकारी योजनाओं के नियमों, तिथियों व पात्रता मानदंडों में
                  परिवर्तन संभव है — अतः किसी भी निर्णय या आवेदन से पूर्व
                  आधिकारिक पोर्टल{" "}
                  <a
                    href={SCHEME_META.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 font-semibold underline underline-offset-2"
                  >
                    cmkamal.up.gov.in
                  </a>{" "}
                  पर नवीनतम निर्देश अवश्य सत्यापित करें।
                </p>
              </div>

              {/* Internal Links to Related HireOrbitAI Pages */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link
                  href="/gov"
                  className="group rounded-2xl border border-zinc-200 bg-white hover:border-emerald-400 hover:shadow-md p-5 transition flex items-center justify-between gap-4 shadow-sm"
                >
                  <div>
                    <div className="text-[11px] font-bold text-emerald-700 uppercase tracking-wide mb-1">
                      HireOrbitAI सरकारी डेस्क
                    </div>
                    <div className="text-base font-bold text-zinc-900 group-hover:text-emerald-800 transition">
                      नवीनतम सरकारी नौकरियां, एडमिट कार्ड व रिजल्ट 2026
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-emerald-700 shrink-0 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/blog/latest-govt-jobs-india-2026-recruitment-guide"
                  className="group rounded-2xl border border-zinc-200 bg-white hover:border-amber-400 hover:shadow-md p-5 transition flex items-center justify-between gap-4 shadow-sm"
                >
                  <div>
                    <div className="text-[11px] font-bold text-amber-700 uppercase tracking-wide mb-1">
                      करियर गाइड
                    </div>
                    <div className="text-base font-bold text-zinc-900 group-hover:text-amber-800 transition">
                      भारत में 2026 की प्रमुख सरकारी भर्तियां व तैयारी गाइड
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-amber-700 shrink-0 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>

            {/* Desktop Sticky Sidebar */}
            <aside className="hidden lg:block lg:col-span-4">
              <div className="sticky top-36 space-y-5">
                {/* Desktop TOC */}
                <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-5 space-y-3 shadow-xs">
                  <div className="flex items-center gap-2 text-sm font-bold text-zinc-900 pb-2 border-b border-zinc-200">
                    <BookOpen className="w-4 h-4 text-emerald-700" />
                    इस पृष्ठ पर (विषय-सूची)
                  </div>
                  <nav aria-label="विषय-सूची" className="space-y-1 text-xs">
                    {TOC_LINKS.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className="block py-1.5 px-2.5 rounded-lg text-zinc-700 hover:text-emerald-800 hover:bg-white transition"
                      >
                        {item.label}
                      </a>
                    ))}
                  </nav>
                </div>

                {/* Sticky Official CTA Box */}
                <div className="rounded-3xl border border-emerald-200 bg-gradient-to-b from-emerald-50 to-white p-5 space-y-3 shadow-md">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                    <ShieldCheck className="w-4 h-4" />
                    सीधा सरकारी पोर्टल
                  </div>
                  <div className="text-base font-bold text-zinc-900 leading-snug">
                    सीएम कमल योजना आधिकारिक वेबसाइट
                  </div>
                  <div className="text-xs font-mono text-emerald-800 bg-white border border-emerald-200 rounded-lg px-3 py-2">
                    https://cmkamal.up.gov.in/
                  </div>
                  <a
                    href={SCHEME_META.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white transition shadow-sm"
                  >
                    पोर्टल खोलें
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <OfficialPortalCopyButton className="w-full text-xs py-2" />
                  <p className="text-[11px] text-zinc-600 leading-relaxed">
                    आवेदन पूर्णतः निःशुल्क (₹0) है। हेल्पलाइन:{" "}
                    <strong className="text-amber-700">1076</strong>
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Footer variant="light" />
    </main>
  );
}
