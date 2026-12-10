"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ShoppingBag, Sparkles, X } from "lucide-react";
import { parseSpecLines, type Product } from "@/lib/catalog";
import { formatMnt, getEffectivePrice, getStockBadge } from "@/lib/store";
import { useStore } from "@/context/StoreContext";

function QuickViewContent({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { addToCart } = useStore();
  const [imgIndex, setImgIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const opt of product.options) {
      if (opt.values[0]) init[opt.title] = opt.values[0];
    }
    return init;
  });

  const effective = getEffectivePrice(product.price, product.salePrice);
  const stockInfo = getStockBadge(product.stock, product.hasInventory);
  const specs = parseSpecLines(product.shortDescription).slice(0, 3);
  const points = Math.round(effective * 0.05);

  const formattedOption =
    product.options.length > 0
      ? product.options
          .map((opt) => `${opt.title}: ${selectedOptions[opt.title] ?? opt.values[0]}`)
          .join(" · ")
      : null;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "1.4rem",
        padding: "1.35rem",
      }}
    >
      <div>
        <div
          style={{
            position: "relative",
            aspectRatio: "4 / 5",
            background: "var(--bg-pedestal)",
            borderRadius: "2px",
            overflow: "hidden",
          }}
        >
          <Image
            src={product.images[imgIndex] ?? product.images[0]}
            alt={product.name}
            fill
            sizes="340px"
            style={{ objectFit: "contain" }}
          />
        </div>
        {product.images.length > 1 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.45rem", marginTop: "0.6rem" }}>
            {product.images.slice(0, 4).map((src, idx) => (
              <button
                key={src}
                type="button"
                className={`pdp-thumb${imgIndex === idx ? " active" : ""}`}
                onClick={() => setImgIndex(idx)}
              >
                <Image src={src} alt={`${product.name} ${idx + 1}`} fill sizes="80px" style={{ objectFit: "contain" }} />
              </button>
            ))}
          </div>
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <span className="product-cat">{product.categoryName} · {product.sku}</span>
            <h2 className="serif" style={{ fontSize: "1.85rem", margin: "0.2rem 0 0", fontWeight: 500 }}>
              {product.name}
            </h2>
          </div>
          <button
            type="button"
            className="icon-pill"
            onClick={onClose}
            aria-label="Хаах"
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ display: "flex", alignItems: "baseline", gap: "0.65rem" }}>
          <strong style={{ fontSize: "1.35rem" }}>{formatMnt(effective)}</strong>
          {product.salePrice !== null && (
            <span className="price-compare">{formatMnt(product.price)}</span>
          )}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", fontSize: "0.78rem" }}>
          <span className={`stock-dot ${stockInfo.tone}`}>{stockInfo.label}</span>
          <span style={{ color: "var(--accent-brass)", fontWeight: 600 }}>
            <Sparkles size={12} style={{ display: "inline", verticalAlign: "-1px" }} /> +{formatMnt(points)} оноо
          </span>
        </div>

        {product.options.map((opt) => (
          <div key={opt.title}>
            <div style={{ fontSize: "0.74rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.4rem", color: "var(--ink-secondary)" }}>
              {opt.title}: <strong style={{ color: "var(--ink-primary)" }}>{selectedOptions[opt.title]}</strong>
            </div>
            <div className="chip-row">
              {opt.values.map((val) => (
                <button
                  key={val}
                  type="button"
                  className={`filter-chip${selectedOptions[opt.title] === val ? " active" : ""}`}
                  onClick={() => setSelectedOptions((p) => ({ ...p, [opt.title]: val }))}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>
        ))}

        {specs.length > 0 && (
          <div className="pdp-spec-list" style={{ margin: "0.2rem 0", padding: "0.85rem" }}>
            {specs.map((s) => (
              <div key={`${s.label}-${s.value}`} className="pdp-spec-item" style={{ fontSize: "0.8rem" }}>
                <span style={{ color: "var(--ink-secondary)" }}>{s.label}</span>
                <strong style={{ textAlign: "right" }}>{s.value}</strong>
              </div>
            ))}
          </div>
        )}

        <div style={{ marginTop: "auto", display: "grid", gap: "0.55rem", paddingTop: "0.6rem" }}>
          <button
            type="button"
            className="btn btn-primary"
            style={{ width: "100%" }}
            disabled={!product.inStock}
            onClick={() => {
              addToCart(product, formattedOption, true);
              onClose();
            }}
          >
            <ShoppingBag size={16} /> Сагсанд нэмэх
          </button>
          <Link
            href={`/products/${product.id}`}
            onClick={onClose}
            className="btn btn-outline"
            style={{ width: "100%" }}
          >
            Бүрэн дэлгэрэнгүй үзэх <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct } = useStore();

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <motion.div
          className="overlay-backdrop centered"
          role="dialog"
          aria-modal="true"
          aria-label={quickViewProduct.name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setQuickViewProduct(null);
          }}
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
          >
            <QuickViewContent
              key={quickViewProduct.id}
              product={quickViewProduct}
              onClose={() => setQuickViewProduct(null)}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
