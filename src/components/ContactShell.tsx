"use client";

import React, { useEffect, useState } from "react";
import { BRAND, buildWhatsAppUrl } from "@/data/webaagan";
import { trackEvent } from "./AnalyticsScripts";

const SERVICE_TILES = [
  { value: "Business Website", label: "Business Website" },
  { value: "Hotel / Clinic Site", label: "Hotel / Clinic" },
  { value: "Online Store", label: "Online Store" },
  { value: "Website Redesign", label: "Redesign" },
];

interface ContactShellProps {
  selectedService?: string;
  headingKicker?: string;
  headingMain?: string;
  headingItalic?: string;
}

export function ContactShell({
  selectedService = "Business Website",
  headingKicker = "Contact WebAagan",
  headingMain = "Let’s build",
  headingItalic = "your website.",
}: ContactShellProps) {
  const [service, setService] = useState(selectedService);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [nameErr, setNameErr] = useState("");
  const [phoneErr, setPhoneErr] = useState("");
  const [copied, setCopied] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  useEffect(() => {
    if (selectedService) setService(selectedService);
  }, [selectedService]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;
    if (name.trim().length < 2) {
      setNameErr("Please enter your name.");
      valid = false;
    } else {
      setNameErr("");
    }
    if (phone.trim().length < 7) {
      setPhoneErr("Please enter a valid phone or WhatsApp number.");
      valid = false;
    } else {
      setPhoneErr("");
    }
    if (!valid) return;

    const lines = [
      "Namaste WebAagan! I'd like to request a free website quote:",
      `• Service: ${service}`,
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      note.trim() ? `• Business / Note: ${note.trim()}` : null,
    ].filter(Boolean);

    const waUrl = buildWhatsAppUrl(lines.join("\n"));
    trackEvent("quote_form_submit", { service });
    setStatusMsg("Opening WhatsApp with your quote details...");
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="contact-shell">
      {/* Deep Navy Brand Contact Panel */}
      <div className="contact-navy-panel">
        <div>
          <span className="kicker kicker-amber">{headingKicker}</span>
          <h2>
            {headingMain} <em>{headingItalic}</em>
          </h2>
          <p className="navy-sub">Talk in English or Nepali. Clear pricing with zero hidden fees.</p>
        </div>

        <div className="navy-details">
          <a
            className="navy-row"
            href={`tel:${BRAND.phoneTel}`}
            onClick={() => trackEvent("call_click", { source: "contact_panel" })}
          >
            <span className="navy-icon">
              <svg className="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <div>
              <span className="nr-label">Phone &amp; WhatsApp</span>
              <strong>{BRAND.phoneDisplay}</strong>
            </div>
          </a>

          <div className="navy-row">
            <span className="navy-icon">
              <svg className="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </span>
            <div className="nr-grow">
              <span className="nr-label">Email</span>
              <div className="email-inline">
                <a href={`mailto:${BRAND.email}`}>
                  <strong>{BRAND.email}</strong>
                </a>
                <button className="copy-btn-light" type="button" onClick={handleCopyEmail}>
                  <span>{copied ? "Copied!" : "Copy"}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="navy-row">
            <span className="navy-icon">
              <svg className="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
            <div>
              <span className="nr-label">Office Location</span>
              <strong>{BRAND.location}</strong>
            </div>
          </div>
        </div>

        {/* All 6 Verified Social Links + Founder Portfolio */}
        <div className="navy-links">
          {BRAND.socials.map((s) => (
            <a
              key={s.name}
              className="navy-link-chip"
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{s.name}</span>
              <svg className="icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          ))}
          <a
            className="navy-link-chip"
            href={BRAND.founderPortfolio}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>rajansharma.info.np</span>
            <svg className="icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </a>
        </div>
      </div>

      {/* Pure White Interactive Quote Studio */}
      <form className="quote-panel" id="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="qp-head">
          <h3>Request a Free Quote</h3>
          <p>Replies within 24 hours &mdash; zero obligation.</p>
        </div>

        <span className="qp-step">1. Select what you need</span>
        <div className="service-picker-grid" role="group" aria-label="Select service">
          {SERVICE_TILES.map((tile) => (
            <button
              key={tile.value}
              type="button"
              className={`svc-tile ${service === tile.value ? "is-selected" : ""}`}
              onClick={() => setService(tile.value)}
            >
              <span>{tile.label}</span>
            </button>
          ))}
        </div>

        <span className="qp-step">2. Your contact details</span>
        <div className="input-pair">
          <div className="field">
            <label className="sr-only" htmlFor="wa-name">
              Your Name
            </label>
            <input
              id="wa-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              autoComplete="name"
            />
            {nameErr && <span className="field-error">{nameErr}</span>}
          </div>

          <div className="field">
            <label className="sr-only" htmlFor="wa-phone">
              Phone or WhatsApp
            </label>
            <input
              id="wa-phone"
              name="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone / WhatsApp"
              autoComplete="tel"
            />
            {phoneErr && <span className="field-error">{phoneErr}</span>}
          </div>
        </div>

        <div className="field">
          <label className="sr-only" htmlFor="wa-note">
            Short note (optional)
          </label>
          <input
            id="wa-note"
            name="note"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Business name or short note (optional)"
          />
        </div>

        <div className="form-actions-row">
          <button className="btn btn-primary btn-lg btn-block" type="submit">
            <span>Send Inquiry</span>
            <svg className="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
          <a
            className="btn btn-emerald btn-lg btn-block"
            href={buildWhatsAppUrl(`Namaste WebAagan! I'm interested in a ${service}.`)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { source: "contact_form", service })}
          >
            <svg className="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
            </svg>
            <span>WhatsApp</span>
          </a>
        </div>

        {statusMsg && (
          <div className="form-status" role="status" aria-live="polite">
            {statusMsg}
          </div>
        )}
      </form>
    </div>
  );
}
