import type { Metadata } from "next";
import Link from "next/link";
import { BRAND } from "@/data/webaagan";

export const metadata: Metadata = {
  title: "About",
  description:
    "WebAagan is based in Kohalpur, serving Banke, Bardiya, Surkhet, all of Nepal, and international clients with fast, easy to use business websites.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-row">
            <div>
              <h1>
                About <em>WebAagan.</em>
              </h1>
              <p className="page-lead">
                Kohalpur web studio serving Banke, Bardiya, Surkhet, all Nepal &amp; global clients.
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
              <h3>Fast on Phone</h3>
              <p>
                Most customers in Nepal open websites on their phone. We build fast websites that open quickly on 4G and are easy to use on small screens.
              </p>
            </article>
            <article className="about-card">
              <span className="bs-num">03</span>
              <h3>Built for Real Calls</h3>
              <p>
                Clear services, Google Maps pin, quote form, and WhatsApp buttons make it easy for customers to call or message your shop.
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
                Share your business type, services, and photos on WhatsApp ({BRAND.phoneDisplay}) or call directly.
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
              <p>Based in {BRAND.location} &middot; Serving Banke, Bardiya, Surkhet, Nepal &amp; Worldwide.</p>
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
