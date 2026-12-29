import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, NPR_PACKAGES, buildWhatsAppUrl } from "@/data/webaagan";
import { ServicesBento } from "@/components/ServicesBento";
import { PriceEstimator } from "@/components/PriceEstimator";

export const metadata: Metadata = {
  title: "Services & NPR Pricing",
  description:
    "Explore WebAagan's web design services and transparent NPR pricing for Nepali businesses — starting from Rs. 14,999 with an interactive 3-click cost estimator.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Services &amp; Pricing</span>
          </nav>
          <div className="page-hero-row">
            <div>
              <span className="kicker">Our Services &amp; Transparent NPR Pricing</span>
              <h1>
                Websites built to <em>bring inquiries.</em>
              </h1>
              <p className="page-lead">
                Every website is mobile-first, fast on Nepali 4G networks, and priced clearly in NPR — with Google Maps, WhatsApp booking, and local Kohalpur support included.
              </p>
            </div>
            <a className="btn btn-primary btn-lg" href="#estimator">
              <span>Estimate Your Cost</span>
              <svg className="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ServicesBento />
        </div>
      </section>

      <section className="section section-cream-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">Transparent Nepali Packages</span>
              <h2>
                Clear NPR scope, <em>no hidden fees.</em>
              </h2>
            </div>
            <span className="cw-sub">Custom quotes available for larger web apps</span>
          </div>

          <div className="packages-grid">
            {NPR_PACKAGES.map((pkg) => (
              <article
                key={pkg.key}
                className={`pkg-card ${pkg.featured ? "pkg-featured" : ""}`}
              >
                <span className={`pkg-label ${pkg.featured ? "pkg-label-accent" : ""}`}>
                  {pkg.badge}
                </span>
                <h3>{pkg.title}</h3>
                <div className="pkg-price-row">
                  <span className="pkg-price">{pkg.price}</span>
                  <span className="pkg-price-note">{pkg.priceNote}</span>
                </div>
                <p>{pkg.summary}</p>
                <ul className="pkg-list">
                  {pkg.features.map((feat) => (
                    <li key={feat}>
                      <svg className="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  className={`btn ${pkg.featured ? "btn-primary" : "btn-outline"} btn-block`}
                  href={`/contact?service=${encodeURIComponent(pkg.serviceQuery)}`}
                >
                  {pkg.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="estimator-section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">3-Click Cost Estimator</span>
              <h2>
                Calculate your <em>NPR estimate.</em>
              </h2>
            </div>
            <span className="cw-sub">Pick your site type + features and send straight to WhatsApp</span>
          </div>
          <PriceEstimator />
        </div>
      </section>

      <section className="section section-cream-alt">
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2>Not sure which package fits your business?</h2>
              <p>Message us on WhatsApp and get honest advice within minutes.</p>
            </div>
            <div className="cta-banner-actions">
              <Link className="btn btn-cream btn-lg" href="/contact">
                Get Free Quote
              </Link>
              <a
                className="btn btn-emerald btn-lg"
                href={buildWhatsAppUrl("Namaste WebAagan! Help me pick the right website package for my business.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp: {BRAND.phoneShort}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
