import { services, tools } from "../data";

export default function About() {
  return (
    <section id="services">
      <p className="label plain">What I do</p>
      <ul className="rows">
        {services.map((s) => (
          <li key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ul>

      <p className="label plain spaced">Tools</p>
      <div className="chips">
        {tools.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </section>
  );
}
