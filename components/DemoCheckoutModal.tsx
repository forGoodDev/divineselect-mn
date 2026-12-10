"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, QrCode, Receipt, Sparkles, Store, Truck, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatMnt, STORE } from "@/lib/store";

type FulfillmentMode = "delivery" | "pickup";
type ReceiptType = "individual" | "organization";

interface DemoReceipt {
  orderCode: string;
  customerName: string;
  phone: string;
  fulfillment: FulfillmentMode;
  address: string;
  receiptType: ReceiptType;
  orgReg: string;
  total: number;
  saved: number;
  points: number;
  giftNote: string;
  itemCount: number;
}

export function DemoCheckoutModal() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    bundleDiscount,
    giftWrap,
    giftNote,
    giftWrapFee,
    loyaltyPointsEarned,
    checkoutOpen,
    setCheckoutOpen,
    clearCart,
  } = useStore();

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [fulfillment, setFulfillment] = useState<FulfillmentMode>("delivery");
  const [address, setAddress] = useState("");
  const [receiptType, setReceiptType] = useState<ReceiptType>("individual");
  const [orgReg, setOrgReg] = useState("");
  const [receipt, setReceipt] = useState<DemoReceipt | null>(null);

  const netSubtotal = Math.max(0, cartSubtotal - bundleDiscount);
  const shippingFee =
    fulfillment === "pickup" || netSubtotal >= STORE.freeDeliveryThreshold
      ? 0
      : STORE.deliveryFee;
  const grandTotal = netSubtotal + shippingFee + giftWrapFee;

  const handleClose = () => {
    setCheckoutOpen(false);
    setReceipt(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numericSeed =
      (grandTotal + cartCount * 73 + phone.replace(/\D/g, "").length * 19) % 8999;
    const orderCode = `DV-DEMO-${1000 + numericSeed}`;
    setReceipt({
      orderCode,
      customerName: customerName.trim(),
      phone: phone.trim(),
      fulfillment,
      address:
        fulfillment === "pickup"
          ? `${STORE.address} (Дэлгүүрээс авах)`
          : address.trim(),
      receiptType,
      orgReg: orgReg.trim(),
      total: grandTotal,
      saved: bundleDiscount,
      points: loyaltyPointsEarned,
      giftNote: giftWrap ? giftNote.trim() : "",
      itemCount: cartCount,
    });
    clearCart();
  };

  return (
    <AnimatePresence>
      {checkoutOpen && (
        <motion.div
          className="overlay-backdrop centered"
          role="dialog"
          aria-modal="true"
          aria-label="Туршилтын захиалга (Демо)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
          >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "1.15rem 1.4rem",
            background: "var(--bg-atelier)",
            color: "var(--ink-atelier)",
            borderBottom: "1px solid var(--border-atelier)",
          }}
        >
          <div>
            <small
              style={{
                display: "block",
                fontSize: "0.66rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--accent-brass-bright)",
              }}
            >
              DEMO / СИМУЛЯЦИ · Бодит төлбөр татагдахгүй
            </small>
            <strong className="serif" style={{ fontSize: "1.38rem" }}>
              DIVINE Select — Захиалгын баталгаажуулалт
            </strong>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Хаах"
            style={{
              background: "transparent",
              border: "1px solid var(--border-atelier)",
              color: "var(--ink-atelier)",
              width: "36px",
              height: "36px",
              borderRadius: "2px",
              display: "grid",
              placeItems: "center",
              cursor: "pointer",
            }}
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ padding: "1.4rem" }}>
          {receipt ? (
            <div style={{ display: "grid", gap: "1.1rem" }}>
              <div
                style={{
                  display: "flex",
                  gap: "0.8rem",
                  alignItems: "center",
                  padding: "1rem",
                  background: "var(--bg-elevated)",
                  border: "1px solid var(--border-strong)",
                  borderRadius: "2px",
                }}
              >
                <CheckCircle2 size={28} color="var(--status-ok)" />
                <div>
                  <strong style={{ display: "block", fontSize: "1.05rem" }}>
                    Туршилтын захиалга үүслээ: {receipt.orderCode}
                  </strong>
                  <span style={{ fontSize: "0.8rem", color: "var(--ink-secondary)" }}>
                    Энэ нь QPay / eBarimt-ийн урьдчилсан демо симуляци юм.
                  </span>
                </div>
              </div>

              <div className="pdp-spec-list" style={{ margin: 0 }}>
                <div className="pdp-spec-item">
                  <span>Захиалагч</span>
                  <strong>
                    {receipt.customerName} ({receipt.phone})
                  </strong>
                </div>
                <div className="pdp-spec-item">
                  <span>Хүлээн авах</span>
                  <strong>{receipt.address}</strong>
                </div>
                {receipt.giftNote && (
                  <div className="pdp-spec-item">
                    <span>Бэлгийн ил захидал</span>
                    <strong>“{receipt.giftNote}”</strong>
                  </div>
                )}
                <div className="pdp-spec-item">
                  <span>eBarimt төрөл (Демо)</span>
                  <strong>
                    {receipt.receiptType === "organization"
                      ? `Байгууллага (${receipt.orgReg || "РД"})`
                      : "Хувь хүн"}
                  </strong>
                </div>
                <div className="pdp-spec-item">
                  <span>Нийт дүн ({receipt.itemCount} ш)</span>
                  <strong>{formatMnt(receipt.total)}</strong>
                </div>
                <div className="pdp-spec-item">
                  <span>DIVINE Privé оноо</span>
                  <strong style={{ color: "var(--accent-brass)" }}>
                    +{formatMnt(receipt.points)} оноо
                  </strong>
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0.85rem",
                  fontSize: "0.82rem",
                }}
              >
                <div
                  style={{
                    padding: "1rem",
                    background: "var(--bg-atelier)",
                    color: "var(--ink-atelier)",
                    borderRadius: "2px",
                    textAlign: "center",
                  }}
                >
                  <QrCode size={40} color="var(--accent-brass-bright)" style={{ margin: "0 auto 0.4rem" }} />
                  <strong>QPay QR (Демо)</strong>
                  <p style={{ margin: "0.25rem 0 0", color: "var(--ink-atelier-muted)" }}>
                    Бүх банкны апп-аар 1 товшилтоор төлнө
                  </p>
                </div>
                <div
                  style={{
                    padding: "1rem",
                    background: "var(--bg-atelier)",
                    color: "var(--ink-atelier)",
                    borderRadius: "2px",
                    textAlign: "center",
                  }}
                >
                  <Receipt size={40} color="var(--accent-brass-bright)" style={{ margin: "0 auto 0.4rem" }} />
                  <strong>eBarimt (Демо)</strong>
                  <p style={{ margin: "0.25rem 0 0", color: "var(--ink-atelier-muted)" }}>
                    Төлбөр баталгаажмагц автоматаар олгогдоно
                  </p>
                </div>
              </div>

              <button type="button" className="btn btn-primary" onClick={handleClose}>
                Дэлгүүр рүү буцах
              </button>
            </div>
          ) : cart.length === 0 ? (
            <p style={{ margin: 0, color: "var(--ink-secondary)" }}>
              Сагсанд бүтээгдэхүүн нэмсний дараа захиалга үүсгэнэ үү.
            </p>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <button
                  type="button"
                  className={`filter-chip${fulfillment === "delivery" ? " active" : ""}`}
                  style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", minHeight: "44px" }}
                  onClick={() => setFulfillment("delivery")}
                >
                  <Truck size={15} /> Хүргэлт (24–48ц)
                </button>
                <button
                  type="button"
                  className={`filter-chip${fulfillment === "pickup" ? " active" : ""}`}
                  style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", minHeight: "44px" }}
                  onClick={() => setFulfillment("pickup")}
                >
                  <Store size={15} /> TARA Center-с авах
                </button>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <label style={{ display: "grid", gap: "0.3rem", fontSize: "0.82rem" }}>
                  <span>Нэр *</span>
                  <input
                    required
                    className="field-input"
                    placeholder="Таны нэр"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </label>
                <label style={{ display: "grid", gap: "0.3rem", fontSize: "0.82rem" }}>
                  <span>Утасны дугаар *</span>
                  <input
                    required
                    className="field-input"
                    placeholder="8800-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </label>
              </div>

              {fulfillment === "delivery" ? (
                <label style={{ display: "grid", gap: "0.3rem", fontSize: "0.82rem" }}>
                  <span>Хүргэлтийн дэлгэрэнгүй хаяг *</span>
                  <input
                    required
                    className="field-input"
                    placeholder="Дүүрэг, хороо, байр, орц, давхар, тоот"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </label>
              ) : (
                <div
                  style={{
                    padding: "0.85rem 1rem",
                    background: "var(--bg-elevated)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "2px",
                    fontSize: "0.84rem",
                  }}
                >
                  <strong>{STORE.address}</strong> — Салбараас өөрийн биеэр авах (Хүргэлт 0₮). Утас: {STORE.phone}.
                </div>
              )}

              <div style={{ display: "grid", gap: "0.45rem" }}>
                <span style={{ fontSize: "0.82rem" }}>eBarimt баримтын төрөл (Демо)</span>
                <div style={{ display: "flex", gap: "0.6rem" }}>
                  <button
                    type="button"
                    className={`filter-chip${receiptType === "individual" ? " active" : ""}`}
                    onClick={() => setReceiptType("individual")}
                  >
                    Хувь хүн
                  </button>
                  <button
                    type="button"
                    className={`filter-chip${receiptType === "organization" ? " active" : ""}`}
                    onClick={() => setReceiptType("organization")}
                  >
                    Байгууллага
                  </button>
                </div>
                {receiptType === "organization" && (
                  <input
                    className="field-input"
                    placeholder="Байгууллагын регистрийн дугаар"
                    value={orgReg}
                    onChange={(e) => setOrgReg(e.target.value)}
                  />
                )}
              </div>

              <div
                style={{
                  padding: "0.95rem 1rem",
                  background: "var(--bg-elevated)",
                  borderRadius: "2px",
                  display: "grid",
                  gap: "0.38rem",
                  fontSize: "0.86rem",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Бараа ({cartCount} ш)</span>
                  <span>{formatMnt(cartSubtotal)}</span>
                </div>
                {bundleDiscount > 0 && (
                  <div style={{ display: "flex", justifyContent: "space-between", color: "var(--status-ok)", fontWeight: 600 }}>
                    <span>Иж бүрдлийн хөнгөлөлт</span>
                    <span>-{formatMnt(bundleDiscount)}</span>
                  </div>
                )}
                {giftWrap && (
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Хилэн бэлгийн хайрцаг</span>
                    <span>{giftWrapFee === 0 ? "Үнэгүй" : formatMnt(giftWrapFee)}</span>
                  </div>
                )}
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Хүргэлт</span>
                  <span>{shippingFee === 0 ? "Үнэгүй" : formatMnt(shippingFee)}</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontWeight: 700,
                    fontSize: "1.02rem",
                    paddingTop: "0.4rem",
                    borderTop: "1px solid var(--border-subtle)",
                  }}
                >
                  <span>Нийт төлөх (Демо)</span>
                  <span>{formatMnt(grandTotal)}</span>
                </div>
                <div style={{ fontSize: "0.75rem", color: "var(--accent-brass)", display: "flex", alignItems: "center", gap: "0.35rem" }}>
                  <Sparkles size={13} /> +{formatMnt(loyaltyPointsEarned)} DIVINE Privé оноо олгогдоно
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
                Туршилтын захиалга үүсгэх (QPay / eBarimt Демо)
              </button>
            </form>
          )}
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
