import { useMemo, useState } from "react";
import { profile, projects } from "../data";

export default function ProjectsPage() {
  const [tag, setTag] = useState("All");

  const tags = useMemo(
    () => ["All", ...Array.from(new Set(projects.flatMap((p) => p.tags)))],
    []
  );
  const list = tag === "All" ? projects : projects.filter((p) => p.tags.includes(tag));

  return (
    <main className="about">
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href="#/">{profile.name}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Projects</span>
      </nav>

      <h1>Projects</h1>
      <p className="lead">Websites, apps and servers I have built and shipped.</p>

      <div className="filters" role="group" aria-label="Filter projects by tag">
        {tags.map((t) => (
          <button key={t} className={`filter ${tag === t ? "on" : ""}`} aria-pressed={tag === t} onClick={() => setTag(t)}>
            {t}
          </button>
        ))}
      </div>

      <ol className="xp pj" aria-live="polite">
        {list.map((p, i) => (
          <li key={p.title}>
            <div className="xp-top">
              <div>
                <h2>{p.title}</h2>
                <p className="xp-role">{p.role}</p>
              </div>
              <div className="xp-meta">
                <span>{p.year}</span>
                <span className="pn">{String(i + 1).padStart(2, "0")}</span>
              </div>
            </div>

            <p className="xp-text">{p.description}</p>

            <div className="tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>

            {(p.live || p.code) && (
              <div className="card-links">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer">Live site ↗</a>
                )}
                {p.code && (
                  <a href={p.code} target="_blank" rel="noopener noreferrer">Code ↗</a>
                )}
              </div>
            )}
          </li>
        ))}
      </ol>

      {list.length === 0 && <p className="lead">No projects with this tag yet.</p>}

      <div className="btns xp-cta">
        <a className="pill main" href="#contact">Start a project</a>
        <a className="pill" href="#/experience">See experience</a>
      </div>
    </main>
  );
}
