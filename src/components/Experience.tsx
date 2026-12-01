import { experience } from "../data";

export default function Experience() {
  return (
    <section id="experience">
      <div className="shead">
        <p>Experience</p>
        <a href="#/experience">More →</a>
      </div>
      <ul className="list">
        {experience.map((e) => (
          <li key={`${e.org}-${e.period}`}>
            <a href="#/experience">
              <span className="l-name">{e.org}</span>
              <span className="l-meta">{e.period}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
