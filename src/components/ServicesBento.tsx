"use client";

import React from "react";
import Link from "next/link";

interface ServicesBentoProps {
  onPickService?: (service: string) => void;
}

export function ServicesBento({ onPickService }: ServicesBentoProps) {
  const handlePick = (svc: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onPickService) {
      e.preventDefault();
      onPickService(svc);
      const el = document.getElementById("contact");
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bento-services">
      {/* Bento 1 (Wide Navy Feature Card): Business Websites */}
      <article className="bs-card bs-navy bs-wide">
        <div className="bs-copy">
          <div className="bs-top">
            <span className="bs-badge badge-navy-light">01 &middot; Most Popular</span>
          </div>
          <h3>Business Websites</h3>
          <p>
            Complete company websites for travel agencies, clinics, hotels, schools &amp; offices &mdash; crafted to look sharp on every screen.
          </p>
          <ul className="bs-checks">
            <li>
              <svg className="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Mobile + Desktop Design
            </li>
            <li>
              <svg className="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Photo Gallery &amp; Clear Services
            </li>
            <li>
              <svg className="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Direct WhatsApp &amp; Contact Form
            </li>
          </ul>
          <Link
            className="btn btn-cream btn-sm"
            href="/contact?service=Business+Website"
            onClick={(e) => handlePick("Business Website", e)}
          >
            <span>Start Your Website</span>
            <svg className="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Dual Responsive Device Graphic */}
        <div className="bs-visual-devices" aria-hidden="true">
          <div className="mini-desktop">
            <div className="md-bar">
              <span />
              <span />
              <span />
            </div>
            <div className="md-content">
              <div className="md-hero">
                <i className="md-line-sm" />
                <i className="md-line-lg" />
                <i className="md-btn" />
              </div>
              <div className="md-grid">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
          <div className="mini-mobile">
            <div className="mm-top" />
            <div className="mm-hero" />
            <div className="mm-btn" />
          </div>
        </div>
      </article>

      {/* Bento 2: Local Google Search & Maps UI Graphic */}
      <article className="bs-card bs-accent-emerald">
        <div className="bs-copy">
          <div className="bs-top">
            <span className="bs-num">02</span>
            <span className="bs-icon-sm icon-emerald">
              <svg className="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
          </div>
          <h3>Google Maps &amp; Fast 4G</h3>
          <p>Help local customers find your location, timings, and phone number in one tap.</p>
        </div>

        <div className="maps-mock" aria-hidden="true">
          <div className="mm-head">
            <div>
              <strong>Your Business Name</strong>
              <span className="mm-stars">&#9733;&#9733;&#9733;&#9733;&#9733; 5.0 &middot; Open</span>
            </div>
            <span className="mm-pin">
              <svg className="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
          </div>
          <div className="mm-actions">
            <span>Directions</span>
            <span>Call</span>
            <span className="mm-act-emerald">WhatsApp</span>
          </div>
        </div>
      </article>

      {/* Bento 3: Online Stores & Booking */}
      <article className="bs-card bs-accent-orange">
        <div className="bs-copy">
          <div className="bs-top">
            <span className="bs-num">03</span>
            <span className="bs-icon-sm icon-orange">
              <svg className="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                <path d="M2 7h20" />
              </svg>
            </span>
          </div>
          <h3>Online Stores &amp; Booking</h3>
          <p>Showcase products or hotel rooms with simple booking and Nepal payment options.</p>
        </div>

        <div className="pay-grid-mock" aria-hidden="true">
          <span>eSewa</span>
          <span>Khalti</span>
          <span>Fonepay</span>
          <span>Cash on Delivery</span>
        </div>
      </article>

      {/* Bento 4 (Wide Warm Cream Card): Redesign & Speed Upgrade Visual */}
      <article className="bs-card bs-warm bs-wide">
        <div className="bs-copy">
          <div className="bs-top">
            <span className="bs-num">04 &middot; Upgrade &amp; Support</span>
          </div>
          <h3>Website Redesign &amp; Care</h3>
          <p>
            Turn slow, outdated websites into clean, fast modern experiences &mdash; backed by ongoing support from Kohalpur.
          </p>
          <Link
            className="link-arrow"
            href="/contact?service=Website+Redesign"
            onClick={(e) => handlePick("Website Redesign", e)}
          >
            <span>Upgrade your website</span>
            <svg className="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </Link>
        </div>

        <div className="speed-compare" aria-hidden="true">
          <div className="sc-row">
            <div className="sc-meta">
              <span>Typical Old Site</span>
              <span className="sc-slow">6.2s load</span>
            </div>
            <div className="sc-bar">
              <i className="sc-bar-slow" style={{ width: "88%" }} />
            </div>
          </div>
          <div className="sc-row">
            <div className="sc-meta">
              <strong>WebAagan Rebuild</strong>
              <strong className="sc-fast">0.9s load</strong>
            </div>
            <div className="sc-bar">
              <i className="sc-bar-fast" style={{ width: "22%" }} />
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
