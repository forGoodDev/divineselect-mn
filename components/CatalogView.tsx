"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { RotateCcw, Search } from "lucide-react";
import { CATEGORIES, CATEGORY_LABELS_MN, PRODUCTS } from "@/lib/catalog";
import { getEffectivePrice } from "@/lib/store";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "./ProductCard";

type SortMode = "newest" | "price-asc" | "price-desc" | "stock-desc";

export function CatalogView() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "all";
  const initialSale = searchParams.get("sale") === "1";
  const initialWish = searchParams.get("wishlist") === "1";

  const { wishlistIds } = useStore();

  const [categorySlug, setCategorySlug] = useState<string>(initialCategory);
  const [query, setQuery] = useState("");
  const [onlySale, setOnlySale] = useState<boolean>(initialSale);
  const [onlyLowStock, setOnlyLowStock] = useState<boolean>(false);
  const [onlyWishlist, setOnlyWishlist] = useState<boolean>(initialWish);
  const [sortBy, setSortBy] = useState<SortMode>("newest");
  const [visibleCount, setVisibleCount] = useState<number>(24);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const activeCat =
      categorySlug === "all"
        ? null
        : CATEGORIES.find((c) => c.slug === categorySlug) ?? null;

    const list = PRODUCTS.filter((p) => {
      if (activeCat && p.categoryId !== activeCat.id) return false;
      if (onlySale && p.salePrice === null) return false;
      if (onlyLowStock && p.stock > 3) return false;
      if (onlyWishlist && !wishlistIds.includes(p.id)) return false;
      if (q) {
        const hay = `${p.name} ${p.sku} ${p.categoryName} ${p.shortDescription}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort(
        (a, b) =>
          getEffectivePrice(a.price, a.salePrice) -
          getEffectivePrice(b.price, b.salePrice),
      );
    } else if (sortBy === "price-desc") {
      sorted.sort(
        (a, b) =>
          getEffectivePrice(b.price, b.salePrice) -
          getEffectivePrice(a.price, a.salePrice),
      );
    } else if (sortBy === "stock-desc") {
      sorted.sort((a, b) => b.stock - a.stock);
    } else {
      sorted.sort((a, b) => b.id - a.id);
    }

    return sorted;
  }, [categorySlug, query, onlySale, onlyLowStock, onlyWishlist, wishlistIds, sortBy]);

  const shown = filtered.slice(0, visibleCount);

  const resetFilters = () => {
    setCategorySlug("all");
    setQuery("");
    setOnlySale(false);
    setOnlyLowStock(false);
    setOnlyWishlist(false);
    setSortBy("newest");
    setVisibleCount(24);
  };

  return (
    <section className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">DIVINE Select · Full Archive</span>
            <h1 className="section-title">Бүх загвар ба бэлэн үлдэгдэл</h1>
          </div>
          <p style={{ margin: 0, color: "var(--ink-secondary)", fontSize: "0.92rem" }}>
            Нийт <strong>{filtered.length}</strong> бүтээгдэхүүн илэрлээ
          </p>
        </div>

        <div className="catalog-controls">
          <div className="controls-top">
            <label style={{ position: "relative", display: "block" }}>
              <Search
                size={16}
                style={{
                  position: "absolute",
                  left: "0.85rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--ink-secondary)",
                }}
              />
              <input
                type="search"
                className="field-input"
                style={{ paddingLeft: "2.45rem" }}
                placeholder="Загварын нэр, код (DV-...), материал (316L, S925) хайх..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(24);
                }}
              />
            </label>

            <select
              className="field-select"
              aria-label="Эрэмбэлэх"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
            >
              <option value="newest">Шинэ загвар эхэндээ</option>
              <option value="price-asc">Үнэ: Багаас их рүү</option>
              <option value="price-desc">Үнэ: Ихээс бага руу</option>
              <option value="stock-desc">Үлдэгдэл ихтэй нь</option>
            </select>

            <button type="button" className="btn btn-outline" onClick={resetFilters}>
              <RotateCcw size={15} /> Шүүлт цэвэрлэх
            </button>
          </div>

          <div className="chip-row" role="group" aria-label="Ангилал шүүх">
            <button
              type="button"
              className={`filter-chip${categorySlug === "all" ? " active" : ""}`}
              onClick={() => {
                setCategorySlug("all");
                setVisibleCount(24);
              }}
            >
              Бүгд ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => {
              const label = CATEGORY_LABELS_MN[cat.slug]?.mn ?? cat.name;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`filter-chip${categorySlug === cat.slug ? " active" : ""}`}
                  onClick={() => {
                    setCategorySlug(cat.slug);
                    setVisibleCount(24);
                  }}
                >
                  {label} ({cat.count})
                </button>
              );
            })}
          </div>

          <div className="chip-row" role="group" aria-label="Нэмэлт шүүлтүүр">
            <button
              type="button"
              className={`filter-chip${onlySale ? " active" : ""}`}
              onClick={() => {
                setOnlySale((v) => !v);
                setVisibleCount(24);
              }}
            >
              Хямдралтай (-20%)
            </button>
            <button
              type="button"
              className={`filter-chip${onlyLowStock ? " active" : ""}`}
              onClick={() => {
                setOnlyLowStock((v) => !v);
                setVisibleCount(24);
              }}
            >
              Цөөн үлдсэн (≤ 3 ш)
            </button>
            <button
              type="button"
              className={`filter-chip${onlyWishlist ? " active" : ""}`}
              onClick={() => {
                setOnlyWishlist((v) => !v);
                setVisibleCount(24);
              }}
            >
              Хадгалсан ({wishlistIds.length})
            </button>
          </div>
        </div>

        {shown.length === 0 ? (
          <div
            style={{
              padding: "3rem 1.5rem",
              textAlign: "center",
              background: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            <p style={{ margin: "0 0 1rem", fontSize: "1.05rem" }}>
              Сонгосон шүүлтүүрт тохирох бүтээгдэхүүн олдсонгүй.
            </p>
            <button type="button" className="btn btn-primary" onClick={resetFilters}>
              Бүх загварыг харах
            </button>
          </div>
        ) : (
          <>
            <div className="product-grid">
              {shown.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {filtered.length > shown.length && (
              <div style={{ textAlign: "center", marginTop: "2.4rem" }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setVisibleCount((c) => c + 24)}
                >
                  Цааш үзэх ({shown.length} / {filtered.length})
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
