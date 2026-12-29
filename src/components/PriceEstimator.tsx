"use client";

import React, { useState } from "react";
import { BRAND, buildWhatsAppUrl } from "@/data/webaagan";
import { useLanguage } from "./LanguageContext";
import { trackEvent } from "./AnalyticsScripts";

interface SiteType {
  id: string;
  nameEn: string;
  nameNp: string;
  base: number;
  daysEn: string;
  daysNp: string;
}

const SITE_TYPES: SiteType[] = [
  {
    id: "starter",
    nameEn: "Starter Business Site",
    nameNp: "स्टार्टर बिजनेस साइट",
    base: 14999,
    daysEn: "7–10 days",
    daysNp: "७–१० दिन",
  },
  {
    id: "growth",
    nameEn: "Multi-Page Growth Site",
    nameNp: "मल्टी-पेज ग्रोथ साइट",
    base: 29999,
    daysEn: "10–14 days",
    daysNp: "१०–१४ दिन",
  },
  {
    id: "portal",
    nameEn: "NGO / School Portal",
    nameNp: "NGO / स्कुल पोर्टल",
    base: 39999,
    daysEn: "2–3 weeks",
    daysNp: "२–३ हप्ता",
  },
  {
    id: "store",
    nameEn: "Online E-Commerce Store",
    nameNp: "अनलाइन इ-कमर्स स्टोर",
    base: 49999,
    daysEn: "2–3 weeks",
    daysNp: "२–३ हप्ता",
  },
];

interface Addon {
  id: string;
  labelEn: string;
  labelNp: string;
  price: number;
  includedFree?: boolean;
}

const ADDONS: Addon[] = [
  {
    id: "maps_wa",
    labelEn: "Google Maps Pin, Local SEO & 1-Tap WhatsApp",
    labelNp: "Google Maps पिन, लोकल SEO र १-ट्याप WhatsApp",
    price: 0,
    includedFree: true,
  },
  {
    id: "bilingual",
    labelEn: "English + नेपाली Bilingual Switcher",
    labelNp: "अंग्रेजी + नेपाली दुवै भाषा स्विच",
    price: 6000,
  },
  {
    id: "payments",
    labelEn: "eSewa / Khalti / Fonepay Integration",
    labelNp: "eSewa / Khalti / Fonepay पेमेन्ट सेटअप",
    price: 8000,
  },
  {
    id: "priority",
    labelEn: "Priority Express Delivery (7-Day Launch)",
    labelNp: "फास्ट डेलिभरी (७ दिनमा लन्च)",
    price: 5000,
  },
];

function formatNpr(amount: number) {
  return `Rs. ${amount.toLocaleString("en-IN")}`;
}

export function PriceEstimator() {
  const { lang } = useLanguage();
  const [selectedTypeId, setSelectedTypeId] = useState<string>("growth");
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["maps_wa"]);

  const siteType = SITE_TYPES.find((s) => s.id === selectedTypeId) ?? SITE_TYPES[1];

  const toggleAddon = (addon: Addon) => {
    if (addon.includedFree) return;
    setSelectedAddons((prev) =>
      prev.includes(addon.id) ? prev.filter((id) => id !== addon.id) : [...prev, addon.id]
    );
  };

  const addonTotal = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
    (sum, a) => sum + a.price,
    0
  );
  const totalLow = siteType.base + addonTotal;
  const totalHigh = totalLow + 5000;

  const pickedAddonLabels = ADDONS.filter((a) => selectedAddons.includes(a.id)).map(
    (a) => a.labelEn
  );

  const waMessage = [
    "Namaste WebAagan! I tried your NPR Website Cost Estimator:",
    `• Type: ${siteType.nameEn} (${formatNpr(siteType.base)})`,
    `• Features: ${pickedAddonLabels.join(", ")}`,
    `• Estimated Budget: ${formatNpr(totalLow)} – ${formatNpr(totalHigh)}`,
    "Can we discuss a free demo for my business?",
  ].join("\n");

  const isNp = lang === "np";

  return (
    <div className="estimator-shell" id="estimator">
      <div className="est-controls">
        <div>
          <span className="est-step-label">
            {isNp ? "१. वेबसाइटको प्रकार छान्नुहोस्" : "1. Choose your website type"}
          </span>
          <div className="est-type-grid" role="radiogroup" aria-label="Website type">
            {SITE_TYPES.map((st) => (
              <button
                key={st.id}
                type="button"
                role="radio"
                aria-checked={selectedTypeId === st.id}
                className={`est-type-btn ${selectedTypeId === st.id ? "is-active" : ""}`}
                onClick={() => {
                  setSelectedTypeId(st.id);
                  trackEvent("estimator_pick_type", { type: st.id });
                }}
              >
                <strong>{isNp ? st.nameNp : st.nameEn}</strong>
                <span>{formatNpr(st.base)}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="est-step-label">
            {isNp ? "२. आवश्यक सुविधाहरू थप्नुहोस्" : "2. Add optional features"}
          </span>
          <div className="est-addons">
            {ADDONS.map((addon) => {
              const active = selectedAddons.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  aria-pressed={active}
                  className={`est-addon-row ${active ? "is-active" : ""}`}
                  onClick={() => toggleAddon(addon)}
                >
                  <span className="est-addon-left">
                    <span className="est-check" aria-hidden="true">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </span>
                    <strong>{isNp ? addon.labelNp : addon.labelEn}</strong>
                  </span>
                  <span className="est-addon-price">
                    {addon.includedFree
                      ? isNp
                        ? "निःशुल्क समावेश"
                        : "Included Free"
                      : `+ ${formatNpr(addon.price)}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="est-summary">
        <div>
          <span className="est-total-label">
            {isNp ? "अनुमानित बजेट (NPR)" : "Estimated Investment (NPR)"}
          </span>
          <div className="est-total-amount">
            {formatNpr(totalLow)} &ndash; {formatNpr(totalHigh)}
          </div>
          <span className="est-timeline">
            {isNp
              ? `तयार हुने समय: ${selectedAddons.includes("priority") ? "७ दिन" : siteType.daysNp}`
              : `Typical Launch: ${selectedAddons.includes("priority") ? "7 Days (Express)" : siteType.daysEn}`}
          </span>
        </div>

        <ul className="est-breakdown">
          <li>
            <span>{isNp ? siteType.nameNp : siteType.nameEn}</span>
            <strong>{formatNpr(siteType.base)}</strong>
          </li>
          {ADDONS.filter((a) => selectedAddons.includes(a.id)).map((a) => (
            <li key={a.id}>
              <span>{isNp ? a.labelNp : a.labelEn}</span>
              <strong>{a.includedFree ? (isNp ? "फ्री" : "Free") : `+ ${formatNpr(a.price)}`}</strong>
            </li>
          ))}
        </ul>

        <div>
          <a
            className="btn btn-emerald btn-lg btn-block"
            href={buildWhatsAppUrl(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("estimator_whatsapp_send", {
                type: siteType.id,
                total_npr: totalLow,
              })
            }
          >
            {isNp ? "यो अनुमान WhatsApp मा पठाउनुहोस् →" : "Send Estimate on WhatsApp →"}
          </a>
          <p className="est-note" style={{ marginTop: 10 }}>
            {isNp
              ? `अन्तिम मूल्य तपाईंको पेज र आवश्यकता अनुसार तय हुन्छ। सिधा कल: ${BRAND.phoneDisplay}`
              : `Exact quote confirmed after a quick 5-minute chat. Direct call: ${BRAND.phoneDisplay}`}
          </p>
        </div>
      </div>
    </div>
  );
}
