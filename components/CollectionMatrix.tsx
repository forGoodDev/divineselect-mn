import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES, CATEGORY_LABELS_MN, PRODUCTS } from "@/lib/catalog";

export function CollectionMatrix() {
  return (
    <section className="section-block alt" aria-labelledby="collections-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Ангилал</span>
            <h2 id="collections-heading" className="section-title">
              Curated Collections
            </h2>
          </div>
          <Link href="/catalog" className="btn btn-outline">
            Бүх 6 ангилал <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="collection-grid">
          {CATEGORIES.map((cat) => {
            const meta = CATEGORY_LABELS_MN[cat.slug] ?? {
              mn: cat.name,
              subtitle: "DIVINE Select",
            };
            const firstProductImg =
              PRODUCTS.find((p) => p.categoryId === cat.id)?.images[0] ?? cat.image;

            return (
              <Link
                key={cat.id}
                href={`/catalog?category=${cat.slug}`}
                className="collection-tile"
              >
                <div className="collection-thumb">
                  {firstProductImg && (
                    <Image
                      src={firstProductImg}
                      alt={`${meta.mn} (${cat.name})`}
                      fill
                      sizes="(max-width: 600px) 50vw, (max-width: 1120px) 33vw, 18vw"
                      style={{ objectFit: "contain", padding: "0.75rem" }}
                    />
                  )}
                </div>
                <div className="collection-meta">
                  <strong>{meta.mn}</strong>
                  <span>
                    {cat.count} загвар · {cat.name}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
