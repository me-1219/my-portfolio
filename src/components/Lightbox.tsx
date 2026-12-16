import { useEffect, useRef, useState } from "react";
import type { ProjectImage } from "../data";

type Props = { images: ProjectImage[]; start: number; title: string; onClose: () => void };

export default function Lightbox({ images, start, title, onClose }: Props) {
  const [i, setI] = useState(start);
  const closeRef = useRef<HTMLButtonElement>(null);
  const n = images.length;

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setI((x) => (x + 1) % n);
      if (e.key === "ArrowLeft") setI((x) => (x - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [n, onClose]);

  const img = images[i];
  if (!img) return null;

  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={`${title} screenshots`} onClick={onClose}>
      <button ref={closeRef} type="button" className="lb-btn lb-close" onClick={onClose} aria-label="Close">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
      </button>

      <figure onClick={(e) => e.stopPropagation()}>
        <img src={img.src} alt={img.alt} />
        <figcaption>{title} · {i + 1} / {n}</figcaption>
      </figure>

      {n > 1 && (
        <>
          <button type="button" className="lb-btn lb-prev" aria-label="Previous screenshot" onClick={(e) => { e.stopPropagation(); setI((x) => (x - 1 + n) % n); }}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
          </button>
          <button type="button" className="lb-btn lb-next" aria-label="Next screenshot" onClick={(e) => { e.stopPropagation(); setI((x) => (x + 1) % n); }}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
          </button>
        </>
      )}
    </div>
  );
}
