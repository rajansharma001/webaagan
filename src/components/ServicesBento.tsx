"use client";

import React from "react";
import Link from "next/link";

interface ServicesBentoProps {
  onPickService?: (service: string) => void;
}

const SERVICE_CARDS = [
  {
    num: "01",
    title: "Business Websites",
    serviceKey: "Business Website",
    price: "From Rs. 14,999",
    desc: "Complete websites for businesses in Banke, Bardiya, Surkhet, across Nepal & worldwide — with domain, hosting & custom Linktree.",
    points: [
      "Domain, fast hosting & mobile-first layout",
      "Google Search Console, SEO & custom Link-in-Bio",
      "Direct 1-tap WhatsApp & call buttons",
    ],
    cta: "Start Website",
    featured: true,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Google Maps & Search SEO",
    serviceKey: "Business Website",
    price: "Included Free",
    desc: "Rank in Google Search & Maps across Banke, Bardiya, Surkhet, all of Nepal, and international searches.",
    points: [
      "Google Search Console & basic SEO setup",
      "Google Maps pin & business verification",
      "90+ PageSpeed on Custom & Next.js builds",
    ],
    cta: "Get Found Locally",
    featured: false,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Online Stores & Custom Apps",
    serviceKey: "Online Store",
    price: "From Rs. 39,999",
    desc: "Product catalogs and custom web systems built with Custom WordPress or Next.js, React & Node.js.",
    points: [
      "Custom WordPress or Next.js / React / Node.js",
      "Product catalog, search & Cash-on-Delivery flow",
      "WhatsApp order alerts (payment gateway add-on)",
    ],
    cta: "Launch Store",
    featured: false,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
        <path d="M2 7h20" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Redesign & Local Care",
    serviceKey: "Website Redesign",
    price: "Custom Upgrade",
    desc: "Turn slow, outdated sites into crisp, modern websites backed by responsive support right from Kohalpur.",
    points: [
      "Modern mobile-first UI refresh",
      "Speed & image optimization",
      "Ongoing updates over WhatsApp",
    ],
    cta: "Upgrade Site",
    featured: false,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
        <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
        <path d="M16 16h5v5" />
      </svg>
    ),
  },
];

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
    <div className="services-clean-grid">
      {SERVICE_CARDS.map((card) => (
        <article
          key={card.num}
          className={`svc-clean-card ${card.featured ? "is-featured" : ""}`}
        >
          <div className="svc-card-top">
            <span className="svc-icon-box">{card.icon}</span>
            <span className="svc-price-tag">{card.price}</span>
          </div>

          <h3>{card.title}</h3>
          <p className="svc-desc">{card.desc}</p>

          <ul className="svc-points">
            {card.points.map((pt) => (
              <li key={pt}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <Link
            className="svc-card-link"
            href={`/contact?service=${encodeURIComponent(card.serviceKey)}`}
            onClick={(e) => handlePick(card.serviceKey, e)}
          >
            <span>{card.cta}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </article>
      ))}
    </div>
  );
}
