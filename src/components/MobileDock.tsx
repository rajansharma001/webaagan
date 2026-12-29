"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND, buildWhatsAppUrl } from "@/data/webaagan";
import { COPY, useLanguage } from "./LanguageContext";
import { trackEvent } from "./AnalyticsScripts";

export function MobileDock() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const t = COPY[lang];

  return (
    <div className="mobile-dock-shell" aria-label="Quick mobile actions">
      <nav className="mobile-island">
        <Link
          href="/"
          className={`mi-item ${pathname === "/" ? "is-active" : ""}`}
          aria-label={t.dockHome}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          <span>{t.dockHome}</span>
        </Link>

        <Link
          href="/projects"
          className={`mi-item ${pathname.startsWith("/projects") ? "is-active" : ""}`}
          aria-label={t.dockWork}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect width="7" height="7" x="3" y="3" rx="1" />
            <rect width="7" height="7" x="14" y="3" rx="1" />
            <rect width="7" height="7" x="14" y="14" rx="1" />
            <rect width="7" height="7" x="3" y="14" rx="1" />
          </svg>
          <span>{t.dockWork}</span>
        </Link>

        {/* Center Creative Elevated WhatsApp Action Pill */}
        <a
          className="mi-wa-fab"
          href={buildWhatsAppUrl("Namaste WebAagan! I'd like to talk about a website for my business.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          onClick={() => trackEvent("whatsapp_click", { source: "mobile_dock" })}
        >
          <span className="mi-wa-pulse" aria-hidden="true" />
          <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.97.57 3.81 1.56 5.36L2 22l4.79-1.52A9.96 9.96 0 0 0 12.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2zm5.82 14.12c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.12 0-1.49.78-2.22 1.06-2.52.27-.3.6-.38.8-.38h.58c.19 0 .44-.07.68.52.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.22.58.35.07.12.07.72-.18 1.4z" />
          </svg>
          <span>{t.dockChat}</span>
        </a>

        <a
          className="mi-item"
          href={`tel:${BRAND.phoneTel}`}
          aria-label="Call WebAagan"
          onClick={() => trackEvent("call_click", { source: "mobile_dock" })}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>{t.dockCall}</span>
        </a>

        <Link
          href="/contact"
          className={`mi-item ${pathname === "/contact" ? "is-active" : ""}`}
          aria-label={t.dockQuote}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l1.9 5.8h6.1l-4.9 3.6 1.9 5.8-5-3.6-5 3.6 1.9-5.8-4.9-3.6h6.1z" />
          </svg>
          <span>{t.dockQuote}</span>
        </Link>
      </nav>
    </div>
  );
}
