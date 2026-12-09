import { useEffect, useState } from "react";
import { profile } from "../data";

const KEY = "intro-seen";
const FONT = '"Mrs Saint Delafield"';
const HOLD_MS = 3800;  // how long the intro stays before it leaves
const LEAVE_MS = 700;  // fade-out time

function shouldShow(): boolean {
  // Home page only, so deep links from Google go straight to the content.
  if (window.location.pathname.replace(/\/+$/, "") !== "") return false;
  // Add ?intro to the address to force it (handy for testing).
  if (new URLSearchParams(window.location.search).has("intro")) return true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    if (sessionStorage.getItem(KEY)) return false;
  } catch {
    /* storage unavailable */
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

  // 3. Fade out, remember it was seen, then remove it.
  useEffect(() => {
    if (phase !== "leave") return;
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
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
