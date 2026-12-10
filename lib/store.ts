export const STORE = {
  id: 39349,
  name: "DIVINE Select",
  tagline: "Timeless Accessories · 316L Stainless Steel · Gold & Platinum Plated",
  taglineMn: "316L зэвэрдэггүй ган · Алт ба цагаан алтан бүрээстэй минимал гоёл чимэглэл",
  logo: "https://cdn.zochil.shop/05120c0b-9191-4eb8-8e34-cf1095c807eb.png",
  campaignPrimary: "https://cdn.zochil.shop/de272050-a327-4a1b-8aeb-0c9079371d0b.jpg",
  campaignSecondary: "https://cdn.zochil.shop/ad624af2-c160-493e-80ab-c1fda5b027da.jpg",
  phone: "7200-7117",
  phoneHref: "tel:+97672007117",
  email: "divinejewellery2010@gmail.com",
  address: "TARA Center · 1-р давхар",
  addressEn: "TARA Center · 1st Floor, Ulaanbaatar",
  website: "https://divineselect.mn",
  facebook: "https://www.facebook.com/divineselect",
  instagram: "https://www.instagram.com/divineselect.mn/",
  deliveryFee: 6000,
  freeDeliveryThreshold: 150000,
  deliveryRule: "Хүргэлт захиалга баталгаажсанаас хойш 24–48 цагийн дотор танд хүрнэ.",
  paymentRule:
    "Бүтээгдэхүүний үнэ болон хүргэлтийн төлбөрийн хамт урьдчилан 100% төлснөөр захиалга баталгаажна.",
  exchangeRule:
    "Солилт хийх бол 72 цагийн дотор бидэнд хандана уу. Хямдралтай бараа бүтээгдэхүүнд солилт хийх боломжгүй.",
} as const;

export function formatMnt(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}

export function getDiscountPercent(price: number, salePrice: number | null): number | null {
  if (!salePrice || salePrice >= price) return null;
  return Math.round(((price - salePrice) / price) * 100);
}

export function getEffectivePrice(price: number, salePrice: number | null): number {
  return salePrice && salePrice < price ? salePrice : price;
}

export function getStockBadge(stock: number, hasInventory: boolean): {
  label: string;
  tone: "ok" | "low" | "out";
} {
  if (!hasInventory) {
    return { label: "Бэлэн байгаа", tone: "ok" };
  }
  if (stock <= 0) {
    return { label: "Дууссан", tone: "out" };
  }
  if (stock <= 3) {
    return { label: `Цөөн үлдсэн · ${stock} ш`, tone: "low" };
  }
  return { label: `Бэлэн · ${stock} ш`, tone: "ok" };
}
