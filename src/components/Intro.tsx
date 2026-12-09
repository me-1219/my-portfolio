import { useEffect, useState } from "react";
import { profile } from "../data";

const FONT = '"Mrs Saint Delafield"';
const HOLD_MS = 3800;   // how long the intro stays before it leaves
const LEAVE_MS = 700;   // fade-out time

// Where it shows: "home" = only the home page, "all" = any page you refresh.
const SHOW_ON: "home" | "all" = "home";

// 0 = every refresh. Set e.g. 30 to show it at most once per 30 minutes.
const REPEAT_AFTER_MIN = 0;
const LAST_KEY = "intro-last";

function shouldShow(): boolean {
  // Add ?intro to the address to force it (handy for testing).
  if (new URLSearchParams(window.location.search).has("intro")) return true;

  if (SHOW_ON === "home" && window.location.pathname.replace(/\/+$/, "") !== "") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;

  if (REPEAT_AFTER_MIN > 0) {
    try {
      const last = Number(localStorage.getItem(LAST_KEY) ?? 0);
      if (Date.now() - last < REPEAT_AFTER_MIN * 60_000) return false;
    } catch {
      /* storage unavailable, so just show it */
    }
  }
  return true;
}

type Phase = "wait" | "write" | "leave" | "done";

export default function Intro() {
  const [phase, setPhase] = useState<Phase>(() => (shouldShow() ? "wait" : "done"));

  // 1. Wait for the signature font, so the name never flashes in another font.
  useEffect(() => {
    if (phase !== "wait") return;
    let alive = true;
    const go = () => alive && setPhase("write");
    const timeout = window.setTimeout(go, 1500);
    document.fonts.load(`100px ${FONT}`, profile.name).then(go, go);
    return () => {
      alive = false;
      window.clearTimeout(timeout);
    };
  }, [phase]);

  // 2. While the signature is shown: lock scrolling, leave automatically, allow skipping.
  useEffect(() => {
    if (phase !== "write") return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => setPhase("leave"), HOLD_MS);
    const skip = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") setPhase("leave");
    };
    window.addEventListener("keydown", skip);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", skip);
      document.body.style.overflow = prev;
    };
  }, [phase]);

  // 3. Fade out, then remove it.
  useEffect(() => {
    if (phase !== "leave") return;
    if (REPEAT_AFTER_MIN > 0) {
      try {
        localStorage.setItem(LAST_KEY, String(Date.now()));
      } catch {
        /* ignore */
      }
    }
    const t = window.setTimeout(() => setPhase("done"), LEAVE_MS);
    return () => window.clearTimeout(t);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div className={`intro ${phase}`} onClick={() => setPhase("leave")} role="presentation">
      <svg className="sig" viewBox="0 0 1000 300" aria-hidden="true">
        <text x="500" y="175" textAnchor="middle">{profile.name}</text>
        <path className="swash" pathLength={1} d="M230 240 C 420 270, 640 216, 790 246" />
      </svg>
      <p className="sig-sub">{profile.role.split(" · ")[0]}</p>
      <span className="sig-skip">Click anywhere to skip</span>
    </div>
  );
}
