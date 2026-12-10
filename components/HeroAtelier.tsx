"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus, Sparkles, X } from "lucide-react";
import { formatMnt, getEffectivePrice, STORE } from "@/lib/store";
import { CATALOG_STATS, getProductById } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

const HERO_SPOTLIGHT_ID = 986564;

export function HeroAtelier() {
  const { addToCart } = useStore();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 68, gy: 42 });
  const [hotspotOpen, setHotspotOpen] = useState(false);

  const heroPiece = getProductById(HERO_SPOTLIGHT_ID);

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 3.5,
      ry: (px - 0.5) * 4.5,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 68, gy: 42 });
  };

  return (
    <>
      <section className="hero-couture">
        <div
          className="hero-stage-shell"
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
        >
          <div
            className="hero-visual-canvas"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <Image
              src={STORE.campaignPrimary}
              alt="DIVINE Select — Sculptural Gold Teardrop Earrings кампанит зураг"
              fill
              priority
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: "center center" }}
            />

            <div
              className="hero-gold-sheen"
              style={{
                background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(212, 166, 98, 0.28), transparent 52%)`,
              }}
            />

            {heroPiece && (
              <>
                <button
                  type="button"
                  className="hotspot-pin"
                  style={{ left: "86.5%", top: "54%" }}
                  onClick={() => setHotspotOpen((v) => !v)}
                  aria-label={`${heroPiece.name} шууд харах`}
                  title="Загвар харах"
                >
                  {hotspotOpen ? <X size={15} /> : <Plus size={15} />}
                </button>

                {hotspotOpen && (
                  <div
                    className="hotspot-card"
                    style={{ right: "3.5%", bottom: "8%" }}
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
                          background: "#181512",
                          borderRadius: "2px",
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
                          Зураг дээрх хэв маяг
                        </small>
                        <strong className="serif" style={{ fontSize: "1.12rem", display: "block" }}>
                          {heroPiece.name}
                        </strong>
                        <span style={{ fontSize: "0.86rem", fontWeight: 700 }}>
                          {formatMnt(getEffectivePrice(heroPiece.price, heroPiece.salePrice))}
                        </span>
                      </div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.45rem", marginTop: "0.7rem" }}>
                      <button
                        type="button"
                        className="btn btn-brass"
                        style={{ minHeight: "34px", padding: "0.3rem 0.6rem", fontSize: "0.68rem" }}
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
                        style={{ minHeight: "34px", padding: "0.3rem 0.6rem", fontSize: "0.68rem" }}
                      >
                        Дэлгэрэнгүй
                      </Link>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        <div className="hero-command-dock">
          <div className="container">
            <div className="hero-dock-grid">
              <div>
                <span className="eyebrow" style={{ color: "var(--accent-brass-bright)" }}>
                  Fine Minimalist Accessories · Ulaanbaatar
                </span>
                <h1 className="hero-headline">
                  Timeless 316L Gold &amp; Platinum.
                </h1>
                <p className="hero-subline">
                  {STORE.taglineMn}. Ус болон харшилд тэсвэртэй өдөр тутмын гоёлоос
                  бэлгийн иж бүрдэл хүртэл — нэг товшилтоор захиалах тансаг туршлага.
                </p>
              </div>

              <div className="hero-dock-right">
                <div className="hero-cta-row">
                  <Link href="/catalog" className="btn btn-brass">
                    Цуглуулга үзэх <ArrowRight size={15} />
                  </Link>
                  <a href="#stylist" className="btn btn-outline-light">
                    <Sparkles size={15} /> Хувийн стилист
                  </a>
                </div>

                <div className="hero-stat-strip" aria-label="Дэлгүүрийн үзүүлэлт">
                  <span>
                    <strong>{CATALOG_STATS.totalProducts}</strong> загвар
                  </span>
                  <span>
                    <strong>{CATALOG_STATS.totalStockUnits.toLocaleString("en-US")}</strong> бэлэн нөөц
                  </span>
                  <span>
                    <strong>24–48ц</strong> хүргэлт
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="craft-ribbon">
        <div className="container craft-ribbon-list">
          <span>316L Surgical Stainless Steel</span>
          <span>14K–18K Gold &amp; S925 Platinum Plated</span>
          <span>Water &amp; Tarnish Resistant</span>
          <span>TARA Center · 1st Floor</span>
          <span>72h Exchange Guarantee</span>
        </div>
      </div>
    </>
  );
}
