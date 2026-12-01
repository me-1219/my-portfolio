type Props = { enabled: boolean; onToggle: () => void };

export default function SoundButton({ enabled, onToggle }: Props) {
  return (
    <button
      className={`snd ${enabled ? "on" : "off"}`}
      onClick={onToggle}
      aria-label="Sound"
      aria-pressed={enabled}
      data-tip={enabled ? "Sound on" : "Sound off"}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path className="body" d="M11 5 6 9H3v6h3l5 4z" />
        <path className="w w1" d="M15.5 9.2a4 4 0 0 1 0 5.6" />
        <path className="w w2" d="M18.5 6.2a8 8 0 0 1 0 11.6" />
        <path className="x" pathLength={1} d="M16.5 9.5l5 5" />
        <path className="x" pathLength={1} d="M21.5 9.5l-5 5" />
      </svg>
    </button>
  );
}
