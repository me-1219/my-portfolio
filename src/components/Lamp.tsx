import { useState } from "react";
import type { Theme } from "../hooks/useTheme";

type Props = { theme: Theme; onToggle: () => void };

const BULB =
  "M40 62c-17 0-28 13-28 28 0 10 5 17 10 23 3 4 4 7 4 11h28c0-4 1-7 4-11 5-6 10-13 10-23 0-15-11-28-28-28z";

export default function Lamp({ theme, onToggle }: Props) {
  const [pulls, setPulls] = useState(0);
  const lit = theme === "light";

  const pull = () => {
    setPulls((n) => n + 1); // new key restarts the swing animation
    onToggle();
  };

  return (
    <button
      className={`lamp ${lit ? "lit" : ""} ${pulls === 0 ? "hint" : ""}`}
      onClick={pull}
      aria-label="Toggle light and dark theme"
      aria-pressed={lit}
      title={lit ? "Pull to turn off" : "Pull the light"}
    >
      <svg key={pulls} className={`lamp-svg ${pulls > 0 ? "run" : ""}`} viewBox="0 0 90 150" aria-hidden="true">
        <defs>
          <radialGradient id="lamp-halo">
            <stop offset="0" stopColor="#ffd36b" stopOpacity="0.75" />
            <stop offset="0.45" stopColor="#ffd36b" stopOpacity="0.25" />
            <stop offset="1" stopColor="#ffd36b" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lamp-lit" cx="0.5" cy="0.6" r="0.6">
            <stop offset="0" stopColor="#fffdf0" />
            <stop offset="1" stopColor="#ffe08a" />
          </radialGradient>
        </defs>

        <circle className="halo" cx="40" cy="92" r="75" fill="url(#lamp-halo)" />

        {/* cord and socket */}
        <rect className="metal" x="39" y="0" width="2" height="40" />
        <rect className="metal" x="29" y="40" width="22" height="11" rx="3" />
        <rect className="metal" x="30" y="53" width="20" height="4" rx="2" />
        <rect className="metal" x="31" y="59" width="18" height="4" rx="2" />

        {/* bulb: off glass, then lit glass fading in on top */}
        <path className="glass" d={BULB} />
        <path className="glass-lit" d={BULB} fill="url(#lamp-lit)" />
        <path className="fil" d="M35 116V100m10 16V100M35 100l2.5-6 2.5 6 2.5-6 2.5 6" />
        <path d="M21 86c1-8 6-14 12-17" stroke="#fff" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* pull string */}
        <path className="string" d="M51 46c12 0 25 4 25 14v66" fill="none" stroke="var(--mut)" strokeWidth="1.4" />
        <g className="bead">
          <circle className="ring" cx="76" cy="132" r="7" />
          <circle cx="76" cy="132" r="4.5" fill="var(--mut)" />
        </g>
      </svg>
    </button>
  );
}
