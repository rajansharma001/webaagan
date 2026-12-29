"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BRAND, buildWhatsAppUrl } from "@/data/webaagan";
import { trackEvent } from "./AnalyticsScripts";

function LinkSocialIcon({ name }: { name: string }) {
  switch (name) {
    case "Instagram":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "Facebook":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.56-.14-2.86-.14C11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case "TikTok":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
        </svg>
      );
    case "Threads":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12a7 7 0 1 0-2.2 5.1" />
          <path d="M15 12a3 3 0 1 1-3-3c1.8 0 3 1.2 3 3v1.2a2.2 2.2 0 0 0 4.4 0V12" />
        </svg>
      );
    case "YouTube":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 8.98h4v12H3v-12zm7 0h3.8v1.64h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1v6.32h-4v-5.6c0-1.34-.03-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96v5.7h-4v-12z" />
        </svg>
      );
  }
}

const SOCIAL_STYLE: Record<string, string> = {
  Instagram: "lt-ic-ig",
  Facebook: "lt-ic-fb",
  TikTok: "lt-ic-tt",
  Threads: "lt-ic-th",
  YouTube: "lt-ic-yt",
  LinkedIn: "lt-ic-li",
};

const Chevron = () => (
  <svg className="lt-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m9 18 6-6-6-6" />
  </svg>
);

export function LinksHubClient() {
  const [dark, setDark] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [toast, setToast] = useState("");

  const shareUrl =
    typeof window !== "undefined" ? window.location.href : "https://webaagan.com/links";

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 2400);
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "WebAagan — Official Links",
          text: "WebAagan — Websites for Business (Nepal & Global)",
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      showToast("Link copied!");
    } catch {
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast("Link copied!");
      } catch {
        showToast("Ready to share: webaagan.com/links");
      }
    }
  };

  const qrImgSrc = "/assets/webaagan-links-qr.png";

  return (
    <div className={`lt-page ${dark ? "is-dark" : ""}`}>
      <div className="lt-shell">
        {/* Top Utility Row: Share | Theme | QR Code */}
        <div className="lt-topbar">
          <button type="button" className="lt-util-btn" onClick={handleShare}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
            <span>Share</span>
          </button>

          <div className="lt-topbar-right">
            <button
              type="button"
              className="lt-util-btn lt-icon-only"
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              onClick={() => setDark((d) => !d)}
            >
              {dark ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2" />
                  <path d="M12 20v2" />
                  <path d="m4.93 4.93 1.41 1.41" />
                  <path d="m17.66 17.66 1.41 1.41" />
                  <path d="M2 12h2" />
                  <path d="M20 12h2" />
                  <path d="m6.34 17.66-1.41 1.41" />
                  <path d="m19.07 4.93-1.41 1.41" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              className="lt-util-btn"
              onClick={() => setQrOpen(true)}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="5" height="5" x="3" y="3" rx="1" />
                <rect width="5" height="5" x="16" y="3" rx="1" />
                <rect width="5" height="5" x="3" y="16" rx="1" />
                <path d="M21 16h-3a2 2 0 0 0-2 2v3" />
                <path d="M21 21v.01" />
                <path d="M12 7v3a2 2 0 0 1-2 2H7" />
                <path d="M3 12h.01" />
                <path d="M12 3h.01" />
                <path d="M12 16v.01" />
                <path d="M16 12h1" />
                <path d="M21 12v.01" />
                <path d="M12 21v-1" />
              </svg>
              <span>QR Code</span>
            </button>
          </div>
        </div>

        {/* Centered Profile Header */}
        <header className="lt-profile">
          <div className="lt-avatar">
            <img src="/assets/logo-icon.webp" alt="WebAagan logo" width={52} height={52} decoding="async" />
          </div>

          <h1 className="lt-title notranslate">
            <span>WEBAAGAN</span>
            <svg className="lt-verified" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-label="Verified">
              <path d="M12 2 14.7 4.2 18.2 3.8 19.6 7 22.4 9 21.8 12.4 23.2 15.6 20.5 17.8 20.1 21.2 16.7 21.6 14 23.8 11.2 22.2 7.8 23.1 5.6 20.5 2.4 19.3 2.8 15.8 1 12.8 2.9 9.9 2.5 6.4 5.9 5.5 8.1 2.9 11.5 3.6 12 2z" />
              <path d="m9.2 12.3 2 2 4.1-4.3" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </h1>

          <p className="lt-tagline">{BRAND.tagline}</p>

          <p className="lt-location">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Kohalpur, Banke &middot; All Nepal &amp; Worldwide</span>
          </p>
        </header>

        {/* Quick Call & Email Split Buttons */}
        <div className="lt-quick-row">
          <a
            className="lt-quick-btn"
            href={`tel:${BRAND.phoneTel}`}
            onClick={() => trackEvent("call_click", { source: "links_page" })}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>Call</span>
          </a>

          <a className="lt-quick-btn" href={`mailto:${BRAND.email}`}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <span>Email</span>
          </a>
        </div>

        {/* Main Official Link Stack */}
        <nav className="lt-stack" aria-label="WebAagan official links">
          {/* Featured WhatsApp Action Card */}
          <a
            className="lt-card lt-card-featured"
            href={buildWhatsAppUrl("Namaste WebAagan! I visited your links page and want to discuss a website.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { source: "links_page" })}
          >
            <span className="lt-ic lt-ic-wa">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.97.57 3.81 1.56 5.36L2 22l4.79-1.52A9.96 9.96 0 0 0 12.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2zm5.82 14.12c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.12 0-1.49.78-2.22 1.06-2.52.27-.3.6-.38.8-.38h.58c.19 0 .44-.07.68.52.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.22.58.35.07.12.07.72-.18 1.4z" />
              </svg>
            </span>
            <div className="lt-card-copy">
              <strong>Chat on WhatsApp</strong>
              <span>Quick quote &amp; instant reply &middot; {BRAND.phoneDisplay}</span>
            </div>
            <Chevron />
          </a>

          {/* Official Website */}
          <Link className="lt-card" href="/">
            <span className="lt-ic lt-ic-navy">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                <path d="M2 12h20" />
              </svg>
            </span>
            <div className="lt-card-copy">
              <strong>Official Website</strong>
              <span className="notranslate">webaagan.com &middot; Live Portfolio</span>
            </div>
            <Chevron />
          </Link>

          {/* Services & Pricing */}
          <Link className="lt-card" href="/services">
            <span className="lt-ic lt-ic-emerald">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
                <path d="M7 7h.01" />
              </svg>
            </span>
            <div className="lt-card-copy">
              <strong>Website Packages &amp; Pricing</strong>
              <span className="notranslate">From Rs. 14,999 (NPR) &middot; From $199 (USD)</span>
            </div>
            <Chevron />
          </Link>

          {/* All 6 Verified Social Channels */}
          {BRAND.socials.map((s) => (
            <a
              key={s.name}
              className="lt-card"
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={`lt-ic ${SOCIAL_STYLE[s.name] ?? "lt-ic-navy"}`}>
                <LinkSocialIcon name={s.name} />
              </span>
              <div className="lt-card-copy">
                <strong className="notranslate">{s.name}</strong>
                <span className="notranslate">{s.handle}</span>
              </div>
              <Chevron />
            </a>
          ))}

          {/* Google Maps Directions */}
          <a
            className="lt-card"
            href="https://www.google.com/maps/search/?api=1&query=Kohalpur%2C+Banke%2C+Nepal"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="lt-ic lt-ic-map">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
            <div className="lt-card-copy">
              <strong>Google Maps Directions</strong>
              <span>{BRAND.location}</span>
            </div>
            <Chevron />
          </a>
        </nav>

        <footer className="lt-foot">
          <Link href="/" className="notranslate">
            webaagan.com
          </Link>
        </footer>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="lt-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}

      {/* QR Code Modal */}
      {qrOpen && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="WebAagan Links QR Code"
          onClick={() => setQrOpen(false)}
        >
          <div className="modal-box lt-qr-modal" onClick={(e) => e.stopPropagation()}>
            <div className="reel-modal-head">
              <h3>Scan WebAagan Links</h3>
              <button
                type="button"
                className="reel-close-btn"
                aria-label="Close QR code"
                onClick={() => setQrOpen(false)}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
            <div className="lt-qr-body">
              <img src={qrImgSrc} alt="QR Code for webaagan.com/links" width={220} height={220} />
              <p className="notranslate">webaagan.com/links</p>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleShare}>
                Copy Links URL
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
