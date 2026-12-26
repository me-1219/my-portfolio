import { useState, type ReactNode } from "react";
import { hero, profile } from "../data";

const ICONS: Record<string, ReactNode> = {
  github: <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />,
  linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m3 8 9 6 9-6" /></>,
  telegram: <><path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4z" /></>,
  phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />,
  whatsapp: <><path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L4 20l1.1-4a8.2 8.2 0 1 1 15.1-4.3Z" /><path d="M8.8 8.2c.2-.3.5-.4.8-.2l1.1.6c.3.2.4.5.2.8l-.5.7c.6 1.1 1.5 2 2.6 2.6l.7-.5c.3-.2.6-.2.8.1l.7 1.1c.2.3.1.6-.2.8-.6.4-1.2.6-1.9.4-2.6-.7-4.5-2.6-5.2-5.2-.1-.6.1-1.3.9-1.9Z" /></>,
  instagram: <><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><path d="M17.5 6.5h.01" /></>,
  youtube: <><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" /><path d="m9.75 15.02 5.75-3.27-5.75-3.27z" /></>,
};

const Svg = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

type Props = { onCv: () => void };

export default function Hero({ onCv }: Props) {
  const [alt, setAlt] = useState(false);
  const hasAlt = Boolean(hero.photoHover);

  // Phones have no hover, so a tap swaps the photo there.
  const onTap = () => {
    if (!window.matchMedia("(hover: hover)").matches) setAlt((a) => !a);
  };

  const images = (
    <>
      <img
        className="a"
        src={hero.photo}
        alt={`Portrait of ${profile.name}`}
        width={800}
        height={1000}
        fetchPriority="high"
      />
      {hasAlt && <img className="b" src={hero.photoHover} alt="" aria-hidden="true" width={800} height={1000} />}
    </>
  );

  return (
    <section className="me" id="home">
      {hasAlt ? (
        <button type="button" className={`pic ${alt ? "alt" : ""}`} onClick={onTap} aria-label="Switch photo">
          {images}
        </button>
      ) : (
        <div className="pic">{images}</div>
      )}

      <div className="mtext">
        <div className="mhead">
          <span className="logo">
            <img src="/apple-touch-icon.png" alt="" width={64} height={64} />
          </span>
          <div>
            <h1>{profile.name}</h1>
            <p className="mrole">{hero.tagline}</p>
          </div>
        </div>

        {hero.bio.map((p) => (
          <p key={p}>{p}</p>
        ))}

        <ul className="icons" aria-label="Links">
          {hero.links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                aria-label={l.label}
                title={l.label}
                {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <Svg>{ICONS[l.icon] ?? ICONS.mail}</Svg>
              </a>
            </li>
          ))}
        </ul>

        {/* <div className="btns">
          <a className="pill main" href="/contact">
            <Svg>{ICONS.telegram}</Svg> Hire me
          </a>
          <a className="pill" href="/projects">See work</a>
          <button type="button" className="pill" onClick={onCv}>Résumé</button>
        </div> */}
      </div>
    </section>
  );
}
