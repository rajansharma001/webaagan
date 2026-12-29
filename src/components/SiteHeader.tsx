"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND, buildWhatsAppUrl } from "@/data/webaagan";
import { COPY, useLanguage } from "./LanguageContext";
import { trackEvent } from "./AnalyticsScripts";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang } = useLanguage();
  const t = COPY.en;

  const navItems = [
    { href: "/", label: t.navHome },
    { href: "/services", label: t.navServices },
    { href: "/projects", label: t.navProjects },
    { href: "/about", label: t.navAbout },
    { href: "/contact", label: t.navContact },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="site-header" id="site-header">
      <div className="container header-inner">
        <Link className="brand notranslate" href="/">
          <span className="brand-logo-wrap">
            <img src="/assets/logo-icon.webp" alt="" width={30} height={30} decoding="async" />
          </span>
          <div className="brand-wordmark">
            <span className="brand-name">
              <span className="word-web">Web</span>
              <span className="word-aagan">Aagan</span>
            </span>
            <span className="brand-tag">{BRAND.tagline}</span>
          </div>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          {/* Crisp EN / नेपाली Google Translate Switcher */}
          <div className="lang-toggle notranslate" role="group" aria-label="Language switcher">
            <button
              type="button"
              className={`lang-btn ${lang === "en" ? "is-active" : ""}`}
              aria-pressed={lang === "en"}
              onClick={() => {
                setLang("en");
                trackEvent("switch_language", { lang: "en" });
              }}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === "np" ? "is-active" : ""}`}
              aria-pressed={lang === "np"}
              onClick={() => {
                setLang("np");
                trackEvent("switch_language", { lang: "np" });
              }}
            >
              नेपाली
            </button>
          </div>

          <Link className="btn btn-primary btn-sm desktop-cta" href="/contact">
            <span>{t.startProject}</span>
            <svg
              className="icon"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? (
              <svg className="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg className="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="4" x2="20" y1="7" y2="7" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="17" y2="17" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-nav" id="mobile-nav">
          <div className="container mobile-nav-inner">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="mobile-nav-ctas">
              <Link className="btn btn-primary" href="/contact" onClick={() => setMenuOpen(false)}>
                {t.ctaQuote}
              </Link>
              <a
                className="btn btn-emerald"
                href={buildWhatsAppUrl("Namaste WebAagan! I'd like a free quote for my business website.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { source: "mobile_menu" })}
              >
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
