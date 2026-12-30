const SEGMENTS = [
  { text: "Pay on delivery — pay after you approve", accent: true },
  { text: "Founding-client prices · first 5 schools" },
  { text: "Starter GHS 800 · Business GHS 1,500 · Premium GHS 2,000" },
  { text: "Free domain + hosting for year 1" },
  { text: "Live in 3–5 working days" },
  { text: "Domain renewal GHS 500/year from year 2" },
];

function TickerRun({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {SEGMENTS.map((segment) => (
        <span key={segment.text} className="flex shrink-0 items-center">
          <span aria-hidden="true" className="mx-4 text-accent sm:mx-6">
            •
          </span>
          <span
            className={
              segment.accent
                ? "text-[11px] font-black uppercase tracking-[0.2em] text-accent sm:text-xs"
                : "text-[11px] font-semibold uppercase tracking-[0.14em] text-primary-foreground sm:text-xs"
            }
          >
            {segment.text}
          </span>
        </span>
      ))}
    </div>
  );
}

export function PromoTicker() {
  return (
    <div
      role="region"
      aria-label="Current offer"
      className="promo-ticker border-b border-primary-foreground/10 bg-primary py-2 text-primary-foreground"
    >
      <div className="promo-ticker__track">
        <TickerRun />
        <TickerRun hidden />
      </div>
    </div>
  );
}
