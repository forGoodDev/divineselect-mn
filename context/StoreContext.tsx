"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";
import type { Product } from "@/lib/catalog";
import { getEffectivePrice } from "@/lib/store";

export type ThemeMode = "day" | "night";

export interface CartItem {
  key: string;
  productId: number;
  name: string;
  sku: string;
  image: string;
  unitPrice: number;
  originalPrice: number;
  quantity: number;
  maxStock: number;
  selectedOption: string | null;
}

interface StoreContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  bundleDiscount: number;
  giftWrap: boolean;
  giftNote: string;
  giftWrapFee: number;
  loyaltyPointsEarned: number;
  wishlistIds: number[];
  cartOpen: boolean;
  checkoutOpen: boolean;
  quickViewProduct: Product | null;
  conciergeOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setCheckoutOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  setConciergeOpen: (open: boolean) => void;
  setGiftWrap: (enabled: boolean) => void;
  setGiftNote: (note: string) => void;
  addToCart: (product: Product, selectedOption?: string | null, openDrawer?: boolean) => void;
  addBundleToCart: (products: Product[]) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: number) => void;
  isWishlisted: (productId: number) => boolean;
}

const THEME_STORAGE_KEY = "divineselect-theme";
const CART_STORAGE_KEY = "divineselect-cart";
const WISHLIST_STORAGE_KEY = "divineselect-wishlist";
export const FREE_GIFT_BOX_THRESHOLD = 250000;
export const GIFT_BOX_FEE = 8000;

const StoreContext = createContext<StoreContextValue | null>(null);

function resolveInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "day";
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === "day" || saved === "night") return saved;
  const hour = new Date().getHours();
  return hour >= 6 && hour < 19 ? "day" : "night";
}

function buildCartItem(product: Product, selectedOption: string | null): CartItem {
  const optionVal =
    selectedOption ??
    (product.options[0]?.values[0]
      ? `${product.options[0].title}: ${product.options[0].values[0]}`
      : null);
  return {
    key: `${product.id}::${optionVal ?? "default"}`,
    productId: product.id,
    name: product.name,
    sku: product.sku,
    image: product.images[0],
    unitPrice: getEffectivePrice(product.price, product.salePrice),
    originalPrice: product.price,
    quantity: 1,
    maxStock: product.hasInventory ? Math.max(1, product.stock) : 99,
    selectedOption: optionVal,
  };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("day");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [giftWrap, setGiftWrap] = useState(false);
  const [giftNote, setGiftNote] = useState("");

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const resolved = resolveInitialTheme();
      setTheme(resolved);
      document.documentElement.dataset.theme = resolved;

      try {
        const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);
        if (storedCart) {
          const parsed = JSON.parse(storedCart);
          if (Array.isArray(parsed)) setCart(parsed);
        }
        const storedWish = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
        if (storedWish) {
          const parsed = JSON.parse(storedWish);
          if (Array.isArray(parsed)) setWishlistIds(parsed);
        }
      } catch {
        // ignore corrupted storage
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "day" ? "night" : "day";
      document.documentElement.dataset.theme = next;
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const persistCart = useCallback((next: CartItem[]) => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota
    }
  }, []);

  const addToCart = useCallback(
    (product: Product, selectedOption: string | null = null, openDrawer = true) => {
      const incoming = buildCartItem(product, selectedOption);
      setCart((prev) => {
        const existing = prev.find((item) => item.key === incoming.key);
        const next = existing
          ? prev.map((item) =>
              item.key === incoming.key
                ? { ...item, quantity: Math.min(item.quantity + 1, item.maxStock) }
                : item,
            )
          : [...prev, incoming];
        persistCart(next);
        return next;
      });
      if (openDrawer) setCartOpen(true);
    },
    [persistCart],
  );

  const addBundleToCart = useCallback(
    (products: Product[]) => {
      if (products.length === 0) return;
      setCart((prev) => {
        const next = [...prev];
        for (const product of products) {
          if (!product.inStock) continue;
          const incoming = buildCartItem(product, null);
          const idx = next.findIndex((item) => item.key === incoming.key);
          if (idx >= 0) {
            next[idx] = {
              ...next[idx],
              quantity: Math.min(next[idx].quantity + 1, next[idx].maxStock),
            };
          } else {
            next.push(incoming);
          }
        }
        persistCart(next);
        return next;
      });
      setCartOpen(true);
    },
    [persistCart],
  );

  const updateQuantity = useCallback(
    (key: string, delta: number) => {
      setCart((prev) => {
        const next = prev
          .map((item) => {
            if (item.key !== key) return item;
            const updated = Math.min(item.maxStock, item.quantity + delta);
            return updated > 0 ? { ...item, quantity: updated } : null;
          })
          .filter((item): item is CartItem => item !== null);
        persistCart(next);
        return next;
      });
    },
    [persistCart],
  );

  const removeFromCart = useCallback(
    (key: string) => {
      setCart((prev) => {
        const next = prev.filter((item) => item.key !== key);
        persistCart(next);
        return next;
      });
    },
    [persistCart],
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setGiftWrap(false);
    setGiftNote("");
    persistCart([]);
  }, [persistCart]);

  const toggleWishlist = useCallback((productId: number) => {
    setWishlistIds((prev) => {
      const next = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      try {
        window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const isWishlisted = useCallback(
    (productId: number) => wishlistIds.includes(productId),
    [wishlistIds],
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart],
  );

  // Automatic 10% set privilege when shopping 2+ pieces (15% for 3+ pieces)
  const bundleDiscount = useMemo(() => {
    if (cartCount >= 3) return Math.round(cartSubtotal * 0.15);
    if (cartCount === 2) return Math.round(cartSubtotal * 0.1);
    return 0;
  }, [cartCount, cartSubtotal]);

  const netBeforeGift = Math.max(0, cartSubtotal - bundleDiscount);

  const giftWrapFee = useMemo(() => {
    if (!giftWrap) return 0;
    return netBeforeGift >= FREE_GIFT_BOX_THRESHOLD ? 0 : GIFT_BOX_FEE;
  }, [giftWrap, netBeforeGift]);

  const loyaltyPointsEarned = useMemo(
    () => Math.round(netBeforeGift * 0.05),
    [netBeforeGift],
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      theme,
      toggleTheme,
      cart,
      cartCount,
      cartSubtotal,
      bundleDiscount,
      giftWrap,
      giftNote,
      giftWrapFee,
      loyaltyPointsEarned,
      wishlistIds,
      cartOpen,
      checkoutOpen,
      quickViewProduct,
      conciergeOpen,
      setCartOpen,
      setCheckoutOpen,
      setQuickViewProduct,
      setConciergeOpen,
      setGiftWrap,
      setGiftNote,
      addToCart,
      addBundleToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
    }),
    [
      theme,
      toggleTheme,
      cart,
      cartCount,
      cartSubtotal,
      bundleDiscount,
      giftWrap,
      giftNote,
      giftWrapFee,
      loyaltyPointsEarned,
      wishlistIds,
      cartOpen,
      checkoutOpen,
      quickViewProduct,
      conciergeOpen,
      addToCart,
      addBundleToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
    ],
  );

  return (
    <MotionConfig reducedMotion="user">
      <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
    </MotionConfig>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
