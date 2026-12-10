"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Check, Heart, ShieldCheck, ShoppingBag, Sparkles, Truck } from "lucide-react";
import { parseSpecLines, type Product } from "@/lib/catalog";
import {
  formatMnt,
  getDiscountPercent,
  getEffectivePrice,
  getStockBadge,
  STORE,
} from "@/lib/store";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "./ProductCard";

export function ProductDetailView({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const { addToCart, setCheckoutOpen, toggleWishlist, isWishlisted, setConciergeOpen } = useStore();
  const [activeImage, setActiveImage] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const opt of product.options) {
      if (opt.values[0]) initial[opt.title] = opt.values[0];
    }
    return initial;
  });

  const saved = isWishlisted(product.id);
  const effectivePrice = getEffectivePrice(product.price, product.salePrice);
  const discount = getDiscountPercent(product.price, product.salePrice);
  const stockInfo = getStockBadge(product.stock, product.hasInventory);
  const specs = parseSpecLines(product.shortDescription);

  const formattedOption =
    product.options.length > 0
      ? product.options
          .map((opt) => `${opt.title}: ${selectedOptions[opt.title] ?? opt.values[0]}`)
          .join(" · ")
      : null;

  const handleInstantOrder = () => {
    addToCart(product, formattedOption, false);
    setCheckoutOpen(true);
  };

  return (
    <section className="section-block">
      <div className="container">
        <div style={{ marginBottom: "1.6rem" }}>
          <Link
            href="/catalog"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              fontSize: "0.84rem",
              color: "var(--ink-secondary)",
            }}
          >
            <ArrowLeft size={15} /> Каталог руу буцах
          </Link>
        </div>

        <div className="pdp-grid">
          <div>
            <div className="pdp-main-frame">
              <Image
                src={product.images[activeImage] ?? product.images[0]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 52vw"
                style={{ objectFit: "contain" }}
              />
            </div>

            {product.images.length > 1 && (
              <div className="pdp-thumbs" role="tablist" aria-label="Бүтээгдэхүүний зургууд">
                {product.images.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    role="tab"
                    aria-selected={activeImage === idx}
                    className={`pdp-thumb${activeImage === idx ? " active" : ""}`}
                    onClick={() => setActiveImage(idx)}
                  >
                    <Image
                      src={src}
                      alt={`${product.name} зураг ${idx + 1}`}
                      fill
                      sizes="140px"
                      style={{ objectFit: "contain" }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <span className="eyebrow">
              {product.categoryName} · {product.sku}
            </span>
            <h1 className="section-title" style={{ marginTop: "0.65rem" }}>
              {product.name}
            </h1>

            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "0.85rem",
                margin: "1.2rem 0 0.75rem",
              }}
            >
              <strong style={{ fontSize: "1.75rem" }}>{formatMnt(effectivePrice)}</strong>
              {product.salePrice !== null && (
                <>
                  <span className="price-compare" style={{ fontSize: "1.05rem" }}>
                    {formatMnt(product.price)}
                  </span>
                  {discount !== null && (
                    <span className="pill-tag sale">-{discount}%</span>
                  )}
                </>
              )}
            </div>

            <p className={`stock-dot ${stockInfo.tone}`} style={{ margin: "0 0 0.5rem", fontSize: "0.9rem" }}>
              <Check size={14} style={{ display: "inline", verticalAlign: "-2px" }} />{" "}
              {stockInfo.label} (Нийт бүртгэлтэй үлдэгдэл: {product.stock} ш)
            </p>
            <p style={{ margin: "0 0 1.35rem", fontSize: "0.82rem", color: "var(--accent-brass)", fontWeight: 600 }}>
              <Sparkles size={13} style={{ display: "inline", verticalAlign: "-2px" }} /> Энэ загвараас{" "}
              +{formatMnt(Math.round(effectivePrice * 0.05))} DIVINE Privé оноо · 2+ загвар авбал -10%
            </p>

            {product.options.map((opt) => (
              <div key={opt.title} style={{ marginBottom: "1.2rem" }}>
                <div
                  style={{
                    fontSize: "0.78rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    fontWeight: 600,
                    marginBottom: "0.55rem",
                    color: "var(--ink-secondary)",
                  }}
                >
                  {opt.title}:{" "}
                  <strong style={{ color: "var(--ink-primary)" }}>
                    {selectedOptions[opt.title]}
                  </strong>
                </div>
                <div className="chip-row">
                  {opt.values.map((val) => (
                    <button
                      key={val}
                      type="button"
                      className={`filter-chip${selectedOptions[opt.title] === val ? " active" : ""}`}
                      onClick={() =>
                        setSelectedOptions((prev) => ({ ...prev, [opt.title]: val }))
                      }
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1.4rem" }}>
              <button
                type="button"
                className="btn btn-primary"
                style={{ flex: "1 1 200px" }}
                disabled={!product.inStock}
                onClick={() => addToCart(product, formattedOption, true)}
              >
                <ShoppingBag size={16} /> Сагсанд нэмэх
              </button>
              <button
                type="button"
                className="btn btn-brass"
                style={{ flex: "1 1 180px" }}
                disabled={!product.inStock}
                onClick={handleInstantOrder}
              >
                Шууд захиалах (Демо)
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Хадгалах"
              >
                <Heart size={16} fill={saved ? "currentColor" : "none"} />
              </button>
            </div>

            {specs.length > 0 && (
              <div className="pdp-spec-list">
                {specs.map((spec) => (
                  <div key={`${spec.label}-${spec.value}`} className="pdp-spec-item">
                    <span style={{ color: "var(--ink-secondary)" }}>{spec.label}</span>
                    <strong style={{ textAlign: "right" }}>{spec.value}</strong>
                  </div>
                ))}
              </div>
            )}

            <div
              style={{
                display: "grid",
                gap: "0.75rem",
                padding: "1.1rem",
                background: "var(--bg-elevated)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-sm)",
                fontSize: "0.84rem",
                color: "var(--ink-secondary)",
              }}
            >
              <div style={{ display: "flex", gap: "0.65rem", alignItems: "flex-start" }}>
                <Truck size={17} style={{ flexShrink: 0, marginTop: "2px", color: "var(--accent-brass)" }} />
                <span>{STORE.deliveryRule}</span>
              </div>
              <div style={{ display: "flex", gap: "0.65rem", alignItems: "flex-start" }}>
                <ShieldCheck size={17} style={{ flexShrink: 0, marginTop: "2px", color: "var(--accent-brass)" }} />
                <span>{STORE.exchangeRule}</span>
              </div>
              <button
                type="button"
                className="btn btn-outline"
                style={{ width: "100%", minHeight: "40px", marginTop: "0.2rem" }}
                onClick={() => setConciergeOpen(true)}
              >
                <Calendar size={14} /> TARA Center 1-р давхарт зүүж үзэх цаг авах / Зөвлөх
              </button>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div style={{ marginTop: "4rem" }}>
            <div className="section-head">
              <div>
                <span className="eyebrow">Төстэй загварууд</span>
                <h2 className="section-title">Хослуулан сонгох</h2>
              </div>
            </div>
            <div className="product-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
