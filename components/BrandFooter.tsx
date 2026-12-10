import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { STORE } from "@/lib/store";
import { CATEGORIES, CATEGORY_LABELS_MN } from "@/lib/catalog";

export function BrandFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", marginBottom: "1rem" }}>
              <span className="brand-emblem">
                <Image
                  src={STORE.logo}
                  alt="DIVINE Select лого"
                  width={34}
                  height={34}
                  style={{ objectFit: "contain" }}
                />
              </span>
              <div>
                <strong className="serif" style={{ fontSize: "1.45rem", letterSpacing: "0.14em" }}>
                  DIVINE SELECT
                </strong>
                <div style={{ fontSize: "0.7rem", letterSpacing: "0.22em", color: "var(--accent-brass-bright)" }}>
                  TIMELESS ACCESSORIES
                </div>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--ink-atelier-muted)", maxWidth: "36ch" }}>
              {STORE.taglineMn}.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Ангилал</h3>
            <ul className="footer-list">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link href={`/catalog?category=${cat.slug}`}>
                    {CATEGORY_LABELS_MN[cat.slug]?.mn ?? cat.name} ({cat.count})
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Үйлчилгээ</h3>
            <ul className="footer-list">
              <li>{STORE.deliveryRule}</li>
              <li>{STORE.exchangeRule}</li>
              <li>{STORE.paymentRule}</li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Холбоо барих</h3>
            <ul className="footer-list">
              <li style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <MapPin size={15} color="var(--accent-brass-bright)" /> {STORE.address}
              </li>
              <li style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <Phone size={15} color="var(--accent-brass-bright)" />
                <a href={STORE.phoneHref}>{STORE.phone}</a>
              </li>
              <li style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <Mail size={15} color="var(--accent-brass-bright)" />
                <a href={`mailto:${STORE.email}`}>{STORE.email}</a>
              </li>
              <li style={{ display: "flex", gap: "0.9rem", paddingTop: "0.45rem" }}>
                <a
                  href={STORE.instagram}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", color: "var(--accent-brass-bright)" }}
                >
                  Instagram <ExternalLink size={13} />
                </a>
                <a
                  href={STORE.facebook}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", color: "var(--accent-brass-bright)" }}
                >
                  Facebook <ExternalLink size={13} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 DIVINE Select · {STORE.addressEn}</span>
          <span>316L Stainless Steel · Gold &amp; Platinum Plated</span>
        </div>
      </div>
    </footer>
  );
}
