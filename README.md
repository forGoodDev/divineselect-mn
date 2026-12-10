# DIVINE Select — e-Commerce Storefront

Next.js 16 App Router дээр шинээр загварчилсан **DIVINE Select** (`divineselect.mn`) онлайн дэлгүүр.

## Брэндийн мэдээлэл
- **Брэнд:** DIVINE Select (`Timeless Accessories · 316L Stainless Steel · Gold & Platinum Plated`)
- **Хаяг:** TARA Center · 1-р давхар, Улаанбаатар
- **Утас:** `7200-7117` | **Имэйл:** `divinejewellery2010@gmail.com`
- **Сошиал:** [Facebook](https://www.facebook.com/divineselect) · [Instagram](https://www.instagram.com/divineselect.mn/)

## Архитектур ба хуудасны бүтэц (`[1.1]`)
- `app/page.tsx` — Flagship нүүр хуудас (`HeroAtelier` 60fps шингэн алтан гэрлийн caustics canvas + 3D параллакс тайз + shoppable hotspot + 3 orbital карт, `KineticMarquee`, `AtelierRunway` чирж эргүүлдэг 3D coverflow тайз, `CollectionMatrix` 6 ангилал, `HomeShowcase` `layoutId` морфинг таб + Quick-View, `LookbookSetBuilder` `-15%` иж бүрдэл, `StylistQuiz` 30 секундын стилист, `PriveClubSection` VIP урилга, `MaterialSpecs` интерактив металл өнгөлгөөний харьцуулалт)
- `context/StoreContext.tsx` — Орон нутгийн цагаар автоматаар солигдох Өдөр/Шөнийн загвар (`Satin Quartz-Lilac, Imperial Plum & Liquid 24K Gold` / `Midnight Velvet-Plum Obsidian & Liquid Gold`) + `<MotionConfig reducedMotion="user">`, 2+ загвар `-10%` / 3+ багц `-15%` автомат хөнгөлөлт, 5% оноо, бэлгийн хилэн хайрцаг, сагс ба хадгалсан жагсаалт
- `components/CartDrawer.tsx`, `components/QuickViewModal.tsx`, `components/AtelierConcierge.tsx`, `components/DemoCheckoutModal.tsx` — Шаталсан урамшуулалтай сагс (үнэгүй хүргэлт + бэлгийн хайрцаг + нэмэлт санал), хөвөгч зөвлөх/цаг захиалга/хэмжээний хөтөч болон QPay/eBarimt **демо симуляци** захиалга

## Каталог импорт (`[1.2]`)
```bash
npm run catalog:import
```
- Импортын эх сурвалж: `https://divineselect.mn/products?page=1..6`
- Нийт: **249** идэвхтэй загвар, **6** ангилал (`EARRINGS`, `NECKLACE`, `BRACELET`, `RING`, `MEN'S NECKLACE`, `MEN'S BRACELET`), **1,673** ширхэг бүртгэлтэй үлдэгдэл, **32** идэвхтэй хямдралтай (`-20%`) бүтээгдэхүүн.

## Шалгалт ба ажиллуулалт
```bash
npm install
npm run lint
npm run typecheck
npm run build
```

## Дараагийн гарын авлагууд
- `[1.3]` QPay болон eBarimt холболт: [docs/qpay-ebarimt.md](docs/qpay-ebarimt.md)
- `[1.4]` Хүргэлт ба захиалгын мэдэгдэл: [docs/delivery-notifications.md](docs/delivery-notifications.md)
- `[1.5]` Туршилтын захиалга ба домэйн дээр нээх: [docs/launch-test-order.md](docs/launch-test-order.md)
