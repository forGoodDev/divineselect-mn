const MARQUEE_ITEMS = [
  "316L Surgical Stainless Steel",
  "14K–18K Gold & S925 Platinum",
  "Water & Tarnish Resistant",
  "TARA Center · 1st Floor",
  "2+ Загвар -10% · 3+ Багц -15%",
  "5% DIVINE Privé Оноо",
];

export function KineticMarquee() {
  return (
    <div className="marquee-band" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="marquee-item">
            {MARQUEE_ITEMS.map((text) => (
              <span
                key={`${dup}-${text}`}
                style={{ display: "inline-flex", alignItems: "center", gap: "2.2rem" }}
              >
                <span>{text}</span>
                <span style={{ opacity: 0.55 }}>✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
