"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, CheckCircle2, MessageCircle, Ruler, Send, X } from "lucide-react";
import { STORE } from "@/lib/store";
import { useStore } from "@/context/StoreContext";

type TabId = "chat" | "visit" | "size";

interface ChatMessage {
  sender: "stylist" | "guest";
  text: string;
}

const FAQ_REPLIES: Array<{ label: string; answer: string }> = [
  {
    label: "Усанд харлах уу?",
    answer:
      "Үгүй ээ. DIVINE Select-ийн бүх гоёл 316L зэвэрдэггүй ган суурьтай, 14K–18K алт болон S925 цагаан алтан бүрээстэй тул ус, хөлсөнд өнгөө алдахгүй бөгөөд арьсанд харшил өгөхгүй.",
  },
  {
    label: "Хүргэлт хэдэн цагт?",
    answer:
      "Улаанбаатар хотод захиалга баталгаажсанаас хойш 24–48 цагийн дотор хүргэнэ. 150,000₮-с дээш захиалгад хүргэлт үнэгүй.",
  },
  {
    label: "Солилт хийж болох уу?",
    answer:
      "Тийм, энгийн үнэтэй бүтээгдэхүүнийг 72 цагийн дотор TARA Center 1-р давхарт эсвэл 7200-7117 утсаар холбогдон солиулах боломжтой (хямдралтай бараанд солилт хийгдэхгүй).",
  },
];

export function AtelierConcierge() {
  const { conciergeOpen, setConciergeOpen } = useStore();
  const [tab, setTab] = useState<TabId>("chat");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "stylist",
      text: "Сайн байна уу? DIVINE Select зөвлөх байна. Загвар сонголт, хэмжээ эсвэл бэлгийн багцын талаар асуугаарай.",
    },
  ]);
  const [draft, setDraft] = useState("");
  const [visitDate, setVisitDate] = useState("Маргааш");
  const [visitTime, setVisitTime] = useState("14:00 – 16:00");
  const [visitPhone, setVisitPhone] = useState("");
  const [visitBooked, setVisitBooked] = useState(false);

  const askQuick = (q: string, a: string) => {
    setMessages((prev) => [
      ...prev,
      { sender: "guest", text: q },
      { sender: "stylist", text: a },
    ]);
  };

  const sendDraft = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    setMessages((prev) => [
      ...prev,
      { sender: "guest", text: cleaned },
      {
        sender: "stylist",
        text: `Таны хүсэлтийг хүлээн авлаа. Манай стилист удахгүй хариу өгөх эсвэл ${STORE.phone} дугаараар шууд холбогдоорой.`,
      },
    ]);
    setDraft("");
  };

  const bookVisit = (e: FormEvent) => {
    e.preventDefault();
    if (!visitPhone.trim()) return;
    setVisitBooked(true);
  };

  return (
    <>
      <AnimatePresence>
        {conciergeOpen && (
          <motion.div
            className="concierge-panel"
            role="dialog"
            aria-label="DIVINE Select зөвлөх"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
          >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0.95rem 1.1rem",
              background: "var(--bg-atelier)",
              color: "var(--ink-atelier)",
              borderBottom: "1px solid var(--border-atelier)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
              <span className="brand-emblem" style={{ width: "34px", height: "34px" }}>
                <Image
                  src={STORE.logo}
                  alt="DIVINE"
                  width={24}
                  height={24}
                  style={{ objectFit: "contain" }}
                />
              </span>
              <div>
                <strong style={{ display: "block", fontSize: "0.86rem", letterSpacing: "0.08em" }}>
                  DIVINE CONCIERGE
                </strong>
                <span style={{ fontSize: "0.68rem", color: "var(--accent-brass-bright)" }}>
                  Онлайн зөвлөх · TARA Center 1F
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setConciergeOpen(false)}
              aria-label="Хаах"
              style={{
                background: "transparent",
                border: "none",
                color: "var(--ink-atelier)",
                cursor: "pointer",
              }}
            >
              <X size={18} />
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              borderBottom: "1px solid var(--border-subtle)",
              background: "var(--bg-elevated)",
            }}
          >
            {[
              { id: "chat" as const, icon: MessageCircle, label: "Зөвлөх" },
              { id: "visit" as const, icon: Calendar, label: "Цаг авах" },
              { id: "size" as const, icon: Ruler, label: "Хэмжээ" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.35rem",
                    padding: "0.65rem 0.4rem",
                    border: "none",
                    borderBottom:
                      tab === item.id
                        ? "2px solid var(--accent-brass)"
                        : "2px solid transparent",
                    background: "transparent",
                    fontSize: "0.74rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  <Icon size={14} /> {item.label}
                </button>
              );
            })}
          </div>

          {tab === "chat" && (
            <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: "340px" }}>
              <div
                style={{
                  flex: 1,
                  overflowY: "auto",
                  padding: "0.95rem",
                  display: "grid",
                  gap: "0.65rem",
                  alignContent: "start",
                }}
              >
                {messages.map((m, i) => (
                  <div
                    key={`${m.sender}-${i}`}
                    style={{
                      justifySelf: m.sender === "guest" ? "end" : "start",
                      maxWidth: "86%",
                      padding: "0.65rem 0.85rem",
                      borderRadius: "6px",
                      fontSize: "0.82rem",
                      background:
                        m.sender === "guest"
                          ? "var(--bg-atelier)"
                          : "var(--bg-canvas)",
                      color:
                        m.sender === "guest"
                          ? "var(--ink-atelier)"
                          : "var(--ink-primary)",
                      border: "1px solid var(--border-subtle)",
                    }}
                  >
                    {m.text}
                  </div>
                ))}

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "0.35rem" }}>
                  {FAQ_REPLIES.map((faq) => (
                    <button
                      key={faq.label}
                      type="button"
                      className="filter-chip"
                      style={{ fontSize: "0.68rem", padding: "0.32rem 0.6rem" }}
                      onClick={() => askQuick(faq.label, faq.answer)}
                    >
                      {faq.label}
                    </button>
                  ))}
                </div>
              </div>

              <form
                onSubmit={sendDraft}
                style={{
                  display: "flex",
                  gap: "0.45rem",
                  padding: "0.75rem",
                  borderTop: "1px solid var(--border-subtle)",
                }}
              >
                <input
                  className="field-input"
                  style={{ minHeight: "38px", fontSize: "0.82rem" }}
                  placeholder="Асуултаа бичнэ үү..."
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                />
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ minHeight: "38px", padding: "0 0.85rem" }}
                  aria-label="Илгээх"
                >
                  <Send size={14} />
                </button>
              </form>
            </div>
          )}

          {tab === "visit" && (
            <div style={{ padding: "1.1rem", display: "grid", gap: "0.85rem" }}>
              <div>
                <strong style={{ display: "block", fontSize: "0.94rem" }}>
                  {STORE.address} — Хувийн үзлэг, зүүж үзэх цаг
                </strong>
                <span style={{ fontSize: "0.8rem", color: "var(--ink-secondary)" }}>
                  Хүссэн загвараа урьдчилан бэлдүүлж, дараалалгүй сонгоорой.
                </span>
              </div>

              {visitBooked ? (
                <div
                  style={{
                    padding: "1rem",
                    background: "var(--bg-canvas)",
                    border: "1px solid var(--accent-brass)",
                    borderRadius: "4px",
                    fontSize: "0.84rem",
                    display: "grid",
                    gap: "0.35rem",
                  }}
                >
                  <strong style={{ display: "flex", alignItems: "center", gap: "0.45rem", color: "var(--status-ok)" }}>
                    <CheckCircle2 size={16} /> Цаг амжилттай бүртгэгдлээ
                  </strong>
                  <span>
                    {visitDate} · {visitTime} · {STORE.address}
                  </span>
                  <span style={{ color: "var(--ink-secondary)" }}>
                    Утас: {visitPhone} (баталгаажуулах SMS илгээгдэнэ)
                  </span>
                </div>
              ) : (
                <form onSubmit={bookVisit} style={{ display: "grid", gap: "0.75rem" }}>
                  <select
                    className="field-select"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                  >
                    <option value="Өнөөдөр">Өнөөдөр</option>
                    <option value="Маргааш">Маргааш</option>
                    <option value="Амралтын өдөр">Амралтын өдөр</option>
                  </select>
                  <select
                    className="field-select"
                    value={visitTime}
                    onChange={(e) => setVisitTime(e.target.value)}
                  >
                    <option value="11:00 – 13:00">11:00 – 13:00</option>
                    <option value="14:00 – 16:00">14:00 – 16:00</option>
                    <option value="17:00 – 19:30">17:00 – 19:30</option>
                  </select>
                  <input
                    required
                    className="field-input"
                    placeholder="Таны утасны дугаар *"
                    value={visitPhone}
                    onChange={(e) => setVisitPhone(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
                    Цаг баталгаажуулах
                  </button>
                </form>
              )}
            </div>
          )}

          {tab === "size" && (
            <div style={{ padding: "1.1rem", display: "grid", gap: "0.9rem", fontSize: "0.84rem" }}>
              <div>
                <strong style={{ display: "block", marginBottom: "0.4rem" }}>
                  Цагираг ээмэгний диаметрийн харьцуулалт
                </strong>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "0.6rem",
                    textAlign: "center",
                    padding: "0.9rem 0.5rem",
                    background: "var(--bg-canvas)",
                    borderRadius: "4px",
                  }}
                >
                  {[
                    { label: "1.0 cm", px: 24, note: "Чихэнд нягт" },
                    { label: "1.4 cm", px: 34, note: "Өдөр тутам" },
                    { label: "1.8 cm", px: 44, note: "Тод харагдац" },
                  ].map((s) => (
                    <div key={s.label} style={{ display: "grid", justifyItems: "center", gap: "0.35rem" }}>
                      <div style={{ height: "48px", display: "grid", placeItems: "center" }}>
                        <span
                          style={{
                            width: `${s.px}px`,
                            height: `${s.px}px`,
                            borderRadius: "50%",
                            border: "3px solid var(--accent-brass)",
                          }}
                        />
                      </div>
                      <strong>{s.label}</strong>
                      <span style={{ fontSize: "0.7rem", color: "var(--ink-secondary)" }}>{s.note}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pdp-spec-list" style={{ margin: 0 }}>
                <div className="pdp-spec-item">
                  <span>Эмэгтэй зүүлт</span>
                  <strong>40cm – 45cm (+5cm сунгагч)</strong>
                </div>
                <div className="pdp-spec-item">
                  <span>Эрэгтэй гинж</span>
                  <strong>50cm – 55cm</strong>
                </div>
                <div className="pdp-spec-item">
                  <span>Бөгжний хэмжээ</span>
                  <strong>US 6 / 7 / 8 (тохируулагчтай загварууд бий)</strong>
                </div>
              </div>
            </div>
          )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="concierge-fab"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setConciergeOpen(!conciergeOpen)}
        aria-label="DIVINE Select зөвлөх нээх"
      >
        <span className="brand-emblem" style={{ width: "30px", height: "30px" }}>
          <Image
            src={STORE.logo}
            alt="DIVINE"
            width={20}
            height={20}
            style={{ objectFit: "contain" }}
          />
        </span>
        <span>{conciergeOpen ? "Хаах" : "Зөвлөх"}</span>
      </motion.button>
    </>
  );
}
