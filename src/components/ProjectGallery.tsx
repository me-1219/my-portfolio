import { useRef, useState } from "react";
import type { ProjectImage } from "../data";

type Props = { images: ProjectImage[]; host?: string; onOpen: (index: number) => void };

export default function ProjectGallery({ images, host, onOpen }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const many = images.length > 1;

  const goTo = (n: number) => {
    const el = track.current;
    if (!el) return;
    const next = (n + images.length) % images.length;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: next * el.clientWidth, behavior: smooth ? "smooth" : "auto" });
  };

  const onScroll = () => {
    const el = track.current;
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div className="gal">
      <div className="frame" aria-hidden="true">
        <i /><i /><i />
        {host && <span>{host}</span>}
      </div>

      <div className="viewport">
        <div className="track" ref={track} onScroll={onScroll}>
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              className="slide"
              onClick={() => onOpen(i)}
              aria-label={`Enlarge screenshot ${i + 1} of ${images.length}`}
            >
              <img src={img.src} alt={img.alt} width={1600} height={1000} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>

        {many && (
          <>
            <button type="button" className="arrow prev" onClick={() => goTo(index - 1)} aria-label="Previous screenshot">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
            </button>
            <button type="button" className="arrow next" onClick={() => goTo(index + 1)} aria-label="Next screenshot">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
            </button>
            <div className="dots">
              {images.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  aria-label={`Show screenshot ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
