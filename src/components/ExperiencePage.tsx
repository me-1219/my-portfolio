import { experience, profile } from "../data";

type Props = { onCv: () => void };

export default function ExperiencePage({ onCv }: Props) {
  return (
    <main className="about">
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href="/">{profile.name}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Experience</span>
      </nav>

      <h1>Experience</h1>
      <p className="lead">Where I have worked and what I built there.</p>

      <ol className="xp">
        {experience.map((e) => (
          <li key={`${e.org}-${e.period}`}>
            <div className="xp-top">
              <div>
                <h2>{e.org}</h2>
                <p className="xp-role">{e.role}</p>
              </div>
              <div className="xp-meta">
                <span>{e.period}</span>
                {e.place && <span>{e.place}</span>}
                {e.current && <em>Current</em>}
              </div>
            </div>

            <p className="xp-text">{e.text}</p>

            <ul className="xp-points">
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>

            <div className="tags">
              {e.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </li>
        ))}
      </ol>

      <div className="btns xp-cta">
        <button className="pill main" onClick={onCv}>View résumé</button>
        <a className="pill" href="/projects">Work with me</a>
      </div>
    </main>
  );
}
