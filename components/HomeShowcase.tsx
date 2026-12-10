"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  CATALOG_STATS,
  CATEGORIES,
  CATEGORY_LABELS_MN,
  getCuratedHomeSelection,
  PRODUCTS,
} from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

export function HomeShowcase() {
  const [activeTab, setActiveTab] = useState<string>("featured");

  const items = useMemo(() => {
    if (activeTab === "featured") return getCuratedHomeSelection();
    if (activeTab === "sale") {
      return PRODUCTS.filter((p) => p.salePrice !== null).slice(0, 8);
    }
    const cat = CATEGORIES.find((c) => c.slug === activeTab);
    if (!cat) return getCuratedHomeSelection();
    return PRODUCTS.filter((p) => p.categoryId === cat.id).slice(0, 8);
  }, [activeTab]);

  return (
    <section className="section-block" aria-labelledby="showcase-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Signature Archive</span>
            <h2 id="showcase-heading" className="section-title">
              Шилдэг ба шинэ загварууд
            </h2>
          </div>
          <Link href="/catalog" className="btn btn-primary">
            Бүх {CATALOG_STATS.totalProducts} загвар <ArrowRight size={15} />
          </Link>
        </div>

        <div className="chip-row" style={{ marginBottom: "1.6rem" }} role="tablist" aria-label="Ангилал сонгох">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "featured"}
            className={`filter-chip${activeTab === "featured" ? " active" : ""}`}
            onClick={() => setActiveTab("featured")}
          >
            Онцлох
          </button>
          {CATEGORIES.filter((c) => !c.slug.startsWith("men")).map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeTab === cat.slug}
              className={`filter-chip${activeTab === cat.slug ? " active" : ""}`}
              onClick={() => setActiveTab(cat.slug)}
            >
              {CATEGORY_LABELS_MN[cat.slug]?.mn ?? cat.name} ({cat.count})
            </button>
          ))}
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "sale"}
            className={`filter-chip${activeTab === "sale" ? " active" : ""}`}
            onClick={() => setActiveTab("sale")}
          >
            Эрэгтэй · -20% ({CATALOG_STATS.onSaleProducts})
          </button>
        </div>

        <div className="product-grid">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
