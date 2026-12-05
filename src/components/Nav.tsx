import { motion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { wedding } from "../config";
import { LangToggle } from "./LangToggle";
import "./Nav.css";

type Props = {
  visible: boolean;
  scrolled: boolean;
};

export function Nav({ visible, scrolled }: Props) {
  const { t, initials } = useLang();

  const links = [
    { href: "#details", label: t.navDetails },
    { href: "#gallery", label: t.navGallery },
    ...(wedding.rsvpUrl ? [{ href: "#rsvp", label: t.navRsvp }] : []),
  ];

  return (
    <motion.header
      className={`site-nav ${visible ? "is-live" : ""} ${scrolled ? "is-scrolled" : ""}`}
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
        <LangToggle tone="dark" />
      </div>
    </motion.header>
  );
}
