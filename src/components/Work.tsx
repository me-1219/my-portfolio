import { projects } from "../data";

export default function Work() {
  return (
    <section id="work">
      <div className="shead">
        <p>Projects</p>
        <a href="#/projects">More →</a>
      </div>
      <ul className="list">
        {projects.slice(0, 4).map((p) => {
          const href = p.live ?? "#/projects";
          const external = href.startsWith("http");
          return (
            <li key={p.title}>
              <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <span className="l-name">{p.title}</span>
                <span className="l-meta">{p.role} · {p.year}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
