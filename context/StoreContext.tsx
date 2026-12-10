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
  wishlistIds: number[];
  cartOpen: boolean;
  checkoutOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setCheckoutOpen: (open: boolean) => void;
  addToCart: (product: Product, selectedOption?: string | null, openDrawer?: boolean) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: number) => void;
  isWishlisted: (productId: number) => boolean;
}

const THEME_STORAGE_KEY = "divineselect-theme";
const CART_STORAGE_KEY = "divineselect-cart";
const WISHLIST_STORAGE_KEY = "divineselect-wishlist";

const StoreContext = createContext<StoreContextValue | null>(null);

function resolveInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "day";
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === "day" || saved === "night") return saved;
  const hour = new Date().getHours();
  return hour >= 6 && hour < 19 ? "day" : "night";
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("day");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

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
      const optionVal =
        selectedOption ??
        (product.options[0]?.values[0]
          ? `${product.options[0].title}: ${product.options[0].values[0]}`
          : null);
      const key = `${product.id}::${optionVal ?? "default"}`;
      const unitPrice = getEffectivePrice(product.price, product.salePrice);
      const maxStock = product.hasInventory ? Math.max(1, product.stock) : 99;

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        let next: CartItem[];
        if (existing) {
          next = prev.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.min(item.quantity + 1, item.maxStock) }
              : item,
          );
        } else {
          next = [
            ...prev,
            {
              key,
              productId: product.id,
              name: product.name,
              sku: product.sku,
              image: product.images[0],
              unitPrice,
              originalPrice: product.price,
              quantity: 1,
              maxStock,
              selectedOption: optionVal,
            },
          ];
        }
        persistCart(next);
        return next;
      });

      if (openDrawer) setCartOpen(true);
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

  const value = useMemo<StoreContextValue>(
    () => ({
      theme,
      toggleTheme,
      cart,
      cartCount,
      cartSubtotal,
      wishlistIds,
      cartOpen,
      checkoutOpen,
      setCartOpen,
      setCheckoutOpen,
      addToCart,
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
      wishlistIds,
      cartOpen,
      checkoutOpen,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
