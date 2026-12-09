import { useCallback, useRef, useState } from "react";
import About from "./components/About";
import AboutPage from "./components/AboutPage";
import Contact from "./components/Contact";
import ContactPage from "./components/ContactPage";
import CvDrawer from "./components/CvDrawer";
import CvPeek from "./components/CvPeek";
import Dock from "./components/Dock";
import Experience from "./components/Experience";
import ExperiencePage from "./components/ExperiencePage";
import GitHub from "./components/GitHub";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Lamp from "./components/Lamp";
import ProjectsPage from "./components/ProjectsPage";
import SoundButton from "./components/SoundButton";
import Work from "./components/Work";
import { usePage } from "./hooks/usePage";
import { useSeo } from "./hooks/useSeo";
import { useSound } from "./hooks/useSound";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { theme, toggle } = useTheme();
  const sound = useSound();
  const page = usePage();
  useSeo(page);
  const [cvOpen, setCvOpen] = useState(false);

  // Keep the newest paper function in a ref, so openCv and closeCv stay stable
  // (the drawer re-runs its focus logic if these change identity).
  const paperRef = useRef(sound.paper);
  paperRef.current = sound.paper;

  const openCv = useCallback(() => {
    paperRef.current(true); // paper slides out
    setCvOpen(true);
  }, []);

  const closeCv = useCallback(() => {
    paperRef.current(false); // paper lands back
    setCvOpen(false);
  }, []);

  const onTheme = () => {
    sound.click(theme === "dark");
    toggle();
  };

  return (
    <>
      <Intro />
      <SoundButton enabled={sound.enabled} onToggle={sound.toggle} />
      <Lamp theme={theme} onToggle={onTheme} />
      <CvPeek onOpen={openCv} />

      {page === "about" ? (
        <AboutPage />
      ) : page === "experience" ? (
        <ExperiencePage onCv={openCv} />
      ) : page === "projects" ? (
        <ProjectsPage />
      ) : page === "contact" ? (
        <ContactPage />
      ) : (
        <main>
          <Hero onCv={openCv} />
          <About />
          <Experience />
          <Work />
          <GitHub />
          <Contact />
        </main>
      )}

      <Dock page={page} theme={theme} onTheme={onTheme} onCv={openCv} />
      <CvDrawer open={cvOpen} onClose={closeCv} />
    </>
  );
}
