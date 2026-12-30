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
    alternates: {
      canonical: `/projects/${proj.slug}`,
    },
    openGraph: {
      title: `${proj.title} | WebAagan`,
      description: proj.summary,
      url: `https://webaagan.com/projects/${proj.slug}`,
      images: [{ url: proj.image, width: 960, height: 600, alt: proj.title }],
    },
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
          <div className="sp-header">
            <div>
              <h1>{proj.title}</h1>
              <p className="page-lead">{proj.url} &middot; {proj.location}</p>
            </div>

            <div className="sp-head-actions">
              {proj.liveUrl && (
                <a
                  className="btn btn-primary"
                  href={proj.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit {proj.url} ↗
                </a>
              )}
              <a
                className="btn btn-emerald"
                href={buildWhatsAppUrl(
                  `Namaste WebAagan! I viewed ${proj.title} and would like something similar for my business.`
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
              <img src={proj.image} alt={`${proj.title} desktop view`} width={960} height={600} fetchPriority="high" />
            </div>
            <div className="sp-mobile-frame">
              <div className="sp-mobile-notch" aria-hidden="true" />
              <img src={proj.mobileImage} alt={`${proj.title} mobile view`} width={460} height={818} loading="lazy" decoding="async" />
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
              <Link key={mp.slug} className="project-card project-card-clean" href={`/projects/${mp.slug}`}>
                <div className="proj-media">
                  <img src={mp.image} alt={`${mp.title} website preview`} width={960} height={600} loading="lazy" decoding="async" />
                </div>
                <div className="proj-body proj-body-clean">
                  <div className="proj-info">
                    <div className="proj-title-row">
                      <h3>{mp.title}</h3>
                      <span className={`proj-status-badge ${mp.filterKey === "live" ? "is-live" : "is-demo"}`}>
                        {mp.filterKey === "live" ? "Live" : "Demo"}
                      </span>
                    </div>
                    <span className="proj-domain notranslate">{mp.url}</span>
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
