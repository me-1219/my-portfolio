import { useCallback, useState } from "react";
import { profile, projects, type Project } from "../data";
import Lightbox from "./Lightbox";
import ProjectGallery from "./ProjectGallery";

function hostOf(url?: string) {
  if (!url) return undefined;
  try {
    return new URL(url).host;
  } catch {
    return undefined;
  }
}

export default function ProjectsPage() {
  const [box, setBox] = useState<{ project: Project; index: number } | null>(null);
  const close = useCallback(() => setBox(null), []);

  return (
    <main className="about">
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href="/">{profile.name}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Projects</span>
      </nav>

      <h1>Projects</h1>
      <p className="lead">Websites, apps and servers I have built and shipped.</p>

      <div className="pgrid" aria-live="polite">
        {projects.map((p) => (
          <article key={p.title} className={`pcard ${p.featured ? "wide" : ""}`}>
            {p.images && p.images.length > 0 ? (
              <ProjectGallery images={p.images} host={hostOf(p.live)} onOpen={(index) => setBox({ project: p, index })} />
            ) : (
              <div className="shot ph" aria-hidden="true">{p.title}</div>
            )}

            <div className="pbody">
              {p.featured && <span className="badge">★ Featured</span>}
              <div className="ptop">
                <h2>{p.title}</h2>
                <span className="pmeta">{p.role} · {p.year}</span>
              </div>
              <p className="pdesc">{p.description}</p>

              {p.highlights && p.highlights.length > 0 && (
                <ul className="phl">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}

              <div className="tags">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              {(p.live || p.code) && (
                <div className="card-links">
                  {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer">Live site ↗</a>}
                  {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer">Code ↗</a>}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="btns xp-cta">
        <a className="pill main" href="/contact">Start a project</a>
        <a className="pill" href="/experience">See experience</a>
      </div>

      {box && <Lightbox images={box.project.images ?? []} start={box.index} title={box.project.title} onClose={close} />}
    </main>
  );
}
