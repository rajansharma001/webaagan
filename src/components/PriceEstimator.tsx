"use client";

import React, { useState } from "react";
import { BRAND, buildWhatsAppUrl } from "@/data/webaagan";
import { trackEvent } from "./AnalyticsScripts";

interface SiteType {
  id: string;
  name: string;
  base: number;
  days: string;
}

const SITE_TYPES: SiteType[] = [
  { id: "starter", name: "Starter Business Site", base: 19999, days: "7–10 days" },
  { id: "growth", name: "Multi-Page Growth Site", base: 29999, days: "10–14 days" },
  { id: "store", name: "Online Store / Portal", base: 39999, days: "2–3 weeks" },
  { id: "custom", name: "Custom Web Application", base: 54999, days: "3–4 weeks" },
];

interface Addon {
  id: string;
  label: string;
  price: number;
  includedFree?: boolean;
}

const ADDONS: Addon[] = [
  {
    id: "bundle",
    label: "Domain & Hosting (1st Yr), 90+ PageSpeed, Search Console, SEO, Google Maps & Custom Linktree",
    price: 0,
    includedFree: true,
  },
  {
    id: "bilingual",
    label: "EN / नेपाली Bilingual Language Switcher",
    price: 0,
    includedFree: true,
  },
  {
    id: "payments",
    label: "eSewa, Khalti, Fonepay or International Card Checkout",
    price: 6000,
  },
  {
    id: "priority",
    label: "Priority Express Delivery (7-Day Launch)",
    price: 5000,
  },
];

function formatNpr(amount: number) {
  return `Rs. ${amount.toLocaleString("en-IN")}`;
}

export function PriceEstimator() {
  const [selectedTypeId, setSelectedTypeId] = useState<string>("growth");
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["bundle", "bilingual"]);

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
    (a) => a.label
  );

  const waMessage = [
    "Namaste WebAagan! I used your NPR Website Cost Estimator:",
    `• Package: ${siteType.name} (${formatNpr(siteType.base)})`,
    `• Included / Add-ons: ${pickedAddonLabels.join(", ")}`,
    `• Estimated Budget: ${formatNpr(totalLow)} – ${formatNpr(totalHigh)}`,
    "Can we discuss a free preview for my business?",
  ].join("\n");

  return (
    <div className="estimator-shell" id="estimator">
      <div className="est-controls">
        <div>
          <span className="est-step-label">1. Choose your website package</span>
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
                <strong>{st.name}</strong>
                <span>{formatNpr(st.base)}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="est-step-label">2. Included essentials &amp; optional upgrades</span>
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
                    <strong>{addon.label}</strong>
                  </span>
                  <span className="est-addon-price">
                    {addon.includedFree ? "Included" : `+ ${formatNpr(addon.price)}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="est-summary">
        <div>
          <span className="est-total-label">Estimated Investment (NPR)</span>
          <div className="est-total-amount notranslate">
            {formatNpr(totalLow)} &ndash; {formatNpr(totalHigh)}
          </div>
          <span className="est-timeline">
            Typical Launch: {selectedAddons.includes("priority") ? "7 Days (Express)" : siteType.days}
          </span>
        </div>

        <ul className="est-breakdown">
          <li>
            <span>{siteType.name}</span>
            <strong className="notranslate">{formatNpr(siteType.base)}</strong>
          </li>
          {ADDONS.filter((a) => selectedAddons.includes(a.id)).map((a) => (
            <li key={a.id}>
              <span>{a.label}</span>
              <strong className="notranslate">
                {a.includedFree ? "Included" : `+ ${formatNpr(a.price)}`}
              </strong>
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
            Send Estimate on WhatsApp &rarr;
          </a>
          <p className="est-note" style={{ marginTop: 10 }}>
            Serving Banke, Bardiya, Surkhet, all of Nepal &amp; international clients. Direct call:{" "}
            <span className="notranslate">{BRAND.phoneDisplay}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
