"use client";

import React, { useEffect } from "react";
import { BRAND, buildWhatsAppUrl } from "@/data/webaagan";
import { trackEvent } from "./AnalyticsScripts";

interface ShowreelModalProps {
  open: boolean;
  onClose: () => void;
}

export function ShowreelModal({ open, onClose }: ShowreelModalProps) {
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
          <h3 id="reel-modal-title">60s Studio Showreel</h3>
          <button
            type="button"
            className="reel-close-btn"
            aria-label="Close showreel video"
            onClick={onClose}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="reel-video-wrap">
          <video
            src="/assets/webaagan-showreel.mp4"
            poster="/assets/showreel-poster.webp"
            preload="none"
            controls
            autoPlay
            playsInline
          />
        </div>

        <div className="reel-modal-foot">
          <span className="reel-foot-note">Want a free preview for your business?</span>
          <a
            className="btn btn-emerald reel-wa-btn"
            href={buildWhatsAppUrl(
              "Namaste WebAagan! I just watched your 60s showreel and want a free demo for my business."
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { source: "showreel_modal" })}
          >
            WhatsApp <span className="notranslate">{BRAND.phoneShort}</span> &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}
