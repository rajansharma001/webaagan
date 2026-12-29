"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Script from "next/script";

export type Lang = "en" | "np";

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
}

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement: new (
          options: {
            pageLanguage: string;
            includedLanguages: string;
            autoDisplay?: boolean;
          },
          elementId: string
        ) => unknown;
      };
    };
  }
}

const LanguageContext = createContext<LangCtx>({
  lang: "en",
  setLang: () => {},
});

function setGoogleTranslateCookie(targetLang: "en" | "ne") {
  if (typeof document === "undefined") return;
  const host = window.location.hostname;
  const val = targetLang === "ne" ? "/en/ne" : "/en/en";
  const expires =
    targetLang === "ne"
      ? `; max-age=${60 * 60 * 24 * 30}`
      : "; expires=Thu, 01 Jan 1970 00:00:00 GMT";

  document.cookie = `googtrans=${val}; path=/${expires}`;
  if (host && host !== "localhost" && !/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
    document.cookie = `googtrans=${val}; path=/; domain=.${host}${expires}`;
  }
}

function triggerGoogleCombo(targetLang: "en" | "ne", retries = 12) {
  if (typeof document === "undefined") return;
  const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
  if (combo) {
    combo.value = targetLang;
    combo.dispatchEvent(new Event("change", { bubbles: true }));
    return;
  }
  if (retries > 0) {
    window.setTimeout(() => triggerGoogleCombo(targetLang, retries - 1), 250);
  }
}

function readInitialLang(): Lang {
  if (typeof document === "undefined") return "en";
  try {
    if (document.cookie.includes("googtrans=/en/ne")) return "np";
    const saved = window.localStorage.getItem("webaagan_lang");
    if (saved === "np") return "np";
  } catch {
    // ignore
  }
  return "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (!window.google?.translate?.TranslateElement) return;
      const mount = document.getElementById("google_translate_element");
      if (!mount || mount.childElementCount > 0) return;
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,ne",
          autoDisplay: false,
        },
        "google_translate_element"
      );
    };

    const initial = readInitialLang();
    setLangState(initial);
    document.documentElement.dataset.lang = initial;
    if (initial === "np") {
      setGoogleTranslateCookie("ne");
      triggerGoogleCombo("ne", 16);
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    if (typeof document !== "undefined") {
      document.documentElement.dataset.lang = next;
    }
    try {
      window.localStorage.setItem("webaagan_lang", next);
    } catch {
      // ignore
    }

    if (next === "np") {
      setGoogleTranslateCookie("ne");
      triggerGoogleCombo("ne", 14);
    } else {
      setGoogleTranslateCookie("en");
      // Reset back to crisp original English cleanly
      const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
      if (combo) {
        combo.value = "en";
        combo.dispatchEvent(new Event("change", { bubbles: true }));
      }
      // If Google Translate wrapped text nodes in <font>, a clean reload guarantees 100% original English
      if (document.documentElement.classList.contains("translated-ltr")) {
        window.location.reload();
      }
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      <div
        id="google_translate_element"
        className="gt-hidden-mount notranslate"
        aria-hidden="true"
      />
      <Script
        src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
        strategy="afterInteractive"
      />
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
    heroTitle1: "Websites Built to Bring",
    heroTitleEm: "Nepali Customers.",
    heroLead:
      "Fast, mobile-first websites with clear services, Google Maps, and 1-tap WhatsApp inquiries — designed to turn visitors into real calls.",
    ctaQuote: "Get Free Quote",
    ctaReel: "60s Showreel",
    m1Val: "4G Fast",
    m1Sub: "Mobile-first speed",
    m2Val: "Google Maps",
    m2Sub: "Easy to find",
    m3Val: "7–14 Days",
    m3Sub: "Ready to launch",
    kPortfolio: "Our Work",
    projHeading1: "Selected",
    projHeadingEm: "Client",
    projHeading2: "Projects",
    viewAllProjects: "View All Projects",
    kClientFirst: "For Your Business",
    cfHeading1: "See how your",
    cfHeadingEm: "business",
    cfHeading2: "looks online",
    kServices: "Services & Pricing",
    svcHeading1: "Designed to",
    svcHeadingEm: "bring inquiries",
    svcLink: "Packages & NPR calculator",
    nprStripTitle: "All-Inclusive Nepali Packages — Starting from Rs. 19,999",
    nprStripSub: "Includes Domain, Hosting, 90+ PageSpeed, Google Search Console, SEO, Google Maps & custom Linktree.",
    nprStripCta: "NPR Cost Estimator",
    contactKicker: "Contact WebAagan",
    contactMain: "Let’s build",
    contactItalic: "your website.",
    dockHome: "Home",
    dockWork: "Work",
    dockChat: "Chat",
    dockCall: "Call",
    dockQuote: "Quote",
    reelKicker: "WebAagan Studio Showreel",
    reelTitle: "60-Second Portfolio Walkthrough (Nepali)",
    reelFoot: "Want a custom preview like this for your business?",
  },
} as const;
