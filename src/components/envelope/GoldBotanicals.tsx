/** Delicate gold line-art sprigs on envelope corners */
export function GoldBotanicals({ variant = "body" }: { variant?: "body" | "flap" }) {
  if (variant === "flap") {
    return (
      <div className="gold-botanicals gold-botanicals--flap" aria-hidden="true">
        <img className="gold-botanicals__sprig gold-botanicals__sprig--flap-l" src="/decor/gold-sprig.svg" alt="" />
        <img className="gold-botanicals__sprig gold-botanicals__sprig--flap-r" src="/decor/gold-sprig.svg" alt="" />
      </div>
    );
  }

  return (
    <div className="gold-botanicals" aria-hidden="true">
      <img className="gold-botanicals__sprig gold-botanicals__sprig--tl" src="/decor/gold-sprig.svg" alt="" />
      <img className="gold-botanicals__sprig gold-botanicals__sprig--tr" src="/decor/gold-sprig.svg" alt="" />
      <img className="gold-botanicals__sprig gold-botanicals__sprig--bl" src="/decor/gold-sprig.svg" alt="" />
      <img className="gold-botanicals__sprig gold-botanicals__sprig--br" src="/decor/gold-sprig.svg" alt="" />
    </div>
  );
}
