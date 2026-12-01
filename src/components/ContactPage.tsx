import { useState, type FormEvent } from "react";
import { contactPage, profile } from "../data";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  // Opens the visitor's email app with the message filled in.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const message = String(f.get("message") ?? "").trim();

    const subject = `Message from ${name}`;
    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <main className="about">
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href="#/">{profile.name}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Contact</span>
      </nav>

      <h1>Let’s work together</h1>
      <p className="lead">Have a project, a job, or just a question? Send me a message.</p>

      {contactPage.available && (
        <p className="avail">
          <i aria-hidden="true" />
          {contactPage.status}
        </p>
      )}

      <ul className="channels">
        {contactPage.channels.map((c) => (
          <li key={c.k}>
            <span className="ckey">{c.k}</span>
            {c.href ? (
              <a
                className="cval"
                href={c.href}
                {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {c.v}
              </a>
            ) : (
              <span className="cval">{c.v}</span>
            )}
            {c.copy && (
              <button className="chip-btn" onClick={copy} aria-live="polite">
                {copied ? "Copied" : "Copy"}
              </button>
            )}
          </li>
        ))}
      </ul>

      <p className="label">Send a message</p>
      <form className="cform" onSubmit={onSubmit}>
        <div className="two">
          <label className="field">
            Your name
            <input name="name" type="text" required autoComplete="name" placeholder="Your name" />
          </label>
          <label className="field">
            Your email
            <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
          </label>
        </div>
        <label className="field">
          Message
          <textarea name="message" required rows={6} placeholder="Tell me about your project…" />
        </label>

        <button className="pill main" type="submit">Send message</button>
        <p className="note" aria-live="polite">
          {sent
            ? "Your email app should open with the message ready. If it didn’t, use the email address above."
            : contactPage.reply}
        </p>
      </form>
    </main>
  );
}
