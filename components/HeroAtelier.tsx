"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { STORE } from "@/lib/store";
import { CATALOG_STATS } from "@/lib/catalog";

const HERO_BOTANICAL_NECKLACE =
  "https://cdn.zochil.shop/3f65f184-1e91-4b13-b374-f2cc475b9ff5.jpg";

export function HeroAtelier() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 35 });

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 5,
      ry: (px - 0.5) * 6,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 35 });
  };

  return (
    <section className="hero-atelier">
      <div className="container">
        <div
          className="hero-cinema-wrap"
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
        >
          <div
            className="hero-cinema-stage"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <div className="hero-cinema-frame">
              <Image
                src={STORE.campaignPrimary}
                alt="DIVINE Select алтан дуслан ээмэг — албан ёсны кампанит зураг"
                fill
                priority
                sizes="(max-width: 1340px) 100vw, 1300px"
                style={{ objectFit: "contain" }}
              />
            </div>
            <div className="hero-cinema-caption">
              <span>DIVINE Select · Sculptural Edition</span>
              <span>316L Stainless Steel · 14K–18K Gold &amp; S925 Platinum</span>
            </div>
            <div
              className="stage-glint"
              style={{
                background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(217, 172, 109, 0.24), transparent 54%)`,
              }}
            />
          </div>
        </div>

        <div className="hero-dossier">
          <div className="hero-copy-card">
            <div>
              <span className="eyebrow">TARA Center · 1st Floor · Ulaanbaatar</span>
              <h1 className="hero-headline">
                Sculptural 316L Steel,
                <br />
                Plated in Timeless Gold.
              </h1>
              <p className="hero-lead">
                {STORE.taglineMn}. Өдөр тутмын цэмцгэр хэлбэрээс онцгой үдшийн
                чимэглэл хүртэл ус, харшилд тэсвэртэй {CATALOG_STATS.totalProducts}{" "}
                сонгомол загвар.
              </p>

              <div className="hero-cta-row">
                <Link href="/catalog" className="btn btn-primary">
                  Каталог үзэх <ArrowRight size={16} />
                </Link>
                <Link href="/catalog?sale=1" className="btn btn-outline">
                  <Sparkles size={15} /> Эрэгтэй -20% цуглуулга
                </Link>
              </div>
            </div>

            <div className="hero-metrics" aria-label="Дэлгүүрийн үзүүлэлт">
              <div className="metric-cell">
                <strong>{CATALOG_STATS.totalProducts}</strong>
                <span>Идэвхтэй загвар</span>
              </div>
              <div className="metric-cell">
                <strong>{CATALOG_STATS.totalStockUnits.toLocaleString("en-US")}</strong>
                <span>Бэлэн үлдэгдэл (ш)</span>
              </div>
              <div className="metric-cell">
                <strong>24–48ц</strong>
                <span>Улаанбаатар хүргэлт</span>
              </div>
            </div>
          </div>

          <div className="hero-visual-duo">
            <div className="hero-portrait-wide">
              <div className="hero-wide-frame">
                <Image
                  src={STORE.campaignSecondary}
                  alt="DIVINE Select бөмбөрцөг зүүлт болон алтан ээмэг"
                  fill
                  priority
                  sizes="(max-width: 960px) 100vw, 34vw"
                  style={{ objectFit: "contain" }}
                />
              </div>
              <div className="hero-atelier-note">
                <small>Emerald &amp; Gold House</small>
                <p>
                  Ус ба зэврэлтэд тэсвэртэй мэс заслын ган, толин алтан өнгөлгөө —
                  TARA Center 1-р давхарт.
                </p>
              </div>
            </div>

            <Link
              href="/products/952226"
              className="hero-jewel-plate"
              aria-label="Metallic Necklace 028 үзэх"
            >
              <Image
                src={HERO_BOTANICAL_NECKLACE}
                alt="DIVINE Select Metallic Necklace 028"
                fill
                priority
                sizes="(max-width: 960px) 100vw, 20vw"
                style={{ objectFit: "contain" }}
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
