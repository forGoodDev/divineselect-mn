# DIVINE Select — e-Commerce Storefront

Next.js 16 App Router дээр шинээр загварчилсан **DIVINE Select** (`divineselect.mn`) онлайн дэлгүүр.

## Брэндийн мэдээлэл
- **Брэнд:** DIVINE Select (`Timeless Accessories · 316L Stainless Steel · Gold & Platinum Plated`)
- **Хаяг:** TARA Center · 1-р давхар, Улаанбаатар
- **Утас:** `7200-7117` | **Имэйл:** `divinejewellery2010@gmail.com`
- **Сошиал:** [Facebook](https://www.facebook.com/divineselect) · [Instagram](https://www.instagram.com/divineselect.mn/)

## Архитектур ба хуудасны бүтэц (`[1.1]`)
- `app/page.tsx` — Flagship нүүр хуудас (`HeroAtelier` 3D параллакс тайз, `CollectionMatrix` 6 ангилал, онцлох загварууд, Эрэгтэй `-20%` цуглуулга, `MaterialSpecs` 316L стандарт ба TARA Center салбар)
- `app/catalog/page.tsx` — Бүх `249` загварын бүрэн каталог (хайлт, 6 ангилал, хямдралтай/цөөн үлдэгдэлтэй/хадгалсан шүүлт, үнэ ба үлдэгдлийн эрэмбэ)
- `app/products/[id]/page.tsx` — Статик pre-render хийгдсэн бүтээгдэхүүн бүрийн дэлгэрэнгүй хуудас (олон өнцгийн бүтэн хүрээтэй зураг, хэмжээ/өнгөний сонголт, бэлэн үлдэгдэл, материал үзүүлэлт, төстэй загварууд)
- `context/StoreContext.tsx` — Орон нутгийн цагаар автоматаар солигдох Өдөр/Шөнийн загвар (`Botanical Eucalyptus-Sage & 18K Honey-Gold` / `Midnight Emerald-Obsidian & Molten Gold`) + гар удирдлага, сагс ба хадгалсан жагсаалт (`localStorage`)
- `components/CartDrawer.tsx` & `components/DemoCheckoutModal.tsx` — Үлдэгдэлд тулгуурласан сагс ба QPay/eBarimt **демо симуляци** захиалга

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
