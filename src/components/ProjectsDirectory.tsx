"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PROJECTS, ProjectCase, buildWhatsAppUrl } from "@/data/webaagan";
import { ProjectQuickModal } from "./ProjectQuickModal";

const PER_PAGE = 9;

export function ProjectsDirectory() {
  const [page, setPage] = useState(1);
  const [modalProj, setModalProj] = useState<ProjectCase | null>(null);

  const totalPages = Math.max(1, Math.ceil(PROJECTS.length / PER_PAGE));
  const startIdx = (page - 1) * PER_PAGE;
  const visibleProjects = PROJECTS.slice(startIdx, startIdx + PER_PAGE);
  const endIdx = Math.min(startIdx + visibleProjects.length, PROJECTS.length);

  const goToPage = (next: number) => {
    const clamped = Math.min(Math.max(1, next), totalPages);
    setPage(clamped);
    const el = document.getElementById("projects-list");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-row">
            <div>
              <h1>
                Selected <em>Projects.</em>
              </h1>
              <p className="page-lead">
                Live client websites and interactive industry demos built by WebAagan.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream-alt" id="projects-list">
        <div className="container">
          <h2 className="sr-only">Portfolio &amp; Demo Showcase</h2>
          <div className="projects-grid-six">
            {visibleProjects.map((proj, idx) => (
              <article
                key={proj.slug}
                className="project-card project-card-clean"
                tabIndex={0}
                role="button"
                onClick={() => setModalProj(proj)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setModalProj(proj);
                  }
                }}
              >
                <div className="proj-media">
                  <img
                    src={proj.image}
                    alt={`${proj.title} website preview`}
                    width={960}
                    height={600}
                    loading={idx < 2 ? "eager" : "lazy"}
                    fetchPriority={idx === 0 ? "high" : undefined}
                    decoding={idx === 0 ? "sync" : "async"}
                  />
                </div>
                <div className="proj-body proj-body-clean">
                  <div className="proj-info">
                    <div className="proj-title-row">
                      <h3>{proj.title}</h3>
                      <span className={`proj-status-badge ${proj.filterKey === "live" ? "is-live" : "is-demo"}`}>
                        {proj.filterKey === "live" ? "Live" : "Demo"}
                      </span>
                    </div>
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

          {totalPages > 1 && (
            <nav className="proj-pagination" aria-label="Projects pagination">
              <span className="pp-meta">
                Showing {startIdx + 1}&ndash;{endIdx} of {PROJECTS.length}
              </span>
              <div className="pp-controls">
                <button
                  type="button"
                  className="pp-btn"
                  disabled={page === 1}
                  onClick={() => goToPage(page - 1)}
                >
                  &larr; Prev
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={`pp-btn pp-num ${p === page ? "is-active" : ""}`}
                    aria-current={p === page ? "page" : undefined}
                    onClick={() => goToPage(p)}
                  >
                    {p}
                  </button>
                ))}
                <button
                  type="button"
                  className="pp-btn"
                  disabled={page === totalPages}
                  onClick={() => goToPage(page + 1)}
                >
                  Next &rarr;
                </button>
              </div>
            </nav>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2>Want your business featured here next?</h2>
              <p>Start with a quick, free consultation on WhatsApp or phone.</p>
            </div>
            <div className="cta-banner-actions">
              <Link className="btn btn-cream" href="/contact">
                Start Your Project
              </Link>
              <a
                className="btn btn-emerald"
                href={buildWhatsAppUrl("Namaste WebAagan! I saw your projects and want to discuss a website for my business.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <ProjectQuickModal
        project={modalProj}
        onClose={() => setModalProj(null)}
      />
    </>
  );
}
