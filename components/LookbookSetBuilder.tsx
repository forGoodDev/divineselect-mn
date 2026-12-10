"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ShoppingBag, Sparkles } from "lucide-react";
import { getProductById, type Product } from "@/lib/catalog";
import { formatMnt, getEffectivePrice, STORE } from "@/lib/store";
import { useStore } from "@/context/StoreContext";

interface CuratedLook {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  editorialImage: string;
  editorialFit: "cover" | "contain";
  productIds: number[];
}

const LOOKS: CuratedLook[] = [
  {
    id: "sculptural-gold",
    tag: "Look 01 · Sculptural Gold",
    title: "Оройн болон оффисын алтан хослол",
    subtitle:
      "Толин алтан ээмэг, 316L хүзүүний зүүлт болон сувдтай бөгжний хослол. 2+ загвар сонгоход -10%, 3 иж бүрдэлд -15% шууд хөнгөлөлттэй.",
    editorialImage: STORE.campaignSecondary,
    editorialFit: "contain",
    productIds: [986566, 952226, 952209],
  },
  {
    id: "mens-obsidian",
    tag: "Look 02 · Men's 316L Archive",
    title: "Эрэгтэй 316L ган ба алтан гинжний хослол",
    subtitle:
      "Ус болон хөлсөнд өнгөө алдахгүй зузаан 316L гинж ба бугуйвчийн хослол — улирлын -20% дээр нэмэлт багцын хөнгөлөлттэй.",
    editorialImage:
      "https://cdn.zochil.shop/cbbe25e1-8b96-4599-82cc-8585a15c1519.jpg",
    editorialFit: "contain",
    productIds: [970542, 970504, 970540],
  },
];

export function LookbookSetBuilder() {
  const { addBundleToCart } = useStore();
  const [activeLookId, setActiveLookId] = useState<string>(LOOKS[0].id);
  const [deselected, setDeselected] = useState<Record<number, boolean>>({});

  const activeLook = LOOKS.find((l) => l.id === activeLookId) ?? LOOKS[0];

  const items = useMemo(
    () =>
      activeLook.productIds
        .map((id) => getProductById(id))
        .filter((p): p is Product => Boolean(p)),
    [activeLook],
  );

  const selectedItems = useMemo(
    () => items.filter((item) => !deselected[item.id]),
    [items, deselected],
  );

  const rawTotal = useMemo(
    () =>
      selectedItems.reduce(
        (sum, item) => sum + getEffectivePrice(item.price, item.salePrice),
        0,
      ),
    [selectedItems],
  );

  const setDiscountRate =
    selectedItems.length >= 3 ? 0.15 : selectedItems.length === 2 ? 0.1 : 0;
  const setSavings = Math.round(rawTotal * setDiscountRate);
  const finalPrice = rawTotal - setSavings;

  const toggleItem = (id: number) => {
    setDeselected((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="complete-look"
      className="section-block alt"
      aria-labelledby="lookbook-heading"
    >
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Complete The Look · -15% Set Privilege</span>
            <h2 id="lookbook-heading" className="section-title">
              Иж бүрдлээр нь хослуулах
            </h2>
          </div>

          <div className="chip-row" role="tablist" aria-label="Иж бүрдлийн сонголт">
            {LOOKS.map((look) => (
              <button
                key={look.id}
                type="button"
                role="tab"
                aria-selected={look.id === activeLook.id}
                className={`filter-chip${look.id === activeLook.id ? " active" : ""}`}
                onClick={() => setActiveLookId(look.id)}
              >
                {look.tag}
              </button>
            ))}
          </div>
        </div>

        <div className="look-builder-grid">
          <div className="look-editorial-card">
            <div className="look-editorial-media">
              <Image
                src={activeLook.editorialImage}
                alt={activeLook.title}
                fill
                sizes="(max-width: 960px) 100vw, 52vw"
                style={{ objectFit: activeLook.editorialFit }}
              />
            </div>
            <div className="look-editorial-body">
              <div>
                <small
                  style={{
                    fontSize: "0.68rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "var(--accent-brass-bright)",
                  }}
                >
                  {activeLook.tag}
                </small>
                <h3 className="serif" style={{ fontSize: "1.85rem", margin: "0.4rem 0 0.55rem", fontWeight: 500 }}>
                  {activeLook.title}
                </h3>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--ink-atelier-muted)" }}>
                  {activeLook.subtitle}
                </p>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  marginTop: "0.8rem",
                  fontSize: "0.78rem",
                  color: "var(--accent-brass-bright)",
                }}
              >
                <Sparkles size={15} />
                <span>
                  250,000₮+ захиалгад DIVINE хилэн бэлгийн хайрцаг үнэгүй дагалдана
                </span>
              </div>
            </div>
          </div>

          <div className="look-items-panel">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <strong style={{ fontSize: "0.82rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                Хослолд багтсан бүтээгдэхүүн ({selectedItems.length}/{items.length})
              </strong>
              {setDiscountRate > 0 && (
                <span className="pill-tag sale">-{Math.round(setDiscountRate * 100)}% Багц</span>
              )}
            </div>

            {items.map((item) => {
              const isSelected = !deselected[item.id];
              const price = getEffectivePrice(item.price, item.salePrice);
              return (
                <div
                  key={item.id}
                  className={`look-item-row${isSelected ? " selected" : ""}`}
                  onClick={() => toggleItem(item.id)}
                  role="checkbox"
                  aria-checked={isSelected}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleItem(item.id);
                    }
                  }}
                >
                  <span
                    style={{
                      width: "22px",
                      height: "22px",
                      borderRadius: "2px",
                      border: "1.5px solid var(--accent-brass)",
                      background: isSelected ? "var(--bg-atelier)" : "transparent",
                      color: "var(--accent-brass-bright)",
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    {isSelected && <Check size={14} />}
                  </span>

                  <div
                    style={{
                      position: "relative",
                      width: "68px",
                      height: "84px",
                      background: "var(--bg-pedestal)",
                      borderRadius: "2px",
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={item.images[0]}
                      alt={item.name}
                      fill
                      sizes="72px"
                      style={{ objectFit: "contain" }}
                    />
                  </div>

                  <div>
                    <span className="product-cat" style={{ display: "block" }}>
                      {item.categoryName}
                    </span>
                    <Link
                      href={`/products/${item.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="serif"
                      style={{ fontSize: "1.2rem", fontWeight: 600 }}
                    >
                      {item.name}
                    </Link>
                    <div style={{ fontSize: "0.74rem", color: "var(--ink-secondary)" }}>
                      Бэлэн үлдэгдэл: {item.stock} ш
                    </div>
                  </div>

                  <div style={{ textAlign: "right" }}>
                    <strong style={{ display: "block", fontSize: "0.95rem" }}>
                      {formatMnt(price)}
                    </strong>
                    {item.salePrice !== null && (
                      <span className="price-compare">{formatMnt(item.price)}</span>
                    )}
                  </div>
                </div>
              );
            })}

            <div
              style={{
                marginTop: "auto",
                paddingTop: "1rem",
                borderTop: "1px solid var(--border-subtle)",
                display: "grid",
                gap: "0.55rem",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.86rem" }}>
                <span>Сонгосон {selectedItems.length} загварын дүн</span>
                <span>{formatMnt(rawTotal)}</span>
              </div>
              {setSavings > 0 && (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.86rem",
                    color: "var(--status-ok)",
                    fontWeight: 600,
                  }}
                >
                  <span>Иж бүрдлийн хөнгөлөлт (-{Math.round(setDiscountRate * 100)}%)</span>
                  <span>-{formatMnt(setSavings)}</span>
                </div>
              )}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  fontSize: "1.18rem",
                  fontWeight: 700,
                  paddingTop: "0.35rem",
                }}
              >
                <span>Нийт төлөх</span>
                <span>{formatMnt(finalPrice)}</span>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                style={{ width: "100%", marginTop: "0.35rem" }}
                disabled={selectedItems.length === 0}
                onClick={() => addBundleToCart(selectedItems)}
              >
                <ShoppingBag size={16} /> Сонгосон {selectedItems.length} загварыг сагслах
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
