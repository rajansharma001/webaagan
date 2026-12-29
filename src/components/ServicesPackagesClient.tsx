"use client";

import React from "react";
import Link from "next/link";
import { NPR_PACKAGES, PACKAGE_ADDONS } from "@/data/webaagan";
import { useCurrency } from "./CurrencyContext";

export function ServicesPackagesClient() {
  const { currency, setCurrency } = useCurrency();
  const isUsd = currency === "USD";

  return (
    <>
      <div className="pkg-top-bar">
        <span className="pkg-region-label">
          {isUsd
            ? "Showing International Pricing (USD)"
            : "Showing Nepal Pricing (NPR)"}
        </span>
        <div className="pkg-inline-switch notranslate" role="group" aria-label="Currency toggle">
          <button
            type="button"
            className={!isUsd ? "is-active" : ""}
            onClick={() => setCurrency("NPR")}
          >
            Nepal (NPR)
          </button>
          <button
            type="button"
            className={isUsd ? "is-active" : ""}
            onClick={() => setCurrency("USD")}
          >
            International (USD)
          </button>
        </div>
      </div>

      <div className="packages-grid">
        {NPR_PACKAGES.map((pkg) => (
          <article
            key={pkg.key}
            className={`pkg-card ${pkg.featured ? "pkg-featured" : ""}`}
          >
            <span className={`pkg-label ${pkg.featured ? "pkg-label-accent" : ""}`}>
              {pkg.badge}
            </span>
            <h3>{pkg.title}</h3>
            <div className="pkg-price-row">
              <span className="pkg-price notranslate">
                {isUsd ? pkg.priceUsd : pkg.price}
              </span>
              <span className="pkg-price-note">{pkg.priceNote}</span>
            </div>
            <p>{pkg.summary}</p>
            <ul className="pkg-list">
              {pkg.features.map((feat) => (
                <li key={feat}>
                  <svg className="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <Link
              className={`btn ${pkg.featured ? "btn-primary" : "btn-outline"} btn-block`}
              href={`/contact?service=${encodeURIComponent(pkg.serviceQuery)}`}
            >
              {pkg.cta}
            </Link>
          </article>
        ))}
      </div>

      <div className="addons-wrap">
        <div className="addons-head">
          <h3>Optional Add-Ons &amp; Upgrades</h3>
          <span>{isUsd ? "Competitive USD rates" : "Switch to USD anytime"}</span>
        </div>
        <div className="addons-grid">
          {PACKAGE_ADDONS.map((addon) => (
            <div key={addon.title} className="addon-card">
              <div className="addon-top">
                <strong>{addon.title}</strong>
                <span className="addon-price notranslate">
                  {isUsd ? addon.priceUsd : addon.price}
                </span>
              </div>
              <p>{addon.desc}</p>
            </div>
          ))}
        </div>
        <p className="pricing-footnote">
          {isUsd
            ? "1st-year domain & shared hosting included in every package. Standard annual renewal applies from Year 2 (typically $60–$95/yr). Payable via Wise, Payoneer, or bank wire."
            : "1st-year domain & shared hosting included in every package. Standard annual renewal applies from Year 2 (typically Rs. 6,000–10,000/yr). International clients can toggle to USD."}
        </p>
      </div>
    </>
  );
}
