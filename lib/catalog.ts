import rawCatalog from "@/data/catalog.json";

export interface ProductOption {
  title: string;
  values: string[];
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  sku: string;
  price: number;
  salePrice: number | null;
  stock: number;
  hasInventory: boolean;
  inStock: boolean;
  categoryId: number | null;
  categoryName: string;
  shortDescription: string;
  images: string[];
  options: ProductOption[];
  featured: boolean;
  createdAt: string | null;
}

export interface Category {
  id: number;
  parentId: number | null;
  group: string;
  name: string;
  slug: string;
  image: string | null;
  featured: boolean;
  count: number;
}

export interface CatalogStats {
  totalProducts: number;
  inStockProducts: number;
  outOfStockProducts: number;
  totalStockUnits: number;
  onSaleProducts: number;
  categoryCount: number;
}

interface CatalogData {
  importedAt: string;
  source: string;
  stats: CatalogStats;
  categories: Category[];
  products: Product[];
}

const catalog = rawCatalog as CatalogData;

export const CATALOG_STATS: CatalogStats = catalog.stats;
export const CATALOG_IMPORTED_AT: string = catalog.importedAt;
export const CATEGORIES: Category[] = catalog.categories;
export const PRODUCTS: Product[] = catalog.products;

export const CATEGORY_LABELS_MN: Record<string, { mn: string; subtitle: string }> = {
  earrings: { mn: "Ээмэг", subtitle: "Sculptural & Everyday Hoops" },
  necklace: { mn: "Зүүлт", subtitle: "Minimal Chains & Pendants" },
  bracelet: { mn: "Бугуйвч", subtitle: "Sleek Cuffs & Zircon Links" },
  ring: { mn: "Бөгж", subtitle: "Architectural Band & Statement" },
  "men-s-necklace": { mn: "Эрэгтэй зүүлт", subtitle: "316L Steel · -20% Archive" },
  "men-s-bracelet": { mn: "Эрэгтэй бугуйвч", subtitle: "Heavy Steel Links · -20% Archive" },
};

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getProductById(id: number): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategorySlug(slug: string): Product[] {
  const cat = getCategoryBySlug(slug);
  if (!cat) return [];
  return PRODUCTS.filter((p) => p.categoryId === cat.id);
}

export function getCuratedHomeSelection(): Product[] {
  const picks: Product[] = [];
  const desired = [
    { slug: "earrings", take: 3 },
    { slug: "necklace", take: 2 },
    { slug: "ring", take: 2 },
    { slug: "bracelet", take: 1 },
  ];
  for (const { slug, take } of desired) {
    const group = getProductsByCategorySlug(slug);
    picks.push(...group.slice(0, take));
  }
  return picks;
}

export function getMensSpotlightProducts(limit = 4): Product[] {
  return PRODUCTS.filter(
    (p) => p.categoryName.startsWith("MEN'S") && p.salePrice !== null,
  ).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter(
    (p) => p.id !== product.id && p.categoryId === product.categoryId,
  ).slice(0, limit);
}

export function parseSpecLines(description: string): Array<{ label: string; value: string }> {
  if (!description) return [];
  return description
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const match = line.match(/^([^–—:-]+)\s*[-–—:]\s*(.+)$/);
      if (match) {
        return { label: match[1].trim(), value: match[2].trim() };
      }
      return { label: "Тайлбар", value: line };
    });
}
