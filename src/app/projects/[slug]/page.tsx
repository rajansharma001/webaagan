import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, buildWhatsAppUrl } from "@/data/webaagan";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const proj = PROJECTS.find((p) => p.slug === slug);
  if (!proj) return { title: "Project Case Study" };
  return {
    title: proj.title,
    description: proj.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const proj = PROJECTS.find((p) => p.slug === slug);
  if (!proj) notFound();

  const moreProjects = PROJECTS.filter((p) => p.slug !== proj.slug).slice(0, 3);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/projects">Projects</Link>
            <span aria-hidden="true">/</span>
            <span>{proj.title}</span>
          </nav>

          <div className="sp-header">
            <div>
              <div className="sp-badges">
                <span className="status-badge badge-done">{proj.statusLabel}</span>
                <span className="sp-meta-chip">{proj.location}</span>
                <span className="sp-meta-chip">{proj.category}</span>
              </div>
              <h1>{proj.title}</h1>
              <p className="page-lead">{proj.summary}</p>
            </div>

            <div className="sp-head-actions">
              {proj.liveUrl && (
                <a
                  className="btn btn-primary btn-lg"
                  href={proj.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit {proj.url} ↗
                </a>
              )}
              <a
                className="btn btn-emerald btn-lg"
                href={buildWhatsAppUrl(
                  `Namaste WebAagan! I viewed the ${proj.title} case study and would like something similar for my business.`
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Desktop + Mobile Dual Real Screenshots */}
          <div className="sp-dual-preview">
            <div className="sp-hero-frame">
              <img src={proj.image} alt={`${proj.title} desktop view`} />
            </div>
            <div className="sp-mobile-frame">
              <div className="sp-mobile-notch" aria-hidden="true" />
              <img src={proj.mobileImage} alt={`${proj.title} mobile view`} />
            </div>
          </div>

          <div className="sp-content-grid">
            <div className="sp-story">
              <div className="sp-block">
                <h2>Client Goal</h2>
                <p>{proj.goal}</p>
              </div>
              <div className="sp-block">
                <h2>What WebAagan Built</h2>
                <p>{proj.solution}</p>
              </div>
              <div className="sp-block">
                <h2>Outcome</h2>
                <p>{proj.outcome}</p>
              </div>
            </div>

            <aside className="sp-sidebar">
              <div className="sp-info-card">
                <h3>Project Details</h3>
                <dl className="sp-dl">
                  <div>
                    <dt>Location</dt>
                    <dd>{proj.location}</dd>
                  </div>
                  <div>
                    <dt>Category</dt>
                    <dd>{proj.category}</dd>
                  </div>
                  <div>
                    <dt>Status</dt>
                    <dd>{proj.statusLabel}</dd>
                  </div>
                  <div>
                    <dt>Domain</dt>
                    <dd>
                      {proj.liveUrl ? (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "var(--emerald)", fontWeight: 700 }}
                        >
                          {proj.url} ↗
                        </a>
                      ) : (
                        proj.url
                      )}
                    </dd>
                  </div>
                </dl>

                <h4>Included Deliverables</h4>
                <ul className="sp-deliverables">
                  {proj.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>

                <Link
                  className="btn btn-primary btn-block"
                  href={`/contact?service=${encodeURIComponent(proj.service)}`}
                >
                  Request Similar Quote &rarr;
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section-cream-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">More Work</span>
              <h2>
                Explore other <em>projects.</em>
              </h2>
            </div>
            <Link className="link-arrow" href="/projects">
              View all projects &rarr;
            </Link>
          </div>
          <div className="projects-grid">
            {moreProjects.map((mp) => (
              <Link key={mp.slug} className="project-card" href={`/projects/${mp.slug}`}>
                <div className="proj-media">
                  <img src={mp.image} alt={mp.title} loading="lazy" />
                  <div className="proj-media-overlay">
                    <span className="status-badge badge-done">{mp.statusLabel}</span>
                    <span className="proj-loc-badge">{mp.location}</span>
                  </div>
                </div>
                <div className="proj-body">
                  <div className="proj-info">
                    <h3>{mp.title}</h3>
                    <div className="proj-tags">
                      {mp.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <span className="proj-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
