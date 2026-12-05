import { motion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { LangToggle } from "./LangToggle";
import "./Nav.css";

type Props = {
  visible: boolean;
  scrolled: boolean;
  tone?: "cream" | "photo";
};

export function Nav({ visible, scrolled, tone = "photo" }: Props) {
  const { t, initials } = useLang();
  const cream = tone === "cream";

  const links = [
    { href: "#story", label: t.navStory },
    { href: "#details", label: t.navDetails },
    { href: "#gallery", label: t.navGallery },
    { href: "#rsvp", label: t.navRsvp },
  ];

  return (
    <motion.header
      className={`site-nav ${visible ? "is-live" : ""} ${scrolled ? "is-scrolled" : ""} ${cream ? "is-cream" : ""}`}
      initial={{ opacity: 0, y: -16 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: visible ? 0.15 : 0 }}
    >
      <a className="site-nav__brand" href="#top" aria-label="Home">
        <span>{initials}</span>
      </a>

      <nav className="site-nav__links" aria-label="Primary">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <div className="site-nav__tools">
        <LangToggle tone={cream || scrolled ? "dark" : "light"} />
      </div>
    </motion.header>
  );
}
