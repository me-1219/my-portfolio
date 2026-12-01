import { useState } from "react";
import { about } from "../data";

const KEY = "reactions";

function load(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

export default function Reactions() {
  const [mine, setMine] = useState<string[]>(load);

  const toggle = (emoji: string) => {
    const next = mine.includes(emoji) ? mine.filter((e) => e !== emoji) : [...mine, emoji];
    setMine(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="reactions" role="group" aria-label="Reactions">
      {about.reactions.map(({ emoji, label, count }) => {
        const on = mine.includes(emoji);
        const total = count + (on ? 1 : 0);
        return (
          <button
            key={emoji}
            className={`react ${on ? "on" : ""}`}
            aria-pressed={on}
            aria-label={`${label}, ${total}`}
            onClick={() => toggle(emoji)}
          >
            <span aria-hidden="true">{emoji}</span>
            <b>{total}</b>
          </button>
        );
      })}
    </div>
  );
}
