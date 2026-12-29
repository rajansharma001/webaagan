"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  PROJECTS,
  CLIENT_FOCUS_TABS,
  ProjectCase,
} from "@/data/webaagan";
import { ServicesBento } from "./ServicesBento";
import { ContactShell } from "./ContactShell";
import { ShowreelModal } from "./ShowreelModal";
import { COPY, useLanguage } from "./LanguageContext";
import { trackEvent } from "./AnalyticsScripts";

const DECK_PROJECTS = PROJECTS.slice(0, 4);

export function HomeInteractive() {
  const { lang } = useLanguage();
  const t = COPY[lang];

  const [deckIdx, setDeckIdx] = useState(0);
  const [focusKey, setFocusKey] = useState(CLIENT_FOCUS_TABS[0].key);
  const [filter, setFilter] = useState<"all" | "live" | "showcase">("all");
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
  const currentFocus =
    CLIENT_FOCUS_TABS.find((tab) => tab.key === focusKey) ?? CLIENT_FOCUS_TABS[0];

  const filteredProjects =
    filter === "all"
      ? PROJECTS.slice(0, 3)
      : PROJECTS.filter((p) => p.filterKey === filter);

  const liveCount = PROJECTS.filter((p) => p.filterKey === "live").length;
  const showcaseCount = PROJECTS.filter((p) => p.filterKey === "showcase").length;

  const jumpToContactWithService = (svc: string) => {
    setPickedService(svc);
    const el = document.getElementById("contact");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* =========================================================
          1. CLEAN MOBILE-FIRST HERO + LIVE DECK
          ========================================================= */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy" data-animate="up">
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

              <ul className="hero-trust-inline" aria-label="Key highlights">
                <li>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>{t.trust1}</span>
                </li>
                <li>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>{t.trust2}</span>
                </li>
                <li>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>{t.trust3}</span>
                </li>
              </ul>
            </div>

            {/* Interactive Real-Screenshot Showcase Deck */}
            <div className="hero-deck" data-animate="up" data-delay="1" aria-label="Interactive WebAagan showcase">
              <div className="deck-frame">
                <div className="deck-chrome">
                  <div className="chrome-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="chrome-url">{currentDeck.url}</span>
                  <span className="status-badge badge-done">{currentDeck.statusLabel}</span>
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
                      <span className="deck-loc">
                        <svg className="icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                          <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        <span>{currentDeck.location}</span>
                      </span>
                      <strong>{currentDeck.title}</strong>
                      <span>{currentDeck.tags.join(" · ")}</span>
                    </div>
                    <button
                      className="deck-open-btn"
                      type="button"
                      aria-label={`Inspect ${currentDeck.title}`}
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
                      <span className="dt-tag">{proj.statusLabel}</span>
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
          2. REAL PORTFOLIO PROJECTS (CLEAN, NO DUPLICATION)
          ========================================================= */}
      <section className="section section-cream-alt" id="projects">
        <div className="container">
          <div className="section-head" data-animate="up">
            <div>
              <span className="kicker">{t.kPortfolio}</span>
              <h2>
                {t.projHeading1} <em>{t.projHeadingEm}</em> {t.projHeading2}
              </h2>
            </div>

            <div className="project-tabs" role="tablist" aria-label="Filter projects">
              <button
                className={`proj-tab ${filter === "all" ? "is-active" : ""}`}
                type="button"
                role="tab"
                aria-selected={filter === "all"}
                onClick={() => setFilter("all")}
              >
                All ({PROJECTS.length})
              </button>
              <button
                className={`proj-tab ${filter === "live" ? "is-active" : ""}`}
                type="button"
                role="tab"
                aria-selected={filter === "live"}
                onClick={() => setFilter("live")}
              >
                Live ({liveCount})
              </button>
              <button
                className={`proj-tab ${filter === "showcase" ? "is-active" : ""}`}
                type="button"
                role="tab"
                aria-selected={filter === "showcase"}
                onClick={() => setFilter("showcase")}
              >
                Showcases ({showcaseCount})
              </button>
            </div>
          </div>

          <div className="projects-grid projects-grid-home">
            {filteredProjects.map((proj) => (
              <article
                key={proj.slug}
                className="project-card"
                tabIndex={0}
                role="button"
                aria-label={`Inspect ${proj.title} project`}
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
                  <div className="proj-media-overlay">
                    <span className="status-badge badge-done">{proj.statusLabel}</span>
                    <span className="proj-loc-badge">{proj.location}</span>
                  </div>
                </div>

                <div className="proj-body">
                  <div className="proj-info">
                    <h3>{proj.title}</h3>
                    <div className="proj-tags">
                      {proj.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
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
            <Link className="btn btn-outline btn-sm" href="/projects">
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
          3. SEE HOW YOUR BUSINESS LOOKS ONLINE (COMPACT)
          ========================================================= */}
      <section className="section" id="preview">
        <div className="container">
          <div className="client-focus-card" data-animate="up">
            <div className="cf-header">
              <div>
                <span className="kicker">{t.kClientFirst}</span>
                <h2>
                  {t.cfHeading1} <em>{t.cfHeadingEm}</em> {t.cfHeading2}
                </h2>
              </div>

              <div className="cf-tabs" role="tablist" aria-label="Select your business type">
                {CLIENT_FOCUS_TABS.map((tab) => (
                  <button
                    key={tab.key}
                    className={`cf-tab ${focusKey === tab.key ? "is-active" : ""}`}
                    type="button"
                    role="tab"
                    aria-selected={focusKey === tab.key}
                    onClick={() => setFocusKey(tab.key)}
                  >
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="cf-stage cf-stage-fade" key={currentFocus.key}>
              <div className="cf-info">
                <span className="cf-eyebrow">{currentFocus.eyebrow}</span>
                <h3>{currentFocus.title}</h3>
                <ul className="cf-benefits">
                  {currentFocus.benefits.map((b) => (
                    <li key={b}>
                      <svg className="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="cf-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => jumpToContactWithService(currentFocus.servicePick)}
                  >
                    <span>{currentFocus.ctaLabel}</span>
                    <svg className="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </button>
                  <span className="cf-timeline">{currentFocus.timeline}</span>
                </div>
              </div>

              <div className="cf-preview">
                <div className="cf-phone-mock">
                  <div className="cfp-media">
                    <img
                      src={currentFocus.image}
                      alt={`${currentFocus.mockName} website preview`}
                    />
                    <span className="cfp-badge">{currentFocus.badge}</span>
                  </div>
                  <div className="cfp-body">
                    <strong>{currentFocus.mockName}</strong>
                    <span>{currentFocus.mockSub}</span>
                    <div className="cfp-btns" aria-hidden="true">
                      <span className="cfp-btn-main">{currentFocus.mockBtn}</span>
                      <span className="cfp-btn-sub">Directions</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. SERVICES & TRANSPARENT NPR PRICING
          ========================================================= */}
      <section className="section section-cream-alt" id="services">
        <div className="container">
          <div className="section-head" data-animate="up">
            <div>
              <span className="kicker">{t.kServices}</span>
              <h2>
                {t.svcHeading1} <em>{t.svcHeadingEm}</em>
              </h2>
            </div>
            <Link className="link-arrow" href="/services#estimator">
              <span>{t.svcLink}</span>
              <svg className="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>

          <ServicesBento onPickService={setPickedService} />

          <div className="story-npr-strip" data-animate="up">
            <div>
              <strong>{t.nprStripTitle}</strong>
              <p>{t.nprStripSub}</p>
            </div>
            <Link
              className="btn btn-emerald"
              href="/services#estimator"
              onClick={() => trackEvent("home_estimator_cta_click")}
            >
              <span>{t.nprStripCta} &rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          5. UNIFIED CONTACT & QUOTE STUDIO
          ========================================================= */}
      <section className="section" id="contact">
        <div className="container" data-animate="up">
          <ContactShell
            selectedService={pickedService}
            headingKicker={t.contactKicker}
            headingMain={t.contactMain}
            headingItalic={t.contactItalic}
          />
        </div>
      </section>

      {/* =========================================================
          MODALS (SHOWREEL VIDEO + PROJECT QUICK-VIEW)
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
              <div className="modal-meta-row">
                <span className="status-badge badge-done">{modalProj.statusLabel}</span>
                <span className="modal-loc">
                  {modalProj.location} &middot; {modalProj.url}
                </span>
              </div>
              <h3 id="modal-title">{modalProj.title}</h3>
              <p>{modalProj.summary}</p>
              <ul className="modal-features">
                {modalProj.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="modal-actions">
                <Link
                  className="btn btn-primary btn-block"
                  href={`/projects/${modalProj.slug}`}
                  onClick={() => setModalProj(null)}
                >
                  View Full Case Study &rarr;
                </Link>
                {modalProj.liveUrl ? (
                  <a
                    className="btn btn-outline btn-block"
                    href={modalProj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit {modalProj.url} ↗
                  </a>
                ) : (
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
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
