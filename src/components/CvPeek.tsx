import CvPreview from "./CvPreview";

type Props = { onOpen: () => void };

// The tilted resume page that peeks in from the left edge.
export default function CvPeek({ onOpen }: Props) {
  return (
    <button className="peek" onClick={onOpen} aria-label="Open résumé">
      <CvPreview />
      <span className="peek-badge">CV</span>
    </button>
  );
}
