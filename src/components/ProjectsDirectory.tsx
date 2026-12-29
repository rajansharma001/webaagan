"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PROJECTS, buildWhatsAppUrl } from "@/data/webaagan";

export function ProjectsDirectory() {
  const [filter, setFilter] = useState<"all" | "live" | "showcase">("all");

  const filtered =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.filterKey === filter);
  const liveCount = PROJECTS.filter((p) => p.filterKey === "live").length;
  const showcaseCount = PROJECTS.filter((p) => p.filterKey === "showcase").length;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Projects</span>
          </nav>
          <div className="page-hero-row">
            <div>
              <span className="kicker">Our Portfolio</span>
              <h1>
                Live &amp; <em>Featured</em> Work.
              </h1>
              <p className="page-lead">
                Click any project below to view its full case study, desktop &amp; mobile previews, and deliverables.
              </p>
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
                Live Sites ({liveCount})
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
        </div>
      </section>

      <section className="section section-cream-alt">
        <div className="container">
          <div className="projects-grid">
            {filtered.map((proj) => (
              <Link key={proj.slug} className="project-card" href={`/projects/${proj.slug}`}>
                <div className="proj-media">
                  <img src={proj.image} alt={proj.title} loading="lazy" />
                  <div className="proj-media-overlay">
                    <span className="status-badge badge-done">{proj.statusLabel}</span>
                    <span className="proj-loc-badge">{proj.location}</span>
                  </div>
                </div>
                <div className="proj-body">
                  <div className="proj-info">
                    <h3>{proj.title}</h3>
                    <div className="proj-tags">
                      {proj.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <span className="proj-arrow" aria-hidden="true">
                    <svg className="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 7h10v10" />
                      <path d="M7 17 17 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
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
              <Link className="btn btn-cream btn-lg" href="/contact">
                Start Your Project
              </Link>
              <a
                className="btn btn-emerald btn-lg"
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
    </>
  );
}
