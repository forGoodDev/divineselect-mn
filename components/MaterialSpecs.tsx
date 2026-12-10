"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { STORE } from "@/lib/store";

const FINISHES = [
  {
    id: "gold",
    label: "14K–18K Gold Plated",
    gradient:
      "radial-gradient(circle at 30% 28%, #fff0c2 0%, #e4b15d 45%, #8d5c16 88%)",
    title: "Толин 14K–18K Алтан Бүрээс",
    summary:
      "Вакуум PVD технологиор бүрсэн тул арьсны хөлс, үнэртэй ус болон усанд өнгөө удаан хугацаанд хадгалж, байгалийн 18K алт мэт дулаан туяа цацруулна.",
    specs: ["PVD вакуум бүрэлт", "Усанд тэсвэртэй", "Харшил өгөхгүй"],
  },
  {
    id: "platinum",
    label: "S925 Platinum Finish",
    gradient:
      "radial-gradient(circle at 30% 28%, #ffffff 0%, #d9d4e6 46%, #665d78 90%)",
    title: "S925 Цагаан Алт ба Мөнгөн Өнгөлгөө",
    summary:
      "Исэлдэж харлахгүй цагаан алтан өнгөлгөө нь орчин үеийн цэмцгэр, минимал хувцаслалттай төгс уусна.",
    specs: ["Харлахгүй бүрэлт", "Толин гялбаа", "Өдөр тутмын хэрэглээ"],
  },
  {
    id: "steel",
    label: "316L Surgical Steel",
    gradient:
      "radial-gradient(circle at 30% 28%, #e4e2eb 0%, #9993a8 50%, #3a3447 92%)",
    title: "316L Мэс Заслын Зэвэрдэггүй Ган",
    summary:
      "Бүх загварын суурь металл нь никельгүй 316L мэс заслын ган учраас мэдрэмтгий арьсанд ч бүрэн аюулгүй, бат бөх.",
    specs: ["Никельгүй суурь", "Зэврэхгүй", "Олон жилийн эдэлгээ"],
  },
];

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "316L Зэвэрдэггүй ган",
    text: "Арьсанд харшил өгөхгүй, ус болон хөлсөнд өнгөө алдахгүй мэс заслын зэрэглэлийн суурь металл.",
  },
  {
    icon: Sparkles,
    title: "Gold & Platinum бүрээс",
    text: "14K–18K алтан болон S925 цагаан алтан өнгөлгөө нь удаан эдэлгээ, гүн гялалзалтыг хадгална.",
  },
  {
    icon: Truck,
    title: "24–48 цагийн хүргэлт",
    text: STORE.deliveryRule + " 150,000₮-с дээш захиалгад хүргэлт үнэгүй.",
  },
  {
    icon: MapPin,
    title: STORE.address,
    text: `Биечлэн ирж сонгох болон солилт хийх (72 цагийн дотор) боломжтой. Утас: ${STORE.phone}.`,
  },
];

export function MaterialSpecs() {
  const [activeId, setActiveId] = useState(FINISHES[0].id);
  const current = FINISHES.find((f) => f.id === activeId) ?? FINISHES[0];

  return (
    <section
      id="atelier"
      className="section-block atelier-dark"
      aria-labelledby="atelier-heading"
    >
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow" style={{ color: "var(--accent-brass-bright)" }}>
              Craft &amp; Metallurgy
            </span>
            <h2 id="atelier-heading" className="section-title">
              Металл өнгөлгөө ба чанарын стандарт
            </h2>
          </div>
          <p
            style={{
              maxWidth: "46ch",
              margin: 0,
              color: "var(--ink-atelier-muted)",
              fontSize: "0.92rem",
            }}
          >
            {STORE.paymentRule} {STORE.exchangeRule}
          </p>
        </div>

        <div className="finish-explorer">
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", justifyContent: "center" }}>
            <span
              style={{
                fontSize: "0.7rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--accent-brass-bright)",
              }}
            >
              Өнгөлгөөг дарж харьцуулна уу
            </span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem" }}>
              {FINISHES.map((fin) => (
                <button
                  key={fin.id}
                  type="button"
                  onClick={() => setActiveId(fin.id)}
                  className={fin.id === current.id ? "btn btn-brass" : "btn btn-outline-light"}
                  style={{ minHeight: "40px", padding: "0.45rem 1.05rem", fontSize: "0.72rem" }}
                >
                  {fin.label}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.28 }}
              style={{ display: "flex", alignItems: "center", gap: "1.4rem", flexWrap: "wrap" }}
            >
              <motion.div
                className="metal-swatch-orb"
                style={{ background: current.gradient }}
                animate={{ rotate: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              />
              <div style={{ flex: "1 1 240px" }}>
                <h3 className="serif" style={{ fontSize: "1.65rem", margin: "0 0 0.45rem", fontWeight: 500 }}>
                  {current.title}
                </h3>
                <p style={{ margin: "0 0 0.85rem", fontSize: "0.9rem", color: "var(--ink-atelier-muted)" }}>
                  {current.summary}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                  {current.specs.map((spec) => (
                    <span key={spec} className="pill-tag stock-low">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="specs-grid">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="spec-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <Icon size={22} color="var(--accent-brass-bright)" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
