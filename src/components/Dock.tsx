import type { ReactNode } from "react";
import { profile } from "../data";
import type { Page } from "../hooks/usePage";
import type { Theme } from "../hooks/useTheme";

const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const items: { id: Page; label: string; href: string; icon: ReactNode }[] = [
  { id: "home", label: "Home", href: "/", icon: null },
  { id: "about", label: "About", href: "/about", icon: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></> },
  { id: "experience", label: "Experience", href: "/experience", icon: <><rect x="3" y="7" width="18" height="13" rx="3" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></> },
  { id: "projects", label: "Projects", href: "/projects", icon: <><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /></> },
  { id: "contact", label: "Contact", href: "/contact", icon: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m3 8 9 6 9-6" /></> },
];

type Props = { page: Page; theme: Theme; onTheme: () => void; onCv: () => void };

export default function Dock({ page, theme, onTheme, onCv }: Props) {
  return (
    <nav className="dock" aria-label="Main">
      {items.map(({ id, label, href, icon }) => (
        <a
          key={id}
          href={href}
          data-tip={label}
          aria-label={label}
          aria-current={page === id ? "page" : undefined}
          className={page === id ? "on" : ""}
        >
          {id === "home" ? (
            <img className="home-icon" src="/apple-touch-icon.png" alt="" />
          ) : icon ? (
            <Icon>{icon}</Icon>
          ) : (
            <span className="mono">{profile.initials}</span>
          )}
        </a>
      ))}
      <span className="sep" aria-hidden="true" />
      <button data-tip="Résumé" aria-label="Open résumé" onClick={onCv}>
        <Icon><path d="M7 3h8l4 4v14H7z" /><path d="M15 3v4h4M10 12h6M10 16h6" /></Icon>
      </button>
      <button data-tip={theme === "dark" ? "Light mode" : "Dark mode"} aria-label="Toggle theme" onClick={onTheme}>
        {theme === "dark" ? (
          <Icon><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></Icon>
        ) : (
          <Icon><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" /></Icon>
        )}
      </button>
    </nav>
  );
}
