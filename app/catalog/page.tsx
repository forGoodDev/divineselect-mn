import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogView } from "@/components/CatalogView";
import { CATALOG_STATS } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Бүх загвар — Каталог",
  description: `DIVINE Select дэлгүүрийн ${CATALOG_STATS.totalProducts} загвар, бодит үнэ ба ${CATALOG_STATS.totalStockUnits} ширхэг бэлэн үлдэгдэл.`,
};

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <section className="section-block">
          <div className="container">Каталог ачаалж байна...</div>
        </section>
      }
    >
      <CatalogView />
    </Suspense>
  );
}
