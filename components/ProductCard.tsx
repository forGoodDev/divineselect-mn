"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, Heart, Plus } from "lucide-react";
import type { Product } from "@/lib/catalog";
import {
  formatMnt,
  getDiscountPercent,
  getEffectivePrice,
  getStockBadge,
} from "@/lib/store";
import { useStore } from "@/context/StoreContext";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const saved = isWishlisted(product.id);
  const effectivePrice = getEffectivePrice(product.price, product.salePrice);
  const discount = getDiscountPercent(product.price, product.salePrice);
  const stockInfo = getStockBadge(product.stock, product.hasInventory);
  const primaryImg = product.images[0];
  const secondaryImg = product.images[1];

  return (
    <motion.article
      className="product-card"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="product-media">
        <div className="product-badges">
          <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
            {discount !== null && (
              <span className="pill-tag sale">-{discount}%</span>
            )}
            {stockInfo.tone === "low" && (
              <span className="pill-tag stock-low">Цөөн · {product.stock} ш</span>
            )}
          </div>
          <button
            type="button"
            className={`wishlist-btn${saved ? " saved" : ""}`}
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? "Хадгалснаас хасах" : "Хадгалах"}
          >
            <Heart size={15} fill={saved ? "currentColor" : "none"} />
          </button>
        </div>

        <Link
          href={`/products/${product.id}`}
          style={{ position: "relative", display: "block", width: "100%", height: "100%" }}
          aria-label={product.name}
        >
          <Image
            src={primaryImg}
            alt={product.name}
            fill
            sizes="(max-width: 720px) 50vw, (max-width: 1080px) 33vw, 24vw"
            style={{ objectFit: "contain" }}
          />
          {secondaryImg && (
            <Image
              src={secondaryImg}
              alt={`${product.name} — нэмэлт өнцөг`}
              fill
              className="img-alt"
              sizes="(max-width: 720px) 50vw, (max-width: 1080px) 33vw, 24vw"
              style={{
                objectFit: "contain",
                background: "var(--bg-pedestal)",
              }}
            />
          )}
        </Link>

        <div className="product-hover-bar">
          <button
            type="button"
            className="hover-action-btn"
            onClick={() => setQuickViewProduct(product)}
          >
            <Eye size={13} /> Хурдан үзэх
          </button>
          <button
            type="button"
            className="hover-action-btn"
            disabled={!product.inStock}
            onClick={() => addToCart(product, null, true)}
          >
            <Plus size={13} /> Сагслах
          </button>
        </div>
      </div>

      <div className="product-body">
        <span className="product-cat">{product.categoryName}</span>
        <h3 className="product-name">
          <Link href={`/products/${product.id}`}>{product.name}</Link>
        </h3>

        <div className="product-price-row">
          <span className="price-current">{formatMnt(effectivePrice)}</span>
          {product.salePrice !== null && (
            <span className="price-compare">{formatMnt(product.price)}</span>
          )}
        </div>

        <div className="product-footer-row">
          <span className={`stock-dot ${stockInfo.tone}`}>{stockInfo.label}</span>
          <button
            type="button"
            className="quick-add"
            disabled={!product.inStock}
            onClick={() => addToCart(product, null, true)}
          >
            <Plus size={12} style={{ display: "inline", verticalAlign: "-1px" }} /> Сагс
          </button>
        </div>
      </div>
    </motion.article>
  );
}
