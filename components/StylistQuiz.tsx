"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, Sparkles } from "lucide-react";
import { PRODUCTS, type Product } from "@/lib/catalog";
import { getEffectivePrice } from "@/lib/store";
import { ProductCard } from "./ProductCard";

type RecipientChoice = "self" | "gift" | "men";
type StyleChoice = "gold" | "silver" | "statement";
type BudgetChoice = "under70" | "mid" | "premium";

export function StylistQuiz() {
  const [recipient, setRecipient] = useState<RecipientChoice | null>(null);
  const [style, setStyle] = useState<StyleChoice | null>(null);
  const [budget, setBudget] = useState<BudgetChoice | null>(null);

  const recommendations = useMemo<Product[]>(() => {
    if (!recipient || !style || !budget) return [];

    const scored = PRODUCTS.map((p) => {
      let score = 0;
      const effective = getEffectivePrice(p.price, p.salePrice);
      const hay = `${p.name} ${p.categoryName} ${p.shortDescription} ${p.options
        .map((o) => o.values.join(" "))
        .join(" ")}`.toLowerCase();

      if (recipient === "men") {
        score += p.categoryName.startsWith("MEN'S") ? 6 : -4;
      } else if (recipient === "gift") {
        score +=
          p.categoryName === "NECKLACE" ||
          p.categoryName === "BRACELET" ||
          p.categoryName === "EARRINGS"
            ? 3
            : 1;
        if (p.categoryName.startsWith("MEN'S")) score -= 2;
      } else {
        if (!p.categoryName.startsWith("MEN'S")) score += 2;
      }

      if (style === "gold" && (hay.includes("gold") || hay.includes("алт"))) score += 3;
      if (style === "silver" && (hay.includes("silver") || hay.includes("s925") || hay.includes("мөнгө")))
        score += 3;
      if (
        style === "statement" &&
        (hay.includes("pearl") || hay.includes("zircon") || hay.includes("ring") || effective >= 95000)
      ) {
        score += 3;
      }

      if (budget === "under70" && effective <= 75000) score += 4;
      if (budget === "mid" && effective > 70000 && effective <= 140000) score += 4;
      if (budget === "premium" && effective >= 120000) score += 4;

      if (p.images.length >= 3) score += 1;
      if (p.stock > 0) score += 1;

      return { product: p, score };
    });

    scored.sort((a, b) => b.score - a.score || b.product.id - a.product.id);
    return scored.slice(0, 4).map((entry) => entry.product);
  }, [recipient, style, budget]);

  const step = !recipient ? 1 : !style ? 2 : !budget ? 3 : 4;

  const reset = () => {
    setRecipient(null);
    setStyle(null);
    setBudget(null);
  };

  return (
    <section
      id="stylist"
      className="section-block atelier-dark"
      aria-labelledby="stylist-heading"
    >
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow" style={{ color: "var(--accent-brass-bright)" }}>
              Personal Atelier Stylist · 30 секундын зөвлөгөө
            </span>
            <h2 id="stylist-heading" className="section-title">
              Танд яг тохирох гоёлоо олох
            </h2>
          </div>
          {step > 1 && (
            <button type="button" className="btn btn-outline-light" onClick={reset}>
              <RotateCcw size={14} /> Дахин сонгох
            </button>
          )}
        </div>

        <div className="stylist-box">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {step === 1 && (
            <div>
              <small style={{ letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--accent-brass-bright)" }}>
                Алхам 1 / 3
              </small>
              <h3 className="serif" style={{ fontSize: "1.8rem", margin: "0.35rem 0 0", fontWeight: 500 }}>
                Та хэнд зориулан гоёл хайж байна вэ?
              </h3>
              <div className="stylist-option-grid">
                <button
                  type="button"
                  className="stylist-choice"
                  onClick={() => setRecipient("self")}
                >
                  <strong className="serif" style={{ fontSize: "1.35rem", display: "block" }}>
                    Өөрийн өдөр тутмын хэв маягт
                  </strong>
                  <span style={{ fontSize: "0.84rem", color: "var(--ink-atelier-muted)" }}>
                    Ээмэг, минимал бөгж, давхарлан зүүх нарийн зүүлтүүд
                  </span>
                </button>
                <button
                  type="button"
                  className="stylist-choice"
                  onClick={() => setRecipient("gift")}
                >
                  <strong className="serif" style={{ fontSize: "1.35rem", display: "block" }}>
                    Хайртай хүндээ бэлэг болгох
                  </strong>
                  <span style={{ fontSize: "0.84rem", color: "var(--ink-atelier-muted)" }}>
                    Хэмжээний эрсдэлгүй ээмэг, зүүлт, сувдан чимэглэлүүд
                  </span>
                </button>
                <button
                  type="button"
                  className="stylist-choice"
                  onClick={() => setRecipient("men")}
                >
                  <strong className="serif" style={{ fontSize: "1.35rem", display: "block" }}>
                    Эрэгтэй 316L цуглуулга (-20%)
                  </strong>
                  <span style={{ fontSize: "0.84rem", color: "var(--ink-atelier-muted)" }}>
                    Усанд өнгөө алдахгүй хүчирхэг ган гинж болон бугуйвч
                  </span>
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <small style={{ letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--accent-brass-bright)" }}>
                Алхам 2 / 3
              </small>
              <h3 className="serif" style={{ fontSize: "1.8rem", margin: "0.35rem 0 0", fontWeight: 500 }}>
                Ямар металлын өнгө, мэдрэмж таалагддаг вэ?
              </h3>
              <div className="stylist-option-grid">
                <button
                  type="button"
                  className="stylist-choice"
                  onClick={() => setStyle("gold")}
                >
                  <strong className="serif" style={{ fontSize: "1.35rem", display: "block" }}>
                    14K–18K Дулаан алтан
                  </strong>
                  <span style={{ fontSize: "0.84rem", color: "var(--ink-atelier-muted)" }}>
                    Зөөлөн гялалзсан, арьсны дулаан өнгөтэй төгс зохицох
                  </span>
                </button>
                <button
                  type="button"
                  className="stylist-choice"
                  onClick={() => setStyle("silver")}
                >
                  <strong className="serif" style={{ fontSize: "1.35rem", display: "block" }}>
                    S925 Цагаан алт / Мөнгөлөг
                  </strong>
                  <span style={{ fontSize: "0.84rem", color: "var(--ink-atelier-muted)" }}>
                    Цэвэрхэн, сэрүүн орчин үеийн минимал өнгө аяс
                  </span>
                </button>
                <button
                  type="button"
                  className="stylist-choice"
                  onClick={() => setStyle("statement")}
                >
                  <strong className="serif" style={{ fontSize: "1.35rem", display: "block" }}>
                    Сувд ба онцгой оройн хэв маяг
                  </strong>
                  <span style={{ fontSize: "0.84rem", color: "var(--ink-atelier-muted)" }}>
                    Анхаарал татах баримал хэлбэрийн бөгж, циркон бугуйвч
                  </span>
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <small style={{ letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--accent-brass-bright)" }}>
                Алхам 3 / 3
              </small>
              <h3 className="serif" style={{ fontSize: "1.8rem", margin: "0.35rem 0 0", fontWeight: 500 }}>
                Төлөвлөж буй үнийн хүрээ?
              </h3>
              <div className="stylist-option-grid">
                <button
                  type="button"
                  className="stylist-choice"
                  onClick={() => setBudget("under70")}
                >
                  <strong className="serif" style={{ fontSize: "1.35rem", display: "block" }}>
                    70,000₮ хүртэл
                  </strong>
                  <span style={{ fontSize: "0.84rem", color: "var(--ink-atelier-muted)" }}>
                    Өдөр тутмын минимал ээмэг, нарийн гоёл
                  </span>
                </button>
                <button
                  type="button"
                  className="stylist-choice"
                  onClick={() => setBudget("mid")}
                >
                  <strong className="serif" style={{ fontSize: "1.35rem", display: "block" }}>
                    70,000₮ – 140,000₮
                  </strong>
                  <span style={{ fontSize: "0.84rem", color: "var(--ink-atelier-muted)" }}>
                    Зүүлт, сувдтай бөгж, циркон бугуйвч
                  </span>
                </button>
                <button
                  type="button"
                  className="stylist-choice"
                  onClick={() => setBudget("premium")}
                >
                  <strong className="serif" style={{ fontSize: "1.35rem", display: "block" }}>
                    140,000₮-с дээш
                  </strong>
                  <span style={{ fontSize: "0.84rem", color: "var(--ink-atelier-muted)" }}>
                    Онцгой бэлгийн багц, хүнд ган цуглуулга
                  </span>
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "1rem",
                  marginBottom: "1.5rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                  <Sparkles size={18} color="var(--accent-brass-bright)" />
                  <strong style={{ fontSize: "1.02rem" }}>
                    Таны сонголтод нийцүүлэн шилж сонгосон 4 загвар:
                  </strong>
                </div>
                <span style={{ fontSize: "0.8rem", color: "var(--accent-brass-bright)" }}>
                  2+ загвар сагслаад -10% · 3+ загвар -15% автоматаар хасагдана
                </span>
              </div>

              <div className="product-grid" style={{ color: "var(--ink-primary)" }}>
                {recommendations.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
