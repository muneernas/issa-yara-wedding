import { useEffect, useState } from "react";
import { LangProvider, useLang } from "./context/LangContext";
import { EnvelopeOpeningSequence } from "./components/envelope";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { MusicButton } from "./components/MusicButton";
import "./App.css";

type Phase = "sealed" | "opening" | "ready";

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
          onRevealStart={() => setPhase("opening")}
          onComplete={() => {
            setPhase("ready");
            setShowEnvelope(false);
          }}
        />
      )}

      <Nav visible={chromeVisible} scrolled={scrolled} tone="photo" />
      <MusicButton visible={chromeVisible} tone="photo" />

      <main>
        <Hero phase={heroPhase} />

        <section className="panel" id="story">
          <div className="panel__inner">
            <p className="panel__eyebrow">{t.navStory}</p>
            <h2 className="panel__title">
              {t.groomFirst} <span>{t.and}</span> {t.brideFirst}
            </h2>
            <p className="panel__text">{t.storyBlurb}</p>
          </div>
        </section>

        <section className="panel panel--gallery" id="gallery">
          <div className="panel__inner">
            <p className="panel__eyebrow">{t.navGallery}</p>
            <div className="gallery-hint" aria-hidden="true">
              <div className="gallery-hint__frame" />
              <div className="gallery-hint__frame gallery-hint__frame--offset" />
            </div>
          </div>
        </section>

        <section className="panel panel--rsvp" id="rsvp">
          <div className="panel__inner">
            <p className="panel__eyebrow">{t.navRsvp}</p>
            <h2 className="panel__title panel__title--serif">{t.rsvp}</h2>
            <a className="panel__rsvp-link" href="#rsvp">
              <span>{t.rsvp}</span>
              <i />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Invitation />
    </LangProvider>
  );
}
