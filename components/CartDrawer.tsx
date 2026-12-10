"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from "lucide-react";
import {
  FREE_GIFT_BOX_THRESHOLD,
  GIFT_BOX_FEE,
  useStore,
} from "@/context/StoreContext";
import { formatMnt, getEffectivePrice, STORE } from "@/lib/store";
import { PRODUCTS } from "@/lib/catalog";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    bundleDiscount,
    giftWrap,
    giftNote,
    giftWrapFee,
    loyaltyPointsEarned,
    cartOpen,
    setCartOpen,
    setCheckoutOpen,
    setGiftWrap,
    setGiftNote,
    addToCart,
    updateQuantity,
    removeFromCart,
  } = useStore();

  const upsellProduct = useMemo(() => {
    const inBagIds = new Set(cart.map((c) => c.productId));
    return (
      PRODUCTS.find(
        (p) => !inBagIds.has(p.id) && p.inStock && p.price <= 79000,
      ) ?? PRODUCTS[0]
    );
  }, [cart]);

  const netSubtotal = Math.max(0, cartSubtotal - bundleDiscount);
  const remainingForFreeShip = Math.max(0, STORE.freeDeliveryThreshold - netSubtotal);
  const remainingForGiftBox = Math.max(0, FREE_GIFT_BOX_THRESHOLD - netSubtotal);
  const progressPct = Math.min(100, Math.round((netSubtotal / FREE_GIFT_BOX_THRESHOLD) * 100));
  const shippingFee =
    netSubtotal === 0 || netSubtotal >= STORE.freeDeliveryThreshold
      ? 0
      : STORE.deliveryFee;
  const grandTotal = netSubtotal + shippingFee + giftWrapFee;

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div
          className="overlay-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Худалдан авалтын сагс"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setCartOpen(false);
          }}
        >
          <motion.div
            className="drawer-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "1.15rem 1.35rem",
            background: "var(--bg-atelier)",
            color: "var(--ink-atelier)",
            borderBottom: "1px solid var(--border-atelier)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <ShoppingBag size={17} color="var(--accent-brass-bright)" />
            <strong style={{ letterSpacing: "0.1em", textTransform: "uppercase", fontSize: "0.88rem" }}>
              Сагс ({cartCount})
            </strong>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Сагс хаах"
            style={{
              background: "transparent",
              border: "1px solid var(--border-atelier)",
              color: "var(--ink-atelier)",
              width: "34px",
              height: "34px",
              borderRadius: "2px",
              display: "grid",
              placeItems: "center",
              cursor: "pointer",
            }}
          >
            <X size={16} />
          </button>
        </div>

        <div
          style={{
            padding: "0.85rem 1.35rem",
            background: "var(--bg-elevated)",
            borderBottom: "1px solid var(--border-subtle)",
            fontSize: "0.78rem",
          }}
        >
          {netSubtotal === 0 ? (
            <span>
              <strong>150,000₮</strong> хүргэлт үнэгүй · <strong>250,000₮</strong> хилэн бэлгийн хайрцаг үнэгүй.
            </span>
          ) : remainingForFreeShip > 0 ? (
            <span>
              Үнэгүй хүргэлт авахад <strong>{formatMnt(remainingForFreeShip)}</strong> дутуу байна.
            </span>
          ) : remainingForGiftBox > 0 ? (
            <span>
              <strong style={{ color: "var(--status-ok)" }}>Үнэгүй хүргэлт нээгдлээ!</strong>{" "}
              <strong>{formatMnt(remainingForGiftBox)}</strong> нэмээд хилэн бэлгийн хайрцаг үнэгүй аваарай.
            </span>
          ) : (
            <strong style={{ color: "var(--status-ok)" }}>
              Үнэгүй хүргэлт + DIVINE хилэн бэлгийн хайрцаг эрх нээгдлээ!
            </strong>
          )}
          <div className="reward-track">
            <div className="reward-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "1.15rem 1.35rem",
            display: "grid",
            gap: "1rem",
            alignContent: "start",
          }}
        >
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
            <>
              {cart.map((item) => (
                <div
                  key={item.key}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "74px 1fr",
                    gap: "0.85rem",
                    paddingBottom: "0.95rem",
                    borderBottom: "1px solid var(--border-subtle)",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: "74px",
                      height: "92px",
                      background: "var(--bg-pedestal)",
                      borderRadius: "2px",
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      style={{ objectFit: "contain" }}
                    />
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem" }}>
                      <Link
                        href={`/products/${item.productId}`}
                        onClick={() => setCartOpen(false)}
                        className="serif"
                        style={{ fontWeight: 600, fontSize: "1.12rem", lineHeight: 1.15 }}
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
                        <Trash2 size={14} />
                      </button>
                    </div>

                    {item.selectedOption && (
                      <span style={{ fontSize: "0.74rem", color: "var(--ink-secondary)" }}>
                        {item.selectedOption}
                      </span>
                    )}

                    <div style={{ fontSize: "0.9rem", fontWeight: 700 }}>
                      {formatMnt(item.unitPrice * item.quantity)}
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", marginTop: "0.25rem" }}>
                      <button
                        type="button"
                        className="icon-pill"
                        style={{ height: "28px", padding: "0 0.5rem" }}
                        onClick={() => updateQuantity(item.key, -1)}
                        aria-label="Тоо хасах"
                      >
                        <Minus size={12} />
                      </button>
                      <span style={{ minWidth: "22px", textAlign: "center", fontSize: "0.84rem", fontWeight: 600 }}>
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="icon-pill"
                        style={{ height: "28px", padding: "0 0.5rem" }}
                        disabled={item.quantity >= item.maxStock}
                        onClick={() => updateQuantity(item.key, 1)}
                        aria-label="Тоо нэмэх"
                      >
                        <Plus size={12} />
                      </button>
                      <span style={{ fontSize: "0.7rem", color: "var(--ink-secondary)", marginLeft: "auto" }}>
                        Үлдэгдэл: {item.maxStock} ш
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Gift wrap toggle */}
              <div
                style={{
                  padding: "0.85rem",
                  background: "var(--bg-canvas)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "2px",
                  display: "grid",
                  gap: "0.55rem",
                }}
              >
                <label style={{ display: "flex", alignItems: "center", gap: "0.55rem", fontSize: "0.82rem", cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                  />
                  <Gift size={15} color="var(--accent-brass)" />
                  <span style={{ flex: 1 }}>
                    <strong>DIVINE бэлгийн хилэн хайрцаг + ил захидал</strong>
                  </span>
                  <span style={{ fontWeight: 700, fontSize: "0.78rem" }}>
                    {netSubtotal >= FREE_GIFT_BOX_THRESHOLD ? "Үнэгүй" : `+${formatMnt(GIFT_BOX_FEE)}`}
                  </span>
                </label>
                {giftWrap && (
                  <input
                    type="text"
                    className="field-input"
                    style={{ minHeight: "36px", fontSize: "0.8rem" }}
                    placeholder="Ил захидлын мэндчилгээ (заавал биш)..."
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                  />
                )}
              </div>

              {/* Complementary Pairing Upsell */}
              {upsellProduct && (
                <div
                  style={{
                    padding: "0.8rem",
                    background: "var(--bg-elevated)",
                    border: "1px dashed var(--accent-brass)",
                    borderRadius: "2px",
                  }}
                >
                  <div style={{ fontSize: "0.68rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--accent-brass)", fontWeight: 700, marginBottom: "0.5rem" }}>
                    {cartCount === 1
                      ? "1 загвар нэмээд -10% иж бүрдлийн хөнгөлөлт нээгээрэй"
                      : "Төгс хослох нэмэлт санал"}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "48px 1fr auto", gap: "0.7rem", alignItems: "center" }}>
                    <div style={{ position: "relative", width: "48px", height: "60px", background: "var(--bg-pedestal)", borderRadius: "2px", overflow: "hidden" }}>
                      <Image src={upsellProduct.images[0]} alt={upsellProduct.name} fill sizes="52px" style={{ objectFit: "contain" }} />
                    </div>
                    <div>
                      <strong className="serif" style={{ fontSize: "1rem", display: "block", lineHeight: 1.15 }}>
                        {upsellProduct.name}
                      </strong>
                      <span style={{ fontSize: "0.8rem", fontWeight: 700 }}>
                        {formatMnt(getEffectivePrice(upsellProduct.price, upsellProduct.salePrice))}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="quick-add"
                      onClick={() => addToCart(upsellProduct, null, false)}
                    >
                      + Нэмэх
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div
            style={{
              padding: "1.1rem 1.35rem",
              borderTop: "1px solid var(--border-strong)",
              background: "var(--bg-elevated)",
              display: "grid",
              gap: "0.45rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.84rem" }}>
              <span>Барааны дүн</span>
              <span>{formatMnt(cartSubtotal)}</span>
            </div>
            {bundleDiscount > 0 && (
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.84rem", color: "var(--status-ok)", fontWeight: 600 }}>
                <span>Иж бүрдлийн хөнгөлөлт ({cartCount >= 3 ? "-15%" : "-10%"})</span>
                <span>-{formatMnt(bundleDiscount)}</span>
              </div>
            )}
            {giftWrap && (
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.84rem" }}>
                <span>Бэлгийн хайрцаг</span>
                <span>{giftWrapFee === 0 ? "Үнэгүй" : formatMnt(giftWrapFee)}</span>
              </div>
            )}
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.84rem" }}>
              <span>УБ хүргэлт (24–48ц)</span>
              <span>{shippingFee === 0 ? "Үнэгүй" : formatMnt(shippingFee)}</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "1.08rem",
                fontWeight: 700,
                paddingTop: "0.45rem",
                borderTop: "1px solid var(--border-subtle)",
              }}
            >
              <span>Нийт дүн</span>
              <span>{formatMnt(grandTotal)}</span>
            </div>
            <div style={{ fontSize: "0.74rem", color: "var(--accent-brass)", display: "flex", alignItems: "center", gap: "0.35rem" }}>
              <Sparkles size={13} /> Энэ захиалгаар <strong>+{formatMnt(loyaltyPointsEarned)}</strong> DIVINE Privé оноо цуглуулна
            </div>
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: "100%", marginTop: "0.35rem" }}
              onClick={() => {
                setCartOpen(false);
                setCheckoutOpen(true);
              }}
            >
              Захиалга баталгаажуулах (Демо)
            </button>
          </div>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
