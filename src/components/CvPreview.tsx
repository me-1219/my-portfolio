import { memo, type ReactNode } from "react";
import { cv, profile } from "../data";

type Props = { decorative?: boolean };

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="p-sec">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

// Renders a real link, or plain text when there is no href or the preview is decorative
// (the tilted page on the left sits inside a button, and links cannot be nested in buttons).
function Val({ href, children, plain }: { href?: string; children: ReactNode; plain: boolean }) {
  if (!href || plain) return <>{children}</>;
  const external = /^https?:/.test(href);
  return (
    <a
      className="p-link"
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

function CvPreview({ decorative = false }: Props) {
  return (
    <article
      className="paper"
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : "Resume preview"}
    >
      <div className="paper-in">
        <header className="p-head">
          {profile.photo ? (
            <img className="p-avatar" src={profile.photo} alt="" />
          ) : (
            <div className="p-avatar">{profile.initials}</div>
          )}

          <div className="p-id">
            <h2 className="p-name">{profile.name}</h2>
            <p className="p-role">{profile.role}</p>
            <p className="p-sub">
            </p>
          </div>

          <dl className="p-contact">
            {cv.contact.map(({ k, v, href }) => (
              <div key={k} className="p-crow">
                <dt>{k}</dt>
                <dd>
                  <Val href={href} plain={decorative}>{v}</Val>
                </dd>
              </div>
            ))}
          </dl>
        </header>

        <p className="p-sum">{cv.summary}</p>

        <div className="p-cols">
          <div className="p-main">
            <Section title="Experience">
              {cv.experience.map((e) => (
                <div className="p-item" key={`${e.org}-${e.period}`}>
                  <div className="p-row">
                    <span>
                      <b>{e.org}</b> <span className="p-role2">{e.role}</span>
                    </span>
                    <span className="p-when">{e.period}</span>
                  </div>
                  <p>{e.text}</p>
                </div>
              ))}
            </Section>

            <Section title="Selected projects">
              <div className="p-proj">
                {cv.projects.map((p) => (
                  <div className="p-item" key={p.title}>
                    <div>
                      <b>{p.title}</b> <span className="p-when">{p.year}</span>
                    </div>
                    <p>{p.text}</p>
                    <span className="p-tags">{p.tags.join(" · ")}</span>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          <aside className="p-side">
            <Section title="Services">
              <ul className="p-list">
                {cv.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </Section>

            <Section title="Skills">
              <div className="p-chips">
                {cv.skills.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </Section>

            <Section title="Education">
              <ul className="p-list dots">
                {cv.education.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </Section>

            <Section title="Languages">
              <dl className="p-else">
                {cv.languages.map(({ k, v, href }) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>
                      <Val href={href} plain={decorative}>{v}</Val>
                    </dd>
                  </div>
                ))}
              </dl>
            </Section>
          </aside>
        </div>

        <footer className="p-foot">
          <span>
          </span>
          <span>
            <Val href={`https://${profile.site}`} plain={decorative}>{profile.site}</Val>
            {" · "}
            <Val href={`mailto:${profile.email}`} plain={decorative}>{profile.email}</Val>
          </span>
        </footer>
      </div>
    </article>
  );
}

export default memo(CvPreview);
