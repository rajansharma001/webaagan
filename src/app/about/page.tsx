import type { Metadata } from "next";
import Link from "next/link";
import { BRAND } from "@/data/webaagan";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about WebAagan, a Kohalpur-based web studio helping Nepali businesses look trustworthy online and get direct customer inquiries.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>About</span>
          </nav>
          <div className="page-hero-row">
            <div>
              <span className="kicker">About WebAagan</span>
              <h1>
                Built in Kohalpur, <em>trusted</em> across Nepal.
              </h1>
              <p className="page-lead">
                WebAagan builds clean, mobile-first websites for Nepali businesses &mdash; travel agencies, online stores, clinics, hotels, NGOs, and schools &mdash; so customers can find you, trust you, and contact you easily.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-grid">
            <article className="about-card">
              <span className="bs-num">01</span>
              <h3>Simple &amp; Practical</h3>
              <p>
                No confusing technical jargon. We explain options clearly in English or Nepali so you always feel in control.
              </p>
            </article>
            <article className="about-card">
              <span className="bs-num">02</span>
              <h3>Mobile-First Speed</h3>
              <p>
                Most Nepali customers browse on phones. Every site is tuned to load fast on 4G and look crisp on small screens.
              </p>
            </article>
            <article className="about-card">
              <span className="bs-num">03</span>
              <h3>Built for Inquiries</h3>
              <p>
                Clear services, Google Maps pins, contact forms, and WhatsApp buttons make reaching your business effortless.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-cream-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">How We Work</span>
              <h2>
                Three simple <em>steps</em> to launch.
              </h2>
            </div>
          </div>
          <div className="steps-three">
            <div className="step-box">
              <span className="cfj-num">01</span>
              <h3>Message or Call</h3>
              <p>
                Share your business type, services, and photos on WhatsApp ({BRAND.phoneDisplay}) or meet us in Kohalpur.
              </p>
            </div>
            <div className="step-box">
              <span className="cfj-num">02</span>
              <h3>Preview on Your Phone</h3>
              <p>
                We design and share a live preview link so you can check every page and request changes before launch.
              </p>
            </div>
            <div className="step-box">
              <span className="cfj-num">03</span>
              <h3>Launch &amp; Support</h3>
              <p>
                Your site goes live with full ownership, Google Maps setup, and friendly local support whenever you need updates.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2>Ready to bring your business online?</h2>
              <p>Based in {BRAND.location} &middot; Serving businesses across Nepal.</p>
            </div>
            <div className="cta-banner-actions">
              <Link className="btn btn-cream btn-lg" href="/contact">
                Contact WebAagan
              </Link>
              <a
                className="btn btn-emerald btn-lg"
                href={BRAND.founderPortfolio}
                target="_blank"
                rel="noopener noreferrer"
              >
                Founder Portfolio
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
