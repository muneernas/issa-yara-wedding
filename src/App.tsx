import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { LangProvider, useLang } from "./context/LangContext";
import { EnvelopeOpeningSequence } from "./components/envelope";
import { Hero } from "./components/Hero";
import { Timeline } from "./components/Timeline";
import { Gallery } from "./components/Gallery";
import { Rsvp } from "./components/Rsvp";
import { Gifts } from "./components/Gifts";
import { Nav } from "./components/Nav";
import { MusicButton } from "./components/MusicButton";
import { Botanical } from "./components/Botanical";
import { Petals } from "./components/Petals";
import { Admin } from "./components/Admin";
import { isAdminPath } from "./lib/rsvp";
import { playMusic } from "./lib/music";
import "./App.css";

type Phase = "sealed" | "opening" | "ready";

function ScrollProgress({ visible }: { visible: boolean }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX, opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    />
  );
}

function Invitation() {
  const { t } = useLang();
  const [phase, setPhase] = useState<Phase>("sealed");
  const [scrolled, setScrolled] = useState(false);
  const [showEnvelope, setShowEnvelope] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = phase === "ready" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  const chromeVisible = phase === "ready";
  const heroPhase =
    phase === "ready" ? "ready" : phase === "opening" ? "reveal" : "hidden";

  return (
    <div className="app">
      {showEnvelope && (
        <EnvelopeOpeningSequence
          onOpenStart={() => void playMusic()}
          onRevealStart={() => setPhase("opening")}
          onComplete={() => {
            setPhase("ready");
            setShowEnvelope(false);
          }}
        />
      )}

      <ScrollProgress visible={chromeVisible} />
      <Nav visible={chromeVisible} scrolled={scrolled} />
      <MusicButton visible={chromeVisible} />

      <main>
        <Hero phase={heroPhase} />
        <Timeline />
        <Gallery />
        <Rsvp />
        <Gifts />

        <section className="closing" id="closing">
          <Botanical name="daisies" className="cl-flowers-l" origin="50% 100%" sway={1.6} delay={0.5} speed={0} />
          <Botanical name="daisies" className="cl-flowers-r" flip origin="50% 100%" sway={1.6} delay={2} speed={0} />
          <Petals count={6} />
          <motion.div
            className="closing__inner"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow">{t.date}</p>
            <h2 className="section-title closing__title">{t.closingTitle}</h2>
            <p className="closing__text">{t.closingText}</p>
            <p className="closing__names">
              {t.groomFirst} <span>{t.and}</span> {t.brideFirst}
            </p>
            <p className="closing__sweet">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="currentColor" /></svg>
              {t.sweetDreams}
            </p>
          </motion.div>
        </section>
      </main>
    </div>
  );
}

export default function App() {
  if (isAdminPath()) {
    return <Admin />;
  }

  return (
    <LangProvider>
      <Invitation />
    </LangProvider>
  );
}
