"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { trackEvent } from "./AnalyticsScripts";

export type Currency = "NPR" | "USD";

interface CurrencyCtx {
  currency: Currency;
  setCurrency: (c: Currency) => void;
}

const CurrencyContext = createContext<CurrencyCtx>({
  currency: "NPR",
  setCurrency: () => {},
});

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>("NPR");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("webaagan_currency");
      if (saved === "NPR" || saved === "USD") {
        setCurrencyState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setCurrency = (next: Currency) => {
    setCurrencyState(next);
    trackEvent("switch_currency", { currency: next });
    try {
      window.localStorage.setItem("webaagan_currency", next);
    } catch {
      // ignore
    }
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
      <FloatingCurrencyToggle currency={currency} setCurrency={setCurrency} />
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}

function FloatingCurrencyToggle({
  currency,
  setCurrency,
}: {
  currency: Currency;
  setCurrency: (c: Currency) => void;
}) {
  return (
    <div
      className="currency-fab notranslate"
      role="group"
      aria-label="Switch pricing currency"
      title="Switch between Nepal (NPR) and International (USD) pricing"
    >
      <button
        type="button"
        className={`cfab-btn ${currency === "NPR" ? "is-active" : ""}`}
        aria-pressed={currency === "NPR"}
        onClick={() => setCurrency("NPR")}
      >
        NPR
      </button>
      <button
        type="button"
        className={`cfab-btn ${currency === "USD" ? "is-active" : ""}`}
        aria-pressed={currency === "USD"}
        onClick={() => setCurrency("USD")}
      >
        USD
      </button>
    </div>
  );
}
