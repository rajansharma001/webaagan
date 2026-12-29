"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ProjectCase, buildWhatsAppUrl } from "@/data/webaagan";

interface ProjectQuickModalProps {
  project: ProjectCase | null;
  onClose: () => void;
  onRequestSimilar?: (service: string) => void;
}

export function ProjectQuickModal({
  project,
  onClose,
  onRequestSimilar,
}: ProjectQuickModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  const isLiveClient = project.filterKey === "live";

  return (
    <div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-media">
          <img src={project.image} alt={`${project.title} website preview`} width={960} height={600} decoding="async" />
          <button
            className="modal-close"
            type="button"
            aria-label="Close project preview"
            onClick={onClose}
          >
            <svg className="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-head-row">
            <span className="modal-domain-label notranslate">{project.url}</span>
            <span className={`modal-type-chip ${isLiveClient ? "is-live" : "is-demo"}`}>
              {isLiveClient ? "Live Client" : "Website Demo"}
            </span>
          </div>

          <h3 id="modal-title">{project.title}</h3>
          <p>{project.summary}</p>

          <ul className="modal-features">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <div className="modal-actions">
            {project.liveUrl ? (
              <a
                className="btn btn-primary btn-block"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {isLiveClient ? `Visit ${project.url} ↗` : "Open Live Demo ↗"}
              </a>
            ) : (
              <a
                className="btn btn-emerald btn-block"
                href={buildWhatsAppUrl(
                  `Namaste WebAagan! I saw the ${project.title} demo and want a similar website for my business.`
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask on WhatsApp &rarr;
              </a>
            )}

            {onRequestSimilar ? (
              <button
                type="button"
                className="btn btn-outline btn-block"
                onClick={() => {
                  const svc = project.service;
                  onClose();
                  onRequestSimilar(svc);
                }}
              >
                Build Something Similar
              </button>
            ) : (
              <Link
                className="btn btn-outline btn-block"
                href={`/contact?service=${encodeURIComponent(project.service)}`}
                onClick={onClose}
              >
                Build Something Similar
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
