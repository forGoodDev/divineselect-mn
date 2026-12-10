"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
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

  const tabs = useMemo(
    () => [
      { id: "featured", label: "Онцлох" },
      ...CATEGORIES.filter((c) => !c.slug.startsWith("men")).map((cat) => ({
        id: cat.slug,
        label: `${CATEGORY_LABELS_MN[cat.slug]?.mn ?? cat.name} (${cat.count})`,
      })),
      { id: "sale", label: `Эрэгтэй · -20% (${CATALOG_STATS.onSaleProducts})` },
    ],
    [],
  );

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

        <div className="morph-tab-row" role="tablist" aria-label="Ангилал сонгох">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`morph-tab-btn${isActive ? " active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="showcase-active-pill"
                    className="morph-tab-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="product-grid"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
