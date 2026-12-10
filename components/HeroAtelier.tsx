"use client";

import { useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Plus, Sparkles, X } from "lucide-react";
import { formatMnt, getEffectivePrice, STORE } from "@/lib/store";
import { CATALOG_STATS, getProductById, type Product } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";
import { GoldCausticsCanvas } from "./GoldCausticsCanvas";

const HERO_SPOTLIGHT_ID = 986564;
const ORBITAL_IDS = [952226, 952209, 970542];

export function HeroAtelier() {
  const { addToCart, setQuickViewProduct } = useStore();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hotspotOpen, setHotspotOpen] = useState(false);

  const heroPiece = getProductById(HERO_SPOTLIGHT_ID);
  const orbitals = ORBITAL_IDS.map((id) => getProductById(id)).filter(
    (p): p is Product => Boolean(p),
  );

  // Scroll-linked subtle parallax lift on the 3D stage
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, -42]);

  // Spring physics 3D tilt driven by pointer
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rx = useSpring(rawRx, { stiffness: 140, damping: 20 });
  const ry = useSpring(rawRy, { stiffness: 140, damping: 20 });

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRx.set((0.5 - py) * 5.5);
    rawRy.set((px - 0.5) * 7.5);
  };

  const handlePointerLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
  };

  return (
    <section ref={sectionRef} className="hero-vault">
      <GoldCausticsCanvas />

      <div className="container hero-vault-inner">
        <div className="hero-editorial-top">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow" style={{ color: "var(--accent-brass-bright)" }}>
              DIVINE Select · 2026 Couture Vault
            </span>
            <h1 className="hero-monument">
              Liquid <em className="text-gold-shimmer">Gold</em>,
              <br />
              Sculpted in 316L.
            </h1>
          </motion.div>

          <motion.div
            className="hero-lead-col"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="hero-subline">
              {STORE.taglineMn}. 14K–18K алтан болон S925 цагаан алтан бүрээстэй, ус ба
              харшилд тэсвэртэй {CATALOG_STATS.totalProducts} сонгомол гоёл — хоромхон
              зуур захиалах тансаг дижитал салон.
            </p>
            <div className="hero-cta-row">
              <Link href="/catalog" className="btn btn-brass">
                Цуглуулга үзэх <ArrowRight size={15} />
              </Link>
              <a href="#stylist" className="btn btn-outline-light">
                <Sparkles size={15} /> Хувийн стилист
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-3d-wrap"
          style={{ y: stageY }}
          initial={{ opacity: 0, y: 36, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
        >
          <motion.div
            className="hero-3d-stage"
            style={{ rotateX: rx, rotateY: ry }}
          >
            <div className="hero-cinema-frame">
              <Image
                src={STORE.campaignPrimary}
                alt="DIVINE Select Sculptural Gold Teardrop Earrings кампанит зураг"
                fill
                priority
                sizes="(max-width: 1380px) 100vw, 1340px"
                style={{ objectFit: "cover", objectPosition: "center center" }}
              />

              {heroPiece && (
                <>
                  <button
                    type="button"
                    className="hotspot-pin"
                    style={{ left: "86.5%", top: "54%" }}
                    onClick={() => setHotspotOpen((v) => !v)}
                    aria-label={`${heroPiece.name} шууд харах`}
                  >
                    {hotspotOpen ? <X size={16} /> : <Plus size={16} />}
                  </button>

                  <AnimatePresence>
                    {hotspotOpen && (
                      <motion.div
                        className="hotspot-card"
                        style={{ right: "3.5%", bottom: "8%" }}
                        initial={{ opacity: 0, scale: 0.9, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92, y: 8 }}
                        transition={{ duration: 0.22 }}
                      >
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "62px 1fr",
                            gap: "0.75rem",
                            alignItems: "center",
                          }}
                        >
                          <div
                            style={{
                              position: "relative",
                              width: "62px",
                              height: "76px",
                              background: "#18101f",
                              borderRadius: "6px",
                              overflow: "hidden",
                            }}
                          >
                            <Image
                              src={heroPiece.images[0]}
                              alt={heroPiece.name}
                              fill
                              sizes="70px"
                              style={{ objectFit: "contain" }}
                            />
                          </div>
                          <div>
                            <small
                              style={{
                                display: "block",
                                fontSize: "0.62rem",
                                letterSpacing: "0.16em",
                                textTransform: "uppercase",
                                color: "var(--accent-brass-bright)",
                              }}
                            >
                              Зураг дээрх загвар
                            </small>
                            <strong className="serif" style={{ fontSize: "1.14rem", display: "block" }}>
                              {heroPiece.name}
                            </strong>
                            <span style={{ fontSize: "0.86rem", fontWeight: 700 }}>
                              {formatMnt(getEffectivePrice(heroPiece.price, heroPiece.salePrice))}
                            </span>
                          </div>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.45rem", marginTop: "0.75rem" }}>
                          <button
                            type="button"
                            className="btn btn-brass"
                            style={{ minHeight: "34px", padding: "0.3rem 0.6rem", fontSize: "0.66rem" }}
                            onClick={() => {
                              addToCart(heroPiece, null, true);
                              setHotspotOpen(false);
                            }}
                          >
                            + Сагс
                          </button>
                          <Link
                            href={`/products/${heroPiece.id}`}
                            className="btn btn-outline-light"
                            style={{ minHeight: "34px", padding: "0.3rem 0.6rem", fontSize: "0.66rem" }}
                          >
                            Дэлгэрэнгүй
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}
            </div>

            <div className="hero-orbital-strip">
              {orbitals.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  className="orbital-jewel-pill"
                  onClick={() => setQuickViewProduct(item)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.36 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: "58px",
                      height: "70px",
                      borderRadius: "6px",
                      overflow: "hidden",
                      background: "#18101f",
                    }}
                  >
                    <Image
                      src={item.images[0]}
                      alt={item.name}
                      fill
                      sizes="64px"
                      style={{ objectFit: "contain" }}
                    />
                  </div>
                  <div>
                    <small
                      style={{
                        display: "block",
                        fontSize: "0.62rem",
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: "var(--accent-brass-bright)",
                      }}
                    >
                      {item.categoryName}
                    </small>
                    <strong className="serif" style={{ fontSize: "1.14rem", display: "block", lineHeight: 1.15 }}>
                      {item.name}
                    </strong>
                    <span style={{ fontSize: "0.82rem", fontWeight: 700 }}>
                      {formatMnt(getEffectivePrice(item.price, item.salePrice))}
                    </span>
                  </div>
                  <ArrowUpRight size={16} color="var(--accent-brass-bright)" />
                </motion.button>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-metrics-bar"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          aria-label="Дэлгүүрийн үзүүлэлт"
        >
          <div className="hero-metric">
            <strong className="text-gold-shimmer">{CATALOG_STATS.totalProducts}</strong>
            <span>Идэвхтэй загвар</span>
          </div>
          <div className="hero-metric">
            <strong className="text-gold-shimmer">
              {CATALOG_STATS.totalStockUnits.toLocaleString("en-US")}
            </strong>
            <span>Бэлэн үлдэгдэл (ш)</span>
          </div>
          <div className="hero-metric">
            <strong className="text-gold-shimmer">24–48ц</strong>
            <span>Улаанбаатар хүргэлт</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
