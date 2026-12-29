import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, NPR_PACKAGES, PACKAGE_ADDONS, buildWhatsAppUrl } from "@/data/webaagan";
import { ServicesBento } from "@/components/ServicesBento";

export const metadata: Metadata = {
  title: "Services & NPR Pricing",
  description:
    "WebAagan web design packages starting from Rs. 14,999 (4–7 pages Template WordPress), Rs. 29,999 (8–14 pages Custom WordPress, 90+ PageSpeed) & Rs. 39,999 (WooCommerce / Next.js) — with 1st-yr domain & hosting, SEO, Google Maps & Linktree. International projects quoted in USD.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-row">
            <div>
              <h1>
                Services &amp; <em>Pricing.</em>
              </h1>
              <p className="page-lead">
                Mobile-first websites with transparent NPR pricing.
              </p>
            </div>
            <a className="btn btn-primary" href="#packages">
              <span>View Packages</span>
              <svg className="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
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

      <section className="section section-cream-alt" id="packages">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">Transparent Nepali Packages</span>
              <h2>
                Clear NPR scope, <em>no hidden fees.</em>
              </h2>
            </div>
            <span className="cw-sub">International projects quoted in USD</span>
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
                  <span className="pkg-price notranslate">{pkg.price}</span>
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

          <div className="addons-wrap">
            <div className="addons-head">
              <h3>Optional Add-Ons &amp; Upgrades</h3>
              <span>International projects quoted in USD</span>
            </div>
            <div className="addons-grid">
              {PACKAGE_ADDONS.map((addon) => (
                <div key={addon.title} className="addon-card">
                  <div className="addon-top">
                    <strong>{addon.title}</strong>
                    <span className="addon-price notranslate">{addon.price}</span>
                  </div>
                  <p>{addon.desc}</p>
                </div>
              ))}
            </div>
            <p className="pricing-footnote">
              1st-year domain &amp; shared hosting included in every package. Standard annual renewal applies from Year 2 (typically Rs. 6,000&ndash;10,000/yr). International clients are quoted in USD.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2>Not sure which package fits your business?</h2>
              <p>Message us on WhatsApp and get honest advice within minutes.</p>
            </div>
            <div className="cta-banner-actions">
              <Link className="btn btn-cream" href="/contact">
                Get Free Quote
              </Link>
              <a
                className="btn btn-emerald"
                href={buildWhatsAppUrl("Namaste WebAagan! Help me pick the right website package for my business.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp: <span className="notranslate">{BRAND.phoneShort}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
