const SEGMENTS = [
  { text: "Founding-client prices", accent: true },
  { text: "Starter GHS 800 · Business GHS 1,500 · Premium GHS 2,000" },
  { text: "Free homepage preview — pay nothing to see it" },
  { text: "40% to book · 60% at go-live" },
  { text: "Live in 3–5 working days" },
  { text: "Free domain + hosting for year 1" },
];

function TickerRun({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {SEGMENTS.map((segment) => (
        <span key={segment.text} className="flex shrink-0 items-center">
          <span aria-hidden="true" className="mx-4 text-action/70 sm:mx-6">
            •
          </span>
          <span
            className={
              segment.accent
                ? "text-[11px] font-black uppercase tracking-[0.2em] text-action sm:text-xs"
                : "text-[11px] font-semibold uppercase tracking-[0.14em] text-paper sm:text-xs"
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
      className="promo-ticker border-b border-paper/10 bg-ink py-2"
    >
      <div className="promo-ticker__track">
        <TickerRun />
        <TickerRun hidden />
      </div>
    </div>
  );
}
