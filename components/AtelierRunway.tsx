"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Eye, ShoppingBag } from "lucide-react";
import { getProductById, type Product } from "@/lib/catalog";
import { formatMnt, getEffectivePrice } from "@/lib/store";
import { useStore } from "@/context/StoreContext";

const RUNWAY_IDS = [986566, 952226, 952209, 952161, 970542, 986564];

export function AtelierRunway() {
  const { addToCart, setQuickViewProduct } = useStore();
  const slides = RUNWAY_IDS.map((id) => getProductById(id)).filter(
    (p): p is Product => Boolean(p),
  );

  const [active, setActive] = useState(2);

  if (slides.length === 0) return null;

  const current = slides[active];
  const step = (dir: number) =>
    setActive((prev) => (prev + dir + slides.length) % slides.length);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45) step(1);
    else if (info.offset.x > 45) step(-1);
  };

  return (
    <section className="runway-section" aria-labelledby="runway-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow" style={{ color: "var(--accent-brass-bright)" }}>
              Interactive 3D Runway · Чирж эсвэл дарж эргүүлнэ үү
            </span>
            <h2 id="runway-heading" className="section-title">
              Шилдэг загваруудын 3D тайз
            </h2>
          </div>

          <div style={{ display: "flex", gap: "0.55rem" }}>
            <button
              type="button"
              className="icon-pill"
              onClick={() => step(-1)}
              aria-label="Өмнөх загвар"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="icon-pill"
              onClick={() => step(1)}
              aria-label="Дараагийн загвар"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <motion.div
          className="runway-stage"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          onDragEnd={handleDragEnd}
        >
          {slides.map((item, idx) => {
            let offset = idx - active;
            if (offset > slides.length / 2) offset -= slides.length;
            if (offset < -slides.length / 2) offset += slides.length;

            const abs = Math.abs(offset);
            const visible = abs <= 2;
            const isCenter = offset === 0;

            return (
              <motion.div
                key={item.id}
                className="runway-slide"
                onClick={() => (isCenter ? setQuickViewProduct(item) : setActive(idx))}
                animate={{
                  x: offset * 245,
                  scale: isCenter ? 1.04 : abs === 1 ? 0.84 : 0.68,
                  rotateY: offset * -24,
                  zIndex: 10 - abs,
                  opacity: visible ? (isCenter ? 1 : abs === 1 ? 0.72 : 0.32) : 0,
                  filter: isCenter ? "brightness(1.04)" : "brightness(0.68)",
                }}
                transition={{
                  type: "spring",
                  stiffness: 230,
                  damping: 26,
                }}
                style={{
                  borderColor: isCenter
                    ? "var(--accent-brass-bright)"
                    : "rgba(234, 185, 110, 0.22)",
                }}
              >
                <Image
                  src={item.images[0]}
                  alt={item.name}
                  fill
                  sizes="340px"
                  draggable={false}
                  style={{ objectFit: "contain" }}
                />
              </motion.div>
            );
          })}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="runway-info-bar"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
          >
            <div>
              <span
                style={{
                  fontSize: "0.68rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--accent-brass-bright)",
                  display: "block",
                }}
              >
                {current.categoryName} · Бэлэн {current.stock} ш
              </span>
              <Link
                href={`/products/${current.id}`}
                className="serif"
                style={{ fontSize: "1.75rem", fontWeight: 500 }}
              >
                {current.name}
              </Link>
            </div>

            <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "0.85rem" }}>
              <div style={{ textAlign: "right", marginRight: "0.4rem" }}>
                <strong style={{ fontSize: "1.32rem", display: "block" }}>
                  {formatMnt(getEffectivePrice(current.price, current.salePrice))}
                </strong>
                {current.salePrice !== null && (
                  <span style={{ fontSize: "0.8rem", opacity: 0.65, textDecoration: "line-through" }}>
                    {formatMnt(current.price)}
                  </span>
                )}
              </div>

              <button
                type="button"
                className="btn btn-outline-light"
                style={{ minHeight: "42px", padding: "0.5rem 1.15rem" }}
                onClick={() => setQuickViewProduct(current)}
              >
                <Eye size={15} /> Хурдан үзэх
              </button>
              <button
                type="button"
                className="btn btn-brass"
                style={{ minHeight: "42px", padding: "0.5rem 1.25rem" }}
                onClick={() => addToCart(current, null, true)}
              >
                <ShoppingBag size={15} /> Сагслах
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
