"use client";

import React, { useEffect } from "react";
import { BRAND, buildWhatsAppUrl } from "@/data/webaagan";
import { COPY, useLanguage } from "./LanguageContext";
import { trackEvent } from "./AnalyticsScripts";

interface ShowreelModalProps {
  open: boolean;
  onClose: () => void;
}

export function ShowreelModal({ open, onClose }: ShowreelModalProps) {
  const { lang } = useLanguage();
  const t = COPY[lang];

  useEffect(() => {
    if (!open) return;
    trackEvent("open_showreel_modal", { source: "hero" });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reel-modal-title"
      onClick={onClose}
    >
      <div className="modal-box reel-modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="reel-modal-head">
          <div>
            <span className="kicker" style={{ display: "block", marginBottom: 4 }}>
              {t.reelKicker}
            </span>
            <h3 id="reel-modal-title">{t.reelTitle}</h3>
          </div>
          <button
            type="button"
            className="reel-close-btn"
            aria-label="Close showreel video"
            onClick={onClose}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="reel-video-wrap">
          <video
            src="/assets/webaagan-showreel.mp4"
            poster="/assets/work-ambikeshori.jpg"
            controls
            autoPlay
            playsInline
          />
        </div>

        <div className="reel-modal-foot">
          <span className="reel-foot-note">{t.reelFoot}</span>
          <a
            className="btn btn-emerald btn-sm"
            href={buildWhatsAppUrl(
              "Namaste WebAagan! I just watched your 60s showreel and want a free demo for my business."
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { source: "showreel_modal" })}
          >
            WhatsApp {BRAND.phoneShort} &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}
