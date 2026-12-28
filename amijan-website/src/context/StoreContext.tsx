"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { PRODUCTS, type Product } from "@/data/products";

export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}

interface StoreContextType {
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  setIsCartOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  addToCart: (productId: string, size: string, quantity?: number) => void;
  updateCartQty: (productId: string, size: string, quantity: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  cartCount: number;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const CART_KEY = "amijan_cart_v1";
const WISHLIST_KEY = "amijan_wishlist_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      const savedWish = localStorage.getItem(WISHLIST_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWish) setWishlist(JSON.parse(savedWish));
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore
    }
  }, [wishlist, hydrated]);

  const addToCart = (productId: string, size: string, quantity = 1) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    const maxQty = product ? Math.max(0, product.quantityInStock) : 1;
    if (maxQty === 0) return;

    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === productId && item.size === size
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: Math.min(maxQty, next[idx].quantity + quantity),
        };
        return next;
      }
      return [...prev, { productId, size, quantity: Math.min(maxQty, quantity) }];
    });
    setIsCartOpen(true);
  };

  const updateCartQty = (productId: string, size: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, size);
      return;
    }
    const product = PRODUCTS.find((p) => p.id === productId);
    const maxQty = product ? Math.max(1, product.quantityInStock) : 1;
    const clamped = Math.min(maxQty, quantity);
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.size === size
          ? { ...item, quantity: clamped }
          : item
      )
    );
  };

  const removeFromCart = (productId: string, size: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size))
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        isCartOpen,
        isSearchOpen,
        quickViewProduct,
        setIsCartOpen,
        setIsSearchOpen,
        setQuickViewProduct,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        cartCount,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

const subscribeNever = () => () => {};

/** What the server renders: it cannot see the bag or wishlist saved in the browser. */
const EMPTY_SAVED_STATE = {
  cart: [],
  wishlist: [],
  cartCount: 0,
  isWishlisted: () => false,
} satisfies Partial<StoreContextType>;

export function useStore(): StoreContextType {
  const ctx = useContext(StoreContext);
  // Components inside <Suspense> can hydrate after the saved bag has loaded. Until each one
  // has hydrated, give it the same empty state the server used so the HTML matches.
  const isHydrated = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false
  );
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return isHydrated ? ctx : { ...ctx, ...EMPTY_SAVED_STATE };
}
