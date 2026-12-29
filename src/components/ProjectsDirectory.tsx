"use client";

import React from "react";
import Link from "next/link";
import { PROJECTS, buildWhatsAppUrl } from "@/data/webaagan";

export function ProjectsDirectory() {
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
                Selected <em>Client</em> Work.
              </h1>
              <p className="page-lead">
                Real websites crafted by WebAagan for travel agencies, e-commerce brands, clinics, and institutions across Nepal.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream-alt">
        <div className="container">
          <div className="projects-grid-five">
            {PROJECTS.map((proj) => (
              <Link
                key={proj.slug}
                className="project-card project-card-clean"
                href={proj.liveUrl ?? `/projects/${proj.slug}`}
                target={proj.liveUrl ? "_blank" : undefined}
                rel={proj.liveUrl ? "noopener noreferrer" : undefined}
              >
                <div className="proj-media">
                  <img src={proj.image} alt={proj.title} loading="lazy" />
                </div>
                <div className="proj-body proj-body-clean">
                  <div className="proj-info">
                    <h3>{proj.title}</h3>
                    <span className="proj-domain">{proj.url}</span>
                  </div>
                  <span className="proj-arrow" aria-hidden="true">
                    <svg className="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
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
    </>
  );
}
