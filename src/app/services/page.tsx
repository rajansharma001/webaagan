import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, NPR_PACKAGES, buildWhatsAppUrl } from "@/data/webaagan";
import { ServicesPackagesClient } from "@/components/ServicesPackagesClient";

export const metadata: Metadata = {
  title: "Services & Pricing (NPR / USD)",
  description:
    "WebAagan web design packages in NPR (From Rs. 14,999, Rs. 29,999, Rs. 39,999) and competitive USD ($199, $349, $499) for international clients — with 1st-yr domain & hosting, SEO, Google Maps & custom Linktree.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "WebAagan Website Packages",
    url: "https://webaagan.com/services",
    itemListElement: NPR_PACKAGES.map((pkg, idx) => ({
      "@type": "Offer",
      position: idx + 1,
      name: pkg.title,
      description: pkg.summary,
      priceCurrency: "NPR",
      price: pkg.key === "starter" ? "14999" : pkg.key === "growth" ? "29999" : "39999",
      availability: "https://schema.org/InStock",
      url: "https://webaagan.com/services#packages",
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-row">
            <div>
              <h1>
                Services &amp; <em>Pricing.</em>
              </h1>
              <p className="page-lead">
                Transparent packages in NPR for Nepal and competitive USD for international clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream-alt" id="packages">
        <div className="container">
          <h2 className="sr-only">Website Packages &amp; Pricing</h2>
          <ServicesPackagesClient />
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
