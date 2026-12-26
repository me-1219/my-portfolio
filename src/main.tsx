import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import CvPreview from "./components/CvPreview";
// @ts-expect-error CSS is handled by the bundler as a side-effect import.
import "./index.css";

// Open http://localhost:5173/?print to see only the CV, ready for PDF export.
const printMode = new URLSearchParams(window.location.search).has("print");
if (printMode) document.documentElement.classList.add("print-mode");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {printMode ? (
      <div className="print-page">
        <CvPreview />
      </div>
    ) : (
      <App />
    )}
  </StrictMode>
);
