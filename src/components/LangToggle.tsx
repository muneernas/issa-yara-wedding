import { motion } from "framer-motion";
import { useLang } from "../context/LangContext";
import "./LangToggle.css";

type Props = {
  tone?: "light" | "dark";
};

export function LangToggle({ tone = "dark" }: Props) {
  const { lang, setLang } = useLang();

  return (
    <div className={`lang-toggle lang-toggle--${tone}`} role="group" aria-label="Language">
      <button
        type="button"
        className={lang === "ar" ? "is-active" : undefined}
        onClick={() => setLang("ar")}
      >
        عربي
      </button>
      <span className="lang-toggle__rule" aria-hidden="true" />
      <button
        type="button"
        className={lang === "en" ? "is-active" : undefined}
        onClick={() => setLang("en")}
      >
        EN
      </button>
      <motion.span
        className="lang-toggle__glow"
        layout
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
        style={{ left: lang === "ar" ? "4px" : "auto", right: lang === "en" ? "4px" : "auto" }}
        aria-hidden="true"
      />
    </div>
  );
}
