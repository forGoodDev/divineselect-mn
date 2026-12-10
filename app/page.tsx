import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroAtelier } from "@/components/HeroAtelier";
import { CollectionMatrix } from "@/components/CollectionMatrix";
import { ProductCard } from "@/components/ProductCard";
import { MaterialSpecs } from "@/components/MaterialSpecs";
import {
  CATALOG_STATS,
  getCuratedHomeSelection,
  getMensSpotlightProducts,
} from "@/lib/catalog";

export default function HomePage() {
  const curated = getCuratedHomeSelection();
  const mensArchive = getMensSpotlightProducts(4);

  return (
    <>
      <HeroAtelier />
      <CollectionMatrix />

      <section className="section-block" aria-labelledby="curated-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Signature Selection</span>
              <h2 id="curated-heading" className="section-title">
                Онцлох загварууд
              </h2>
            </div>
            <Link href="/catalog" className="btn btn-primary">
              Бүх {CATALOG_STATS.totalProducts} загвар <ArrowRight size={15} />
            </Link>
          </div>

          <div className="product-grid">
            {curated.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-block alt" aria-labelledby="mens-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Men&apos;s 316L Steel Archive · -20%</span>
              <h2 id="mens-heading" className="section-title">
                Эрэгтэй цуглуулгын онцгой хямдрал
              </h2>
            </div>
            <Link href="/catalog?sale=1" className="btn btn-outline">
              Бүх {CATALOG_STATS.onSaleProducts} хямдралтай загвар <ArrowRight size={15} />
            </Link>
          </div>

          <div className="product-grid">
            {mensArchive.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <MaterialSpecs />
    </>
  );
}
