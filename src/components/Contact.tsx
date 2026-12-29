import { links, profile } from "../data";

export default function Contact() {
  return (
    <section id="contact">
      <h2 className="label plain">Links</h2>
      <div className="linkchips">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {l.label}
          </a>
        ))}
      </div>

      <div className="cta">
        <div>
          <b>Have a project in mind?</b>
          <p>Send me a message — it lands straight in my inbox.</p>
        </div>
        <a className="pill main" href="/contact">Write →</a>
      </div>

      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </section>
  );
}
