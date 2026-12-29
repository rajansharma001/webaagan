"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  PROJECTS,
  ProjectCase,
  buildWhatsAppUrl,
} from "@/data/webaagan";
import { ServicesBento } from "./ServicesBento";
import { ContactShell } from "./ContactShell";
import { ShowreelModal } from "./ShowreelModal";
import { COPY } from "./LanguageContext";
import { useCurrency } from "./CurrencyContext";
import { trackEvent } from "./AnalyticsScripts";

const DECK_PROJECTS = PROJECTS.slice(0, 4);

export function HomeInteractive() {
  const t = COPY.en;
  const { currency } = useCurrency();
  const isUsd = currency === "USD";

  const [deckIdx, setDeckIdx] = useState(0);
  const [pickedService, setPickedService] = useState("Business Website");
  const [modalProj, setModalProj] = useState<ProjectCase | null>(null);
  const [reelOpen, setReelOpen] = useState(false);

  useEffect(() => {
    const tmr = setInterval(() => {
      setDeckIdx((prev) => (prev + 1) % DECK_PROJECTS.length);
    }, 6500);
    return () => clearInterval(tmr);
  }, []);

  const currentDeck = DECK_PROJECTS[deckIdx];

  const jumpToContactWithService = (svc: string) => {
    setPickedService(svc);
    const el = document.getElementById("contact");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* =========================================================
          1. CLEAN MOBILE-FIRST HERO + METRIC BAR + LIVE SLIDES
          ========================================================= */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy">
              <h1>
                {t.heroTitle1} <em>{t.heroTitleEm}</em>
              </h1>

              <p className="hero-lead">{t.heroLead}</p>

              <div className="hero-cta">
                <a className="btn btn-primary" href="#contact">
                  <span>{t.ctaQuote}</span>
                  <svg className="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>

                <button
                  type="button"
                  className="hero-reel-btn"
                  onClick={() => setReelOpen(true)}
                >
                  <span className="hero-reel-play" aria-hidden="true">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="6 4 20 12 6 20 6 4" />
                    </svg>
                  </span>
                  <span>{t.ctaReel}</span>
                </button>
              </div>

              <div className="hero-metrics-bar" aria-label="Core studio guarantees">
                <div className="hm-item">
                  <span className="hm-icon" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                    </svg>
                  </span>
                  <div>
                    <strong>{t.m1Val}</strong>
                    <span>{t.m1Sub}</span>
                  </div>
                </div>

                <div className="hm-item">
                  <span className="hm-icon" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <div>
                    <strong>{t.m2Val}</strong>
                    <span>{t.m2Sub}</span>
                  </div>
                </div>

                <div className="hm-item">
                  <span className="hm-icon" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </span>
                  <div>
                    <strong>{t.m3Val}</strong>
                    <span>{t.m3Sub}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Real-Screenshot Showcase Deck */}
            <div className="hero-deck" aria-label="Interactive WebAagan showcase">
              <div className="deck-frame">
                <div className="deck-chrome">
                  <div className="chrome-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="chrome-url notranslate">{currentDeck.url}</span>
                </div>

                <div className="deck-viewport">
                  <img
                    key={currentDeck.slug}
                    className="deck-img-fade"
                    src={currentDeck.image}
                    alt={`${currentDeck.title} website preview`}
                    loading="eager"
                  />
                  <div className="deck-scrim" />

                  <div className="deck-caption">
                    <div className="deck-caption-left">
                      <strong>{currentDeck.title}</strong>
                      <span className="notranslate">{currentDeck.url}</span>
                    </div>
                    <button
                      className="deck-open-btn"
                      type="button"
                      aria-label={`Preview ${currentDeck.title}`}
                      onClick={() => setModalProj(currentDeck)}
                    >
                      <svg className="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="deck-thumbs deck-thumbs-4" role="tablist" aria-label="Switch featured project">
                  {DECK_PROJECTS.map((proj, idx) => (
                    <button
                      key={proj.slug}
                      className={`deck-thumb ${idx === deckIdx ? "is-active" : ""}`}
                      type="button"
                      role="tab"
                      aria-selected={idx === deckIdx}
                      onClick={() => setDeckIdx(idx)}
                    >
                      <strong>{proj.shortTitle}</strong>
                      {idx === deckIdx && <span key={`p-${deckIdx}`} className="dt-progress" aria-hidden="true" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. SERVICES & TRANSPARENT NPR PRICING (SEPARATES HERO & PROJECTS)
          ========================================================= */}
      <section className="section section-cream-alt" id="services">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">{t.kServices}</span>
              <h2>
                {t.svcHeading1} <em>{t.svcHeadingEm}</em>
              </h2>
            </div>
            <Link className="link-arrow" href="/services#packages">
              <span>{isUsd ? "View USD packages" : "View NPR packages"}</span>
              <svg className="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>

          <ServicesBento onPickService={setPickedService} />

          {/* Redesigned Structured 3-Tier Pricing Strip */}
          <div className="home-pricing-band">
            <div className="hpb-top">
              <div>
                <span className="hpb-kicker">
                  {isUsd ? "International USD Packages" : "Transparent NPR Packages"}
                </span>
                <h3>Simple pricing. Everything included to launch.</h3>
                <ul className="hpb-inclusions" aria-label="Included in every package">
                  <li>1st-Yr Domain &amp; Hosting</li>
                  <li>Search Console &amp; SEO</li>
                  <li>Google Maps</li>
                  <li>Custom Linktree</li>
                </ul>
              </div>

              <div className="hpb-cta-col">
                <Link
                  className="btn btn-emerald"
                  href="/services#packages"
                  onClick={() => trackEvent("home_pricing_cta_click")}
                >
                  <span>Compare Packages &rarr;</span>
                </Link>
                <span className="hpb-usd-note">
                  {isUsd ? "Switch back to NPR via floating button" : "International? Switch to USD anytime"}
                </span>
              </div>
            </div>

            <div className="hpb-tiers">
              <Link className="hpb-tier" href="/services#packages">
                <span className="hpb-tier-name">Starter</span>
                <strong className="notranslate">{isUsd ? "From $199" : "From Rs. 14,999"}</strong>
                <span className="hpb-tier-meta">4–7 Pages &middot; Template WP</span>
              </Link>

              <Link className="hpb-tier is-featured" href="/services#packages">
                <span className="hpb-tier-name">Growth &middot; Popular</span>
                <strong className="notranslate">{isUsd ? "Starting $349" : "Rs. 29,999"}</strong>
                <span className="hpb-tier-meta">8–14 Pages &middot; Custom WP</span>
              </Link>

              <Link className="hpb-tier" href="/services#packages">
                <span className="hpb-tier-name">Store / Next.js</span>
                <strong className="notranslate">{isUsd ? "From $499" : "From Rs. 39,999"}</strong>
                <span className="hpb-tier-meta">WooCommerce or Next.js</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. CLEAN 5-PROJECT PORTFOLIO GRID (IMAGE + CLIENT NAME + LINK)
          ========================================================= */}
      <section className="section" id="projects">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">{t.kPortfolio}</span>
              <h2>
                {t.projHeading1} <em>{t.projHeadingEm}</em> {t.projHeading2}
              </h2>
            </div>

            <Link className="link-arrow" href="/projects">
              <span>{t.viewAllProjects}</span>
              <svg className="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="projects-grid-six">
            {PROJECTS.slice(0, 6).map((proj) => (
              <article
                key={proj.slug}
                className="project-card project-card-clean"
                tabIndex={0}
                role="button"
                aria-label={`Inspect ${proj.title}`}
                onClick={() => setModalProj(proj)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setModalProj(proj);
                  }
                }}
              >
                <div className="proj-media">
                  <img src={proj.image} alt={`${proj.title} website preview`} />
                </div>

                <div className="proj-body proj-body-clean">
                  <div className="proj-info">
                    <h3>{proj.title}</h3>
                    <span className="proj-domain notranslate">{proj.url}</span>
                  </div>
                  <span className="proj-arrow" aria-hidden="true">
                    <svg className="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M7 7h10v10" />
                      <path d="M7 17 17 7" />
                    </svg>
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="home-proj-more">
            <Link className="btn btn-outline" href="/projects">
              <span>{t.viewAllProjects} ({PROJECTS.length})</span>
              <svg className="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. UNIFIED CONTACT & QUOTE STUDIO
          ========================================================= */}
      <section className="section section-cream-alt" id="contact">
        <div className="container">
          <ContactShell
            selectedService={pickedService}
            headingKicker={t.contactKicker}
            headingMain={t.contactMain}
            headingItalic={t.contactItalic}
          />
        </div>
      </section>

      {/* =========================================================
          MODALS (SHOWREEL VIDEO + CLEAN PROJECT POPUP)
          ========================================================= */}
      <ShowreelModal open={reelOpen} onClose={() => setReelOpen(false)} />

      {modalProj && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setModalProj(null)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-media">
              <img src={modalProj.image} alt={modalProj.title} />
              <button
                className="modal-close"
                type="button"
                aria-label="Close project preview"
                onClick={() => setModalProj(null)}
              >
                <svg className="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <span className="modal-domain-label notranslate">{modalProj.url}</span>
              <h3 id="modal-title">{modalProj.title}</h3>
              <p>{modalProj.summary}</p>
              <ul className="modal-features">
                {modalProj.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="modal-actions">
                {modalProj.liveUrl ? (
                  <a
                    className="btn btn-primary btn-block"
                    href={modalProj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit {modalProj.url} ↗
                  </a>
                ) : (
                  <a
                    className="btn btn-emerald btn-block"
                    href={buildWhatsAppUrl(
                      `Namaste WebAagan! I saw ${modalProj.title} and want a similar website for my business.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ask on WhatsApp &rarr;
                  </a>
                )}
                <button
                  type="button"
                  className="btn btn-outline btn-block"
                  onClick={() => {
                    const svc = modalProj.service;
                    setModalProj(null);
                    jumpToContactWithService(svc);
                  }}
                >
                  Build Something Similar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
