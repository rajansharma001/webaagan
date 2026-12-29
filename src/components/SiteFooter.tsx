"use client";

import React from "react";
import Link from "next/link";
import { BRAND } from "@/data/webaagan";

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case "Facebook":
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.56-.14-2.86-.14C11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "TikTok":
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
        </svg>
      );
    case "Threads":
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12a7 7 0 1 0-2.2 5.1" />
          <path d="M15 12a3 3 0 1 1-3-3c1.8 0 3 1.2 3 3v1.2a2.2 2.2 0 0 0 4.4 0V12" />
        </svg>
      );
    case "YouTube":
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
        </svg>
      );
    default:
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 8.98h4v12H3v-12zm7 0h3.8v1.64h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1v6.32h-4v-5.6c0-1.34-.03-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96v5.7h-4v-12z" />
        </svg>
      );
  }
}

export function SiteFooter() {
  return (
    <footer className="wa-footer wa-footer-minimal">
      <div className="container wf-minimal-inner">
        <div className="wf-minimal-brand">
          <Link className="wf-logo-lockup notranslate" href="/">
            <span className="wf-logo-tile">
              <img src="/assets/logo-icon.webp" alt="WebAagan logo" width={34} height={34} loading="lazy" decoding="async" />
            </span>
            <div>
              <span className="wf-brand-name">
                Web<em>Aagan</em>
              </span>
              <span className="wf-brand-tag">{BRAND.tagline}</span>
            </div>
          </Link>
          <p className="wf-minimal-copy">
            &copy; 2026 {BRAND.name} &middot; {BRAND.location}
          </p>
        </div>

        <div className="wf-socials wf-socials-minimal" aria-label="WebAagan social links">
          {BRAND.socials.map((s) => (
            <a
              key={s.name}
              className="wf-social-btn"
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WebAagan on ${s.name}`}
              title={`${s.name} (${s.handle})`}
            >
              <SocialIcon name={s.name} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
