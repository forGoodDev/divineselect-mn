"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Gift, Sparkles } from "lucide-react";

export function PriveClubSection() {
  const [contact, setContact] = useState("");
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) return;
    setJoined(true);
  };

  return (
    <section className="section-block alt" aria-labelledby="prive-heading">
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2rem",
            alignItems: "center",
            padding: "clamp(1.8rem, 4vw, 3.2rem)",
            background: "var(--bg-atelier)",
            color: "var(--ink-atelier)",
            border: "1px solid var(--border-atelier)",
            borderRadius: "var(--radius-md)",
            boxShadow: "var(--shadow-frame)",
          }}
        >
          <div>
            <span className="eyebrow" style={{ color: "var(--accent-brass-bright)" }}>
              DIVINE Privé · Гишүүнчлэл
            </span>
            <h2 id="prive-heading" className="section-title" style={{ marginTop: "0.55rem" }}>
              Шинэ цуглуулгыг түрүүлж захиалаад, худалдан авалт бүрдээ 5% оноо цуглуул
            </h2>
            <p style={{ margin: "0.85rem 0 0", color: "var(--ink-atelier-muted)", fontSize: "0.94rem", maxWidth: "52ch" }}>
              Утас эсвэл имэйлээ бүртгүүлээд анхны захиалгын тусгай эрх, цөөн ширхгээр
              ирдэг загваруудын урьдчилсан мэдэгдэл болон төрсөн өдрийн бэлгийн урамшуулал аваарай.
            </p>
          </div>

          <div>
            {joined ? (
              <div
                style={{
                  padding: "1.4rem",
                  background: "var(--bg-atelier-soft)",
                  border: "1px solid var(--accent-brass-bright)",
                  borderRadius: "var(--radius-sm)",
                  display: "grid",
                  gap: "0.55rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", color: "var(--accent-brass-bright)" }}>
                  <CheckCircle2 size={20} />
                  <strong>DIVINE Privé бүртгэл амжилттай!</strong>
                </div>
                <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--ink-atelier-muted)" }}>
                  <strong style={{ color: "var(--ink-atelier)" }}>{contact}</strong> хаягт
                  урилга бүртгэгдлээ. Анхны захиалгын код:{" "}
                  <strong style={{ color: "var(--accent-brass-bright)", letterSpacing: "0.14em" }}>
                    DIVINE10
                  </strong>
                </p>
              </div>
            ) : (
              <form onSubmit={handleJoin} style={{ display: "grid", gap: "0.85rem" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
                  <input
                    required
                    type="text"
                    className="field-input"
                    style={{
                      flex: "1 1 220px",
                      background: "rgba(255, 255, 255, 0.06)",
                      borderColor: "var(--border-atelier)",
                      color: "var(--ink-atelier)",
                    }}
                    placeholder="Утасны дугаар эсвэл имэйл хаяг..."
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                  />
                  <button type="submit" className="btn btn-brass">
                    <Sparkles size={15} /> Нэгдэх
                  </button>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "1rem",
                    fontSize: "0.76rem",
                    color: "var(--ink-atelier-muted)",
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                    <Gift size={13} color="var(--accent-brass-bright)" /> Анхны захиалгад -10%
                  </span>
                  <span>· Худалдан авалт бүрд 5% буцаан оноо</span>
                  <span>· VIP нөөцийн мэдэгдэл</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
