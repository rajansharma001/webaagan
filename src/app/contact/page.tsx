import type { Metadata } from "next";
import Link from "next/link";
import { ContactShell } from "@/components/ContactShell";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact WebAagan in Kohalpur, Banke, Nepal via phone, WhatsApp (+977 984-9809355), or email (webaagan@gmail.com) for a free website quote.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const initialService = service || "Business Website";

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Contact</span>
          </nav>
          <div className="page-hero-row">
            <div>
              <span className="kicker">Get In Touch</span>
              <h1>
                Let&rsquo;s talk about <em>your website.</em>
              </h1>
              <p className="page-lead">
                Call, message on WhatsApp, or send a quick quote request below. Based in Kohalpur, Banke, serving clients across Nepal.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream-alt">
        <div className="container">
          <ContactShell
            selectedService={initialService}
            headingKicker="Direct Contact"
            headingMain="Reach WebAagan"
            headingItalic="directly."
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">Quick Answers</span>
              <h2>
                Common <em>questions.</em>
              </h2>
            </div>
          </div>
          <FaqAccordion />
        </div>
      </section>
    </>
  );
}
