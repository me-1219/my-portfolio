import { services, tools } from "../data";

export default function About() {
  return (
    <section id="services">
      <h2 className="label plain">What I do</h2>
      <ul className="rows">
        {services.map((s) => (
          <li key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ul>

      <h3 className="label plain spaced">Tools</h3>
      <div className="chips">
        {tools.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </section>
  );
}
