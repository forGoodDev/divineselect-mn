"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Moon, ShoppingBag, Sun } from "lucide-react";
import { STORE } from "@/lib/store";
import { useStore } from "@/context/StoreContext";

const NAV_ITEMS = [
  { href: "/", label: "Нүүр" },
  { href: "/catalog", label: "Бүх загвар" },
  { href: "/#complete-look", label: "Иж бүрдэл · -15%" },
  { href: "/#stylist", label: "Хувийн стилист" },
  { href: "/catalog?sale=1", label: "Эрэгтэй · -20%" },
];

export function BrandHeader() {
  const pathname = usePathname();
  const { theme, toggleTheme, cartCount, wishlistIds, setCartOpen } = useStore();

  return (
    <>
      <div className="privilege-bar">
        <div className="container privilege-inner">
          <span>
            <strong>2+ ЗАГВАР -10%</strong> · <strong>3+ ИЖ БҮРДЭЛ -15%</strong> · 5% БОНИУС ОНОО
          </span>
          <span className="privilege-hide-sm">
            150,000₮+ УБ ХҮРГЭЛТ ҮНЭГҮЙ · {STORE.address.toUpperCase()}
          </span>
        </div>
      </div>

      <header className="site-header">
        <div className="container">
          <div className="header-bar">
            <Link href="/" className="brand-mark" aria-label="DIVINE Select нүүр">
              <span className="brand-emblem">
                <Image
                  src={STORE.logo}
                  alt="DIVINE Select лого"
                  width={34}
                  height={34}
                  style={{ objectFit: "contain" }}
                  priority
                />
              </span>
              <span className="brand-title">
                <strong>DIVINE</strong>
                <span>Select · 316L Fine Studio</span>
              </span>
            </Link>

            <nav className="nav-links" aria-label="Үндсэн цэс">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : item.href === "/catalog" && pathname === "/catalog";
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`nav-link${isActive ? " active" : ""}`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="header-actions">
              <button
                type="button"
                className="icon-pill"
                onClick={toggleTheme}
                aria-label={
                  theme === "day" ? "Шөнийн горимд шилжих" : "Өдрийн горимд шилжих"
                }
                title={theme === "day" ? "Шөнийн горим" : "Өдрийн горим"}
              >
                {theme === "day" ? <Moon size={15} /> : <Sun size={15} />}
                <span>{theme === "day" ? "Шөнө" : "Өдөр"}</span>
              </button>

              <Link
                href="/catalog?wishlist=1"
                className="icon-pill"
                aria-label={`Хадгалсан бараа (${wishlistIds.length})`}
              >
                <Heart size={15} />
                {wishlistIds.length > 0 && (
                  <span className="badge-count">{wishlistIds.length}</span>
                )}
              </Link>

              <button
                type="button"
                className="icon-pill primary"
                onClick={() => setCartOpen(true)}
                aria-label={`Сагс (${cartCount})`}
              >
                <ShoppingBag size={15} />
                <span>Сагс</span>
                {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
              </button>
            </div>
          </div>

          <nav className="mobile-nav-strip" aria-label="Гар утасны цэс">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                style={{ whiteSpace: "nowrap" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
