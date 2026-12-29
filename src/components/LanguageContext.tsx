"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "np";

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
}

const LanguageContext = createContext<LangCtx>({
  lang: "en",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("webaagan_lang");
      if (saved === "en" || saved === "np") {
        setLangState(saved);
        document.documentElement.lang = saved === "np" ? "ne" : "en";
        document.documentElement.dataset.lang = saved;
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    if (typeof document !== "undefined") {
      document.documentElement.lang = next === "np" ? "ne" : "en";
      document.documentElement.dataset.lang = next;
    }
    try {
      window.localStorage.setItem("webaagan_lang", next);
    } catch {
      // ignore
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export const COPY = {
  en: {
    navHome: "Home",
    navServices: "Services",
    navProjects: "Projects",
    navAbout: "About",
    navContact: "Contact",
    startProject: "Start Project",

    // Hero
    heroTitle1: "Clean Websites Built to Bring",
    heroTitleEm: "Nepali Customers.",
    heroLead:
      "Fast, mobile-first websites with clear services, Google Maps, and 1-tap WhatsApp inquiries — crafted in Kohalpur for businesses across Nepal.",
    ctaQuote: "Get Free Quote",
    ctaReel: "60s Showreel",
    trust1: "Fast on Nepali 4G",
    trust2: "Google Maps Ready",
    trust3: "Launch in 7–14 Days",

    // Projects
    kPortfolio: "Our Work",
    projHeading1: "Live &",
    projHeadingEm: "Featured",
    projHeading2: "Projects",
    viewAllProjects: "View All Projects",

    // Client Focus
    kClientFirst: "For Your Business",
    cfHeading1: "See how your",
    cfHeadingEm: "business",
    cfHeading2: "looks online",

    // Services
    kServices: "Services & Pricing",
    svcHeading1: "Designed to",
    svcHeadingEm: "bring inquiries",
    svcLink: "Packages & NPR calculator",
    nprStripTitle: "Transparent Nepali Pricing — Starting from Rs. 14,999",
    nprStripSub: "Estimate your project cost in 3 clicks with zero hidden fees.",
    nprStripCta: "NPR Cost Estimator",

    // Contact
    contactKicker: "Contact WebAagan",
    contactMain: "Let’s build",
    contactItalic: "your website.",

    // Mobile Dock
    dockHome: "Home",
    dockWork: "Work",
    dockChat: "Chat",
    dockCall: "Call",
    dockQuote: "Quote",

    // Modal
    reelKicker: "WebAagan Studio Showreel",
    reelTitle: "60-Second Portfolio Walkthrough (Nepali)",
    reelFoot: "Want a custom preview like this for your business?",
  },
  np: {
    navHome: "होम",
    navServices: "सेवा र मूल्य",
    navProjects: "प्रोजेक्टहरू",
    navAbout: "हाम्रोबारे",
    navContact: "सम्पर्क",
    startProject: "प्रोजेक्ट सुरु",

    // Hero
    heroTitle1: "ग्राहक ल्याउने आधुनिक",
    heroTitleEm: "नेपाली बिजनेस वेबसाइट।",
    heroLead:
      "मोबाइलमा छिटो खुल्ने, Google Maps र सिधै WhatsApp बुकिङसहितको सफा वेबसाइट — कोहलपुरबाट सम्पूर्ण नेपालका बिजनेसका लागि।",
    ctaQuote: "फ्री कोटेसन",
    ctaReel: "६० सेकेन्ड डेमो",
    trust1: "4G मा छिटो खुल्ने",
    trust2: "Google Maps सेटअप",
    trust3: "७–१४ दिनमा तयार",

    // Projects
    kPortfolio: "हाम्रो काम",
    projHeading1: "लाइभ र",
    projHeadingEm: "प्रमुख",
    projHeading2: "प्रोजेक्टहरू",
    viewAllProjects: "सबै प्रोजेक्ट हेर्नुहोस्",

    // Client Focus
    kClientFirst: "तपाईंको बिजनेस अनुसार",
    cfHeading1: "तपाईंको",
    cfHeadingEm: "बिजनेस",
    cfHeading2: "अनलाइन कस्तो देखिन्छ?",

    // Services
    kServices: "सेवा र मूल्य",
    svcHeading1: "ग्राहक र कल",
    svcHeadingEm: "ल्याउने डिजाइन",
    svcLink: "प्याकेज र NPR क्याल्कुलेटर",
    nprStripTitle: "स्पष्ट नेपाली मूल्य — रु. १४,९९९ बाट सुरु",
    nprStripSub: "३ क्लिकमा वेबसाइटको अनुमानित खर्च हेर्नुहोस् — कुनै लुकेको शुल्क छैन।",
    nprStripCta: "NPR क्याल्कुलेटर",

    // Contact
    contactKicker: "WebAagan सम्पर्क",
    contactMain: "तपाईंको वेबसाइट",
    contactItalic: "सँगै बनाऔं।",

    // Mobile Dock
    dockHome: "होम",
    dockWork: "काम",
    dockChat: "WhatsApp",
    dockCall: "कल",
    dockQuote: "कोटेसन",

    // Modal
    reelKicker: "WebAagan स्टुडियो सोरिल",
    reelTitle: "६०-सेकेन्ड पोर्टफोलियो डेमो भिडियो (नेपाली)",
    reelFoot: "के तपाईंको बिजनेसको लागि पनि यस्तै डेमो चाहनुहुन्छ?",
  },
} as const;
