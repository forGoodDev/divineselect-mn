"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { STORE } from "@/lib/store";
import { CATALOG_STATS } from "@/lib/catalog";

export function HeroAtelier() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 35 });

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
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
        <div className="hero-grid">
          <div>
            <span className="eyebrow">TARA Center · 1st Floor · Ulaanbaatar</span>
            <h1 className="hero-headline">
              Sculptural 316L Steel,
              <br />
              Plated in Timeless Gold.
            </h1>
            <p className="hero-lead">
              {STORE.taglineMn}. Өдөр тутмын минимал хэлбэрээс оройн хүндэтгэлийн
              дүр төрх хүртэл ус, зэврэлтэд тэсвэртэй {CATALOG_STATS.totalProducts}{" "}
              сонгомол гоёл чимэглэл.
            </p>

            <div className="hero-cta-row">
              <Link href="/catalog" className="btn btn-primary">
                Каталог үзэх <ArrowRight size={16} />
              </Link>
              <Link href="/catalog?sale=1" className="btn btn-outline">
                <Sparkles size={15} /> Эрэгтэй -20% цуглуулга
              </Link>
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

          <div
            className="stage-wrapper"
            onMouseMove={handlePointerMove}
            onMouseLeave={handlePointerLeave}
          >
            <div
              className="stage-card"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              <div className="stage-photo-main">
                <Image
                  src={STORE.campaignPrimary}
                  alt="DIVINE Select Sculptural Gold Teardrop Earrings кампанит зураг"
                  fill
                  priority
                  sizes="(max-width: 960px) 100vw, 38vw"
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
              </div>

              <div className="stage-photo-side">
                <div className="stage-photo-portrait">
                  <Image
                    src={STORE.campaignSecondary}
                    alt="DIVINE Select алтан бүрээстэй ээмэг болон зүүлт"
                    fill
                    priority
                    sizes="(max-width: 960px) 100vw, 22vw"
                    style={{ objectFit: "cover", objectPosition: "center top" }}
                  />
                </div>
                <div className="stage-caption-box">
                  <small>Edition 2026</small>
                  <p>14K Gold &amp; S925 Platinum Finish over 316L Surgical Steel</p>
                </div>
              </div>

              <div
                className="stage-glint"
                style={{
                  background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(223, 178, 116, 0.24), transparent 58%)`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
