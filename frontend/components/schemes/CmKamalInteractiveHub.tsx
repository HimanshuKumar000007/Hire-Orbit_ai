"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Copy,
  Check,
  Search,
  ExternalLink,
  Share2,
  RotateCcw,
  ShieldCheck,
  MessageCircle,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import {
  ELIGIBLE_SECTORS,
  SCHEME_META,
  SECTOR_FILTERS,
} from "@/lib/schemes/cm-kamal-data";

export function ReadingProgressStrip() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-amber-400 via-emerald-400 to-teal-400 transition-[width] duration-100"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export function OfficialPortalCopyButton({
  className = "",
  label = "लिंक कॉपी करें",
}: {
  className?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SCHEME_META.officialPortalUrl);
      setCopied(true);
      toast.success("आधिकारिक लिंक कॉपी हो गया: cmkamal.up.gov.in");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error("लिंक कॉपी नहीं हो सका, कृपया मैन्युअल रूप से कॉपी करें।");
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-zinc-100 transition hover:bg-white/10 hover:border-emerald-400/40 cursor-pointer ${className}`}
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-emerald-400" />
          <span>कॉपी हो गया</span>
        </>
      ) : (
        <>
          <Copy className="w-4 h-4 text-zinc-300" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

export function ShareHindiPageButtons({ pageUrl, title }: { pageUrl: string; title: string }) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(pageUrl);
  const encodedText = encodeURIComponent(
    `${title}\nआधिकारिक वेबसाइट: ${SCHEME_META.officialPortalUrl}`
  );

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      toast.success("इस हिंदी गाइड का लिंक कॉपी हो गया!");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error("लिंक कॉपी नहीं हो सका।");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <a
        href={`https://wa.me/?text=${encodedText}%0A${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/15 border border-emerald-500/35 px-3.5 py-2 text-xs sm:text-sm font-semibold text-emerald-300 hover:bg-emerald-500/25 transition"
      >
        <MessageCircle className="w-4 h-4" />
        WhatsApp पर साझा करें
      </a>
      <a
        href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-xl bg-sky-500/15 border border-sky-500/35 px-3.5 py-2 text-xs sm:text-sm font-semibold text-sky-300 hover:bg-sky-500/25 transition"
      >
        <Send className="w-4 h-4" />
        Telegram
      </a>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-xl bg-white/5 border border-white/15 px-3.5 py-2 text-xs sm:text-sm font-semibold text-zinc-200 hover:bg-white/10 transition"
      >
        <Share2 className="w-4 h-4" />
        X / Twitter
      </a>
      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex items-center gap-2 rounded-xl bg-white/5 border border-white/15 px-3.5 py-2 text-xs sm:text-sm font-semibold text-zinc-200 hover:bg-white/10 transition cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 text-emerald-400" />
            कॉपी हुआ
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" />
            गाइड लिंक कॉपी करें
          </>
        )}
      </button>
    </div>
  );
}

interface CheckerQuestion {
  id: string;
  labelHi: string;
  helperHi: string;
  desired: "yes" | "no";
  hardFail?: boolean;
}

const CHECKER_QUESTIONS: CheckerQuestion[] = [
  {
    id: "resident",
    labelHi: "क्या आप उत्तर प्रदेश की स्थायी निवासी महिला हैं?",
    helperHi: "यह योजना केवल उत्तर प्रदेश राज्य की महिला आवेदकों के लिए है।",
    desired: "yes",
    hardFail: true,
  },
  {
    id: "age",
    labelHi: "क्या 1 जनवरी 2027 को आपकी आयु 18 से 60 वर्ष के बीच है?",
    helperHi: "निर्धारित आयु सीमा 18–60 वर्ष है।",
    desired: "yes",
    hardFail: true,
  },
  {
    id: "voter",
    labelHi: "क्या आपका नाम यूपी मतदाता सूची में है (या फॉर्म-6 आवेदन रसीद है)?",
    helperHi: "आवेदन के समय EPIC नंबर या वैध फॉर्म-6 रसीद मांगी जाती है।",
    desired: "yes",
  },
  {
    id: "familyOne",
    labelHi: "क्या आपके परिवार में से किसी अन्य महिला ने अभी तक इस योजना में लाभ/आवेदन नहीं लिया है?",
    helperHi: "नियम के अनुसार एक परिवार से केवल एक महिला पात्र है।",
    desired: "yes",
    hardFail: true,
  },
  {
    id: "govTax",
    labelHi: "क्या आप या आपके पति नियमित सरकारी कर्मचारी अथवा आयकर दाता (Income Tax Payer) हैं?",
    helperHi: "नियमित सरकारी कर्मचारी व आयकरदाता अपात्र हैं (संविदा/आउटसोर्स कर्मी सामान्यतः शामिल)।",
    desired: "no",
    hardFail: true,
  },
  {
    id: "bankAadhaar",
    labelHi: "क्या आपके पास स्वयं के नाम से आधार-सीडेड (DBT सक्रिय) बैंक खाता और लिंक मोबाइल नंबर है?",
    helperHi: "₹10,000 की किस्त DBT से सीधे आधार-लिंक्ड खाते में आती है।",
    desired: "yes",
  },
];

export function EligibilitySelfChecker() {
  const [answers, setAnswers] = useState<Record<string, "yes" | "no">>({});

  const answeredCount = Object.keys(answers).length;
  const totalCount = CHECKER_QUESTIONS.length;

  const result = useMemo(() => {
    if (answeredCount < totalCount) return null;
    const hardFails = CHECKER_QUESTIONS.filter(
      (q) => q.hardFail && answers[q.id] !== q.desired
    );
    const softFails = CHECKER_QUESTIONS.filter(
      (q) => !q.hardFail && answers[q.id] !== q.desired
    );

    if (hardFails.length > 0) {
      return {
        type: "ineligible" as const,
        title: "वर्तमान सामान्य नियमों के अनुसार अपात्र होने की संभावना",
        summary:
          "आपके द्वारा चुने गए उत्तरों के आधार पर मुख्य पात्रता शर्त पूरी नहीं हो रही है। फिर भी सटीक पुष्टि के लिए आधिकारिक पोर्टल के नवीनतम दिशा-निर्देश अवश्य पढ़ें।",
        issues: hardFails.map((q) => q.labelHi),
      };
    }

    if (softFails.length > 0) {
      return {
        type: "almost" as const,
        title: "आवेदन से पहले ये दस्तावेज़/सीडिंग पूरी करें",
        summary:
          "आप मुख्य पात्रता शर्तों को पूरा करती दिख रही हैं, लेकिन आवेदन या DBT किस्त के लिए नीचे दिए गए बिंदुओं को पहले तैयार कर लेना आवश्यक है।",
        issues: softFails.map((q) => q.helperHi),
      };
    }

    return {
      type: "eligible" as const,
      title: "आप प्रारंभिक रूप से पात्र प्रतीत होती हैं!",
      summary:
        "आपने सभी प्रमुख पात्रता शर्तें पूरी की हैं। अब बिना कोई शुल्क दिए सीधे आधिकारिक पोर्टल cmkamal.up.gov.in पर जाकर या नजदीकी ग्राम सचिवालय / CSC से आवेदन कर सकती हैं।",
      issues: [],
    };
  }, [answers, answeredCount, totalCount]);

  return (
    <div className="rounded-3xl border border-emerald-500/25 bg-zinc-900/70 p-5 sm:p-8 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            इंटरैक्टिव त्वरित जांच
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            क्या आप सीएम कमल योजना के लिए पात्र हैं? (30 सेकंड में जांचें)
          </h3>
        </div>
        {answeredCount > 0 && (
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex items-center gap-1.5 self-start sm:self-center text-xs font-semibold text-zinc-400 hover:text-white border border-white/10 rounded-lg px-3 py-1.5 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            रीसेट करें
          </button>
        )}
      </div>

      <div className="space-y-4">
        {CHECKER_QUESTIONS.map((q, idx) => {
          const val = answers[q.id];
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-white/10 bg-zinc-950/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <p className="text-sm sm:text-base font-semibold text-zinc-100 leading-relaxed">
                  <span className="text-emerald-400 mr-2">{idx + 1}.</span>
                  {q.labelHi}
                </p>
                <p className="text-xs text-zinc-400 leading-relaxed">{q.helperHi}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: "yes" }))}
                  className={`px-4 py-2 rounded-xl text-sm font-bold border transition cursor-pointer ${
                    val === "yes"
                      ? "bg-emerald-500 text-zinc-950 border-emerald-400"
                      : "bg-white/5 text-zinc-200 border-white/15 hover:bg-white/10"
                  }`}
                >
                  हाँ
                </button>
                <button
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: "no" }))}
                  className={`px-4 py-2 rounded-xl text-sm font-bold border transition cursor-pointer ${
                    val === "no"
                      ? "bg-amber-400 text-zinc-950 border-amber-300"
                      : "bg-white/5 text-zinc-200 border-white/15 hover:bg-white/10"
                  }`}
                >
                  नहीं
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress / Result Box */}
      <div className="mt-6">
        {!result ? (
          <p className="text-xs sm:text-sm text-zinc-400 text-center py-3 rounded-xl bg-white/[0.03] border border-white/5">
            परिणाम देखने के लिए सभी {totalCount} प्रश्नों के उत्तर चुनें ({answeredCount}/{totalCount} चयनित)।
          </p>
        ) : (
          <div
            className={`rounded-2xl p-5 border ${
              result.type === "eligible"
                ? "bg-emerald-500/10 border-emerald-500/40"
                : result.type === "almost"
                ? "bg-amber-500/10 border-amber-500/40"
                : "bg-red-500/10 border-red-500/40"
            }`}
          >
            <div className="flex items-start gap-3">
              {result.type === "eligible" ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
              ) : result.type === "almost" ? (
                <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
              )}
              <div className="space-y-2 flex-1">
                <h4 className="text-base sm:text-lg font-bold text-white">
                  {result.title}
                </h4>
                <p className="text-sm text-zinc-200 leading-relaxed">{result.summary}</p>
                {result.issues.length > 0 && (
                  <ul className="list-disc pl-5 text-xs sm:text-sm text-zinc-200 space-y-1 pt-1">
                    {result.issues.map((issue) => (
                      <li key={issue}>{issue}</li>
                    ))}
                  </ul>
                )}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={SCHEME_META.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-xs sm:text-sm font-bold text-zinc-950 hover:bg-emerald-400 transition"
                  >
                    आधिकारिक पोर्टल पर जाएं
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <span className="text-[11px] text-zinc-400">
                    *यह केवल मार्गदर्शक स्व-जांच है; अंतिम पात्रता निर्णय सरकारी सत्यापन के अधीन है।
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function SectorExplorer() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ELIGIBLE_SECTORS.filter((sector) => {
      const catMatch =
        activeCategory === "all" || sector.category === activeCategory;
      const textMatch =
        !q ||
        sector.nameHi.toLowerCase().includes(q) ||
        sector.nameEn.toLowerCase().includes(q) ||
        sector.examplesHi.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {SECTOR_FILTERS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-emerald-500 text-zinc-950 border-emerald-400"
                  : "bg-white/5 text-zinc-300 border-white/10 hover:bg-white/10"
              }`}
            >
              {cat.labelHi}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="व्यवसाय खोजें (जैसे सिलाई, डेयरी)..."
            aria-label="पात्र व्यवसाय क्षेत्र खोजें"
            className="w-full rounded-xl bg-zinc-900 border border-white/15 pl-10 pr-4 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-emerald-400/60"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6 text-center text-sm text-zinc-400">
          इस खोज के लिए कोई क्षेत्र नहीं मिला। कृपया अन्य शब्द आज़माएं या &ldquo;सभी 16 क्षेत्र&rdquo; चुनें।
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((sector) => (
            <div
              key={sector.id}
              className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4 hover:border-emerald-500/40 transition flex flex-col justify-between gap-2"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                    {sector.id}
                  </span>
                  <span className="text-[11px] text-zinc-500 font-medium truncate">
                    {sector.nameEn}
                  </span>
                </div>
                <h4 className="text-base font-bold text-white leading-snug mb-1.5">
                  {sector.nameHi}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {sector.examplesHi}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
