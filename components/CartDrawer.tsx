"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatMnt, STORE } from "@/lib/store";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartOpen,
    setCartOpen,
    setCheckoutOpen,
    updateQuantity,
    removeFromCart,
  } = useStore();

  if (!cartOpen) return null;

  const remainingForFree = Math.max(0, STORE.freeDeliveryThreshold - cartSubtotal);
  const shippingFee =
    cartSubtotal === 0 || cartSubtotal >= STORE.freeDeliveryThreshold
      ? 0
      : STORE.deliveryFee;

  return (
    <div
      className="overlay-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Худалдан авалтын сагс"
      onClick={(e) => {
        if (e.target === e.currentTarget) setCartOpen(false);
      }}
    >
      <div className="drawer-panel">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "1.25rem 1.4rem",
            borderBottom: "1px solid var(--border-subtle)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <ShoppingBag size={18} />
            <strong style={{ letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Сагс ({cartCount})
            </strong>
          </div>
          <button
            type="button"
            className="icon-pill"
            onClick={() => setCartOpen(false)}
            aria-label="Сагс хаах"
          >
            <X size={16} />
          </button>
        </div>

        <div
          style={{
            padding: "0.75rem 1.4rem",
            background: "var(--bg-elevated)",
            borderBottom: "1px solid var(--border-subtle)",
            fontSize: "0.8rem",
            color: "var(--ink-secondary)",
          }}
        >
          {cartSubtotal === 0 ? (
            <span>150,000₮-с дээш захиалгад Улаанбаатар хотод хүргэлт үнэгүй.</span>
          ) : remainingForFree > 0 ? (
            <span>
              Үнэгүй хүргэлт авахад <strong>{formatMnt(remainingForFree)}</strong> дутуу байна.
            </span>
          ) : (
            <strong style={{ color: "var(--status-ok)" }}>
              Үнэгүй хүргэлтийн болзол хангагдлаа!
            </strong>
          )}
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "1.2rem 1.4rem", display: "grid", gap: "1rem", alignContent: "start" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "3rem 1rem", color: "var(--ink-secondary)" }}>
              <p style={{ margin: "0 0 1.2rem" }}>Таны сагс одоогоор хоосон байна.</p>
              <Link
                href="/catalog"
                className="btn btn-primary"
                onClick={() => setCartOpen(false)}
              >
                Каталог үзэх
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.key}
                style={{
                  display: "grid",
                  gridTemplateColumns: "78px 1fr",
                  gap: "0.9rem",
                  paddingBottom: "1rem",
                  borderBottom: "1px solid var(--border-subtle)",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "78px",
                    height: "92px",
                    background: "var(--bg-pedestal)",
                    borderRadius: "var(--radius-sm)",
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="80px"
                    style={{ objectFit: "contain", padding: "0.3rem" }}
                  />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem" }}>
                    <Link
                      href={`/products/${item.productId}`}
                      onClick={() => setCartOpen(false)}
                      style={{ fontWeight: 600, fontSize: "0.92rem" }}
                    >
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      aria-label="Устгах"
                      style={{
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                        color: "var(--ink-secondary)",
                        padding: 0,
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  {item.selectedOption && (
                    <span style={{ fontSize: "0.76rem", color: "var(--ink-secondary)" }}>
                      {item.selectedOption}
                    </span>
                  )}

                  <div style={{ fontSize: "0.9rem", fontWeight: 700 }}>
                    {formatMnt(item.unitPrice * item.quantity)}
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.25rem" }}>
                    <button
                      type="button"
                      className="icon-pill"
                      style={{ height: "30px", padding: "0 0.55rem" }}
                      onClick={() => updateQuantity(item.key, -1)}
                      aria-label="Тоо хасах"
                    >
                      <Minus size={13} />
                    </button>
                    <span style={{ minWidth: "24px", textAlign: "center", fontSize: "0.86rem", fontWeight: 600 }}>
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="icon-pill"
                      style={{ height: "30px", padding: "0 0.55rem" }}
                      disabled={item.quantity >= item.maxStock}
                      onClick={() => updateQuantity(item.key, 1)}
                      aria-label="Тоо нэмэх"
                    >
                      <Plus size={13} />
                    </button>
                    <span style={{ fontSize: "0.72rem", color: "var(--ink-secondary)", marginLeft: "auto" }}>
                      Үлдэгдэл: {item.maxStock} ш
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div
            style={{
              padding: "1.25rem 1.4rem",
              borderTop: "1px solid var(--border-strong)",
              background: "var(--bg-elevated)",
              display: "grid",
              gap: "0.65rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem" }}>
              <span>Барааны дүн</span>
              <span>{formatMnt(cartSubtotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem" }}>
              <span>УБ хүргэлт (24–48ц)</span>
              <span>{shippingFee === 0 ? "Үнэгүй" : formatMnt(shippingFee)}</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "1.08rem",
                fontWeight: 700,
                paddingTop: "0.5rem",
                borderTop: "1px solid var(--border-subtle)",
              }}
            >
              <span>Нийт дүн</span>
              <span>{formatMnt(cartSubtotal + shippingFee)}</span>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: "100%", marginTop: "0.4rem" }}
              onClick={() => {
                setCartOpen(false);
                setCheckoutOpen(true);
              }}
            >
              Захиалга баталгаажуулах (Демо)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
