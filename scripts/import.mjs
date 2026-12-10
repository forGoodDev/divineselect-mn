import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const BASE_URL = "https://divineselect.mn";
const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OUT_FILE = path.join(ROOT, "data", "catalog.json");

function normalizeUnicode(text) {
  if (!text) return "";
  return String(text)
    .normalize("NFKC")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

async function fetchHtml(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      Accept: "text/html,application/xhtml+xml",
    },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  return res.text();
}

function extractRscStream(html) {
  const regex = /self\.__next_f\.push\(\[1,"([\s\S]*?)"\]\)/g;
  const parts = [];
  let match;
  while ((match = regex.exec(html)) !== null) {
    try {
      parts.push(JSON.parse(`"${match[1]}"`));
    } catch {
      // skip unescaped chunk
    }
  }
  return parts.join("");
}

function extractJsonValue(stream, key) {
  const needle = `"${key}":`;
  let searchFrom = 0;
  while (searchFrom < stream.length) {
    const idx = stream.indexOf(needle, searchFrom);
    if (idx === -1) return null;
    const start = idx + needle.length;
    const firstChar = stream[start];
    if (firstChar !== "[" && firstChar !== "{") {
      searchFrom = start;
      continue;
    }
    const open = firstChar;
    const close = open === "[" ? "]" : "}";
    let depth = 0;
    let inString = false;
    let escaped = false;
    for (let i = start; i < stream.length; i += 1) {
      const ch = stream[i];
      if (inString) {
        if (escaped) {
          escaped = false;
        } else if (ch === "\\") {
          escaped = true;
        } else if (ch === '"') {
          inString = false;
        }
        continue;
      }
      if (ch === '"') {
        inString = true;
      } else if (ch === open) {
        depth += 1;
      } else if (ch === close) {
        depth -= 1;
        if (depth === 0) {
          const slice = stream.slice(start, i + 1);
          try {
            return JSON.parse(slice);
          } catch {
            searchFrom = start + 1;
            break;
          }
        }
      }
    }
    searchFrom = start + 1;
  }
  return null;
}

function extractAllMatches(stream, key) {
  const results = [];
  const needle = `"${key}":`;
  let searchFrom = 0;
  while (searchFrom < stream.length) {
    const idx = stream.indexOf(needle, searchFrom);
    if (idx === -1) break;
    const start = idx + needle.length;
    const firstChar = stream[start];
    if (firstChar !== "[" && firstChar !== "{") {
      searchFrom = start;
      continue;
    }
    const open = firstChar;
    const close = open === "[" ? "]" : "}";
    let depth = 0;
    let inString = false;
    let escaped = false;
    for (let i = start; i < stream.length; i += 1) {
      const ch = stream[i];
      if (inString) {
        if (escaped) {
          escaped = false;
        } else if (ch === "\\") {
          escaped = true;
        } else if (ch === '"') {
          inString = false;
        }
        continue;
      }
      if (ch === '"') {
        inString = true;
      } else if (ch === open) {
        depth += 1;
      } else if (ch === close) {
        depth -= 1;
        if (depth === 0) {
          try {
            results.push(JSON.parse(stream.slice(start, i + 1)));
          } catch {
            // ignore malformed
          }
          searchFrom = i + 1;
          break;
        }
      }
    }
    if (searchFrom <= start) searchFrom = start + 1;
  }
  return results;
}

function parseMoney(value) {
  if (value === null || value === undefined || value === "") return null;
  const num = Math.round(Number(value));
  return Number.isFinite(num) && num > 0 ? num : null;
}

function parseImages(rawImages, fallbackImage) {
  const urls = [];
  if (typeof rawImages === "string" && rawImages.trim().startsWith("[")) {
    try {
      const parsed = JSON.parse(rawImages);
      for (const entry of parsed) {
        const u = typeof entry === "string" ? entry : entry?.url;
        if (typeof u === "string" && u.startsWith("https://cdn.zochil.shop/")) {
          urls.push(u);
        }
      }
    } catch {
      // ignore invalid json
    }
  } else if (Array.isArray(rawImages)) {
    for (const entry of rawImages) {
      const u = typeof entry === "string" ? entry : entry?.url;
      if (typeof u === "string" && u.startsWith("https://cdn.zochil.shop/")) {
        urls.push(u);
      }
    }
  }
  if (
    urls.length === 0 &&
    typeof fallbackImage === "string" &&
    fallbackImage.startsWith("https://cdn.zochil.shop/")
  ) {
    urls.push(fallbackImage);
  }
  return [...new Set(urls)];
}

async function run() {
  console.log("Fetching DIVINE Select homepage & catalog...");
  const homeHtml = await fetchHtml(`${BASE_URL}/`);
  const homeStream = extractRscStream(homeHtml);

  const shop = extractJsonValue(homeStream, "shop") ?? {};
  const bannerCandidates = [
    ...extractAllMatches(homeStream, "banners"),
    ...extractAllMatches(homeStream, "sliders"),
  ].flat();
  const banners = [];
  const seenBanners = new Set();
  for (const item of bannerCandidates) {
    const img = item?.image || item?.url || item?.desktop_image;
    if (
      typeof img === "string" &&
      img.startsWith("https://cdn.zochil.shop/") &&
      !seenBanners.has(img)
    ) {
      seenBanners.add(img);
      banners.push({
        image: img,
        title: normalizeUnicode(item?.title || item?.name || ""),
        link: typeof item?.link === "string" ? item.link : "",
      });
    }
  }

  let rawCategories = [];
  const productsById = new Map();
  let page = 1;
  const maxPages = 30;

  while (page <= maxPages) {
    const url = `${BASE_URL}/products?page=${page}`;
    const html = await fetchHtml(url);
    const stream = extractRscStream(html);

    if (rawCategories.length === 0) {
      const catArrays = extractAllMatches(stream, "categories");
      const found = catArrays.find(
        (arr) => Array.isArray(arr) && arr.length > 0 && typeof arr[0] === "object" && arr[0]?.name,
      );
      if (found) {
        rawCategories = found;
      }
    }

    const pageProducts = extractJsonValue(stream, "products");
    if (!Array.isArray(pageProducts) || pageProducts.length === 0) {
      break;
    }

    let added = 0;
    for (const p of pageProducts) {
      if (!p || typeof p.id !== "number") continue;
      if (!productsById.has(p.id)) {
        productsById.set(p.id, p);
        added += 1;
      }
    }
    console.log(`Page ${page}: ${pageProducts.length} items (${added} new)`);
    if (added === 0) break;
    page += 1;
  }

  const categoryMap = new Map();
  const categories = [];
  const sortedTop = rawCategories
    .filter((c) => c && c.status !== "disabled")
    .sort((a, b) => (a.ordering ?? 999) - (b.ordering ?? 999));

  for (const c of sortedTop) {
    const parentName = normalizeUnicode(c.name);
    const parentImg =
      typeof c.image === "string" && c.image.startsWith("https://cdn.zochil.shop/")
        ? c.image
        : null;
    const children = Array.isArray(c.children)
      ? c.children.filter((ch) => ch && ch.status !== "disabled")
      : [];

    if (children.length > 0) {
      for (const ch of children) {
        const label = `${parentName} ${normalizeUnicode(ch.name)}`;
        const cat = {
          id: ch.id,
          parentId: c.id,
          group: parentName,
          name: label,
          slug: label
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, ""),
          image:
            typeof ch.image === "string" && ch.image.startsWith("https://cdn.zochil.shop/")
              ? ch.image
              : parentImg,
          featured: Boolean(c.is_featured || ch.is_featured),
          count: 0,
        };
        categoryMap.set(cat.id, cat);
        categories.push(cat);
      }
    } else {
      const cat = {
        id: c.id,
        parentId: null,
        group: parentName,
        name: parentName,
        slug: parentName
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, ""),
        image: parentImg,
        featured: Boolean(c.is_featured),
        count: 0,
      };
      categoryMap.set(cat.id, cat);
      categories.push(cat);
    }
  }

  const nowMs = Date.now();
  const products = [];
  for (const raw of productsById.values()) {
    if (raw.status && raw.status !== "enabled") continue;
    const price = parseMoney(raw.price);
    if (!price) continue;

    const images = parseImages(raw.images, raw.image);
    if (images.length === 0) continue;

    const directSale = parseMoney(raw.sale_price);
    const campaignSale = parseMoney(raw.sale_campaign_price);
    const campaignStart = raw.sale_start_at ? Date.parse(raw.sale_start_at) : null;
    const campaignEnd = raw.sale_expire_at ? Date.parse(raw.sale_expire_at) : null;
    const campaignActive =
      campaignSale &&
      campaignSale < price &&
      (!campaignStart || nowMs >= campaignStart) &&
      (!campaignEnd || nowMs <= campaignEnd);
    const activeSale =
      directSale && directSale < price ? directSale : campaignActive ? campaignSale : null;

    const stock =
      typeof raw.total_stock === "number"
        ? Math.max(0, raw.total_stock)
        : typeof raw.stock === "number"
          ? Math.max(0, raw.stock)
          : 0;

    const catIds = Array.isArray(raw.category_ids)
      ? raw.category_ids
      : raw.category_id
        ? [raw.category_id]
        : [];
    const primaryCatId = catIds.find((id) => categoryMap.has(id)) ?? raw.category_id ?? null;
    const primaryCat = primaryCatId ? categoryMap.get(primaryCatId) : null;
    if (primaryCat) primaryCat.count += 1;

    const options = Array.isArray(raw.all_options)
      ? raw.all_options
          .filter((o) => o && o.title && Array.isArray(o.values) && o.values.length > 0)
          .map((o) => ({
            title: normalizeUnicode(o.title),
            values: o.values.map((v) => normalizeUnicode(v)).filter(Boolean),
          }))
      : [];

    products.push({
      id: raw.id,
      slug: `${raw.id}-${normalizeUnicode(raw.name)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")}`,
      name: normalizeUnicode(raw.name),
      sku: normalizeUnicode(raw.sku) || `DV-${raw.id}`,
      price,
      salePrice: activeSale,
      stock,
      hasInventory: Boolean(raw.has_inventory),
      inStock: !raw.has_inventory || stock > 0,
      categoryId: primaryCatId,
      categoryName: primaryCat?.name ?? "COLLECTION",
      shortDescription: normalizeUnicode(raw.short_description),
      images,
      options,
      featured: Boolean(raw.featured),
      createdAt: raw.created_at ?? null,
    });
  }

  products.sort((a, b) => b.id - a.id);

  const nonEmptyCategories = categories.filter((c) => c.count > 0);
  const totalStockUnits = products.reduce((sum, p) => sum + p.stock, 0);
  const inStockCount = products.filter((p) => p.inStock).length;
  const onSaleCount = products.filter((p) => p.salePrice !== null).length;

  const output = {
    importedAt: new Date().toISOString(),
    source: BASE_URL,
    shop: {
      id: shop.id ?? 39349,
      name: normalizeUnicode(shop.name || "DIVINE Select"),
      logo: shop.logo || "https://cdn.zochil.shop/05120c0b-9191-4eb8-8e34-cf1095c807eb.png",
      description: normalizeUnicode(
        shop.description || "Timeless Accessories · 316L Stainless Steel · Gold & Platinum Plated",
      ),
      phone: shop.phone || "7200-7117",
      email: shop.email || "divinejewellery2010@gmail.com",
      address: normalizeUnicode(shop.address || "TARA Center · 1st Floor"),
      facebookUrl: shop.facebook_url || "https://www.facebook.com/divineselect",
      instagramUrl: shop.instagram_url || "https://www.instagram.com/divineselect.mn/",
      deliveryRule: normalizeUnicode(shop.delivery_rule || ""),
      paymentRule: normalizeUnicode(shop.terms_of_service || ""),
      exchangeRule: normalizeUnicode(shop.payment_rule || ""),
    },
    stats: {
      totalProducts: products.length,
      inStockProducts: inStockCount,
      outOfStockProducts: products.length - inStockCount,
      totalStockUnits,
      onSaleProducts: onSaleCount,
      categoryCount: nonEmptyCategories.length,
    },
    banners,
    categories: nonEmptyCategories,
    products,
  };

  await mkdir(path.dirname(OUT_FILE), { recursive: true });
  await writeFile(OUT_FILE, `${JSON.stringify(output, null, 2)}\n`, "utf8");
  console.log("Imported DIVINE Select catalog:", JSON.stringify(output.stats));
  console.log("Categories:", nonEmptyCategories.map((c) => `${c.name}(${c.count})`).join(", "));
  console.log("Banners:", banners.length);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
