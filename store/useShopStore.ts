"use client";

import { create } from "zustand";
import { devtools, persist, createJSONStorage } from "zustand/middleware";

/* ------------------------------------------------------------------ */
/* TYPES */
/* ------------------------------------------------------------------ */

interface Product {
  id: number;
  title: string;
  price: string;
  category: string;
  qty?: number;
}

interface Order {
  id: string;
  items: Product[];
  total: number;
  discount: number;
  date: string;
  status: "pending" | "confirmed" | "shipped" | "delivered";
}

interface ShopState {
  products: Product[];
  cart: Product[];
  wishlist: Product[];
  darkMode: boolean;
  isLoggedIn: boolean;
  coupon: string | null;
  discount: number;
  lastToast: string | null;
  orders: Order[];
  currentOrder: Order | null;

  // DB helpers
  loadCartFromDB: (userId: string) => Promise<void>;
  saveCartToDB: (userId: string) => Promise<void>;

  // Actions
  setProducts: (products: Product[]) => void;
  login: () => void;
  logout: () => void;
  toggleDarkMode: () => void;
  toggleCart: (p: Product) => void;
  toggleWishlist: (p: Product) => void;
  updateQuantity: (id: number, qty: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => void;
  removeCoupon: () => void;
  clearToast: () => void;

  // Orders
  createOrder: () => void;
  confirmOrder: (orderId: string) => void;
  getOrderHistory: () => Order[];
  getOrderById: (orderId: string) => Order | undefined;
  cancelOrder: (orderId: string) => void;
  clearCurrentOrder: () => void;
}

/* ------------------------------------------------------------------ */
/* SAFE STORAGE (SSR) */
/* ------------------------------------------------------------------ */

const createSafeStorage = () => {
  if (typeof window === "undefined") {
    return {
      getItem: (): string | null => null,
      setItem: (): void => {},
      removeItem: (): void => {},
    };
  }
  return localStorage;
};

/* ------------------------------------------------------------------ */
/* STORE */
/* ------------------------------------------------------------------ */

export const useShopStore = create<ShopState>()(
  devtools(
    persist(
      (set, get) => ({
        /* ------------------ STATE ------------------ */
        products: [],
        cart: [],
        wishlist: [],
        darkMode: false,
        isLoggedIn: false,
        coupon: null,
        discount: 0,
        lastToast: null,
        orders: [],
        currentOrder: null,

        /* ------------------ DB METHODS ------------------ */

        loadCartFromDB: async (userId) => {
          if (!userId) return;

          try {
            const res = await fetch(`/api/cart?userId=${userId}`);
            if (!res.ok) throw new Error("Failed to load cart");

            const items = await res.json();
            set({ cart: Array.isArray(items) ? items : [] });
          } catch (err) {
            console.error("loadCartFromDB error", err);
            set({ cart: [] });
          }
        },

        saveCartToDB: async (userId) => {
          if (!userId) return;

          try {
            await fetch("/api/cart", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                userId,
                items: get().cart || [],
              }),
            });
          } catch (err) {
            console.error("saveCartToDB error", err);
          }
        },

        /* ------------------ ACTIONS ------------------ */

        setProducts: (products) => set({ products }),

        login: () => set({ isLoggedIn: true }),

        logout: () =>
          set({
            isLoggedIn: false,
            cart: [],
            wishlist: [],
            coupon: null,
            discount: 0,
            currentOrder: null,
          }),

        toggleDarkMode: () =>
          set((s) => ({ darkMode: !s.darkMode })),

        /* ------------------ CART (LOGIN ONLY) ------------------ */

        toggleCart: (product) =>
          set((state) => {
            if (!state.isLoggedIn) {
              return { lastToast: "login_required" };
            }

            const exists = state.cart.find((p) => p.id === product.id);

            if (exists) {
              return {
                cart: state.cart.filter((p) => p.id !== product.id),
                lastToast: "removed",
              };
            }

            return {
              cart: [...state.cart, { ...product, qty: 1 }],
              lastToast: "added",
            };
          }),

        updateQuantity: (id, qty) =>
          set((state) => {
            if (!state.isLoggedIn) return state;

            return {
              cart: state.cart.map((p) =>
                p.id === id
                  ? { ...p, qty: Math.max(1, Math.min(5, qty)) }
                  : p
              ),
            };
          }),

        clearCart: () =>
          set((state) =>
            state.isLoggedIn ? { cart: [] } : state
          ),

        /* ------------------ WISHLIST (LOGIN ONLY) ------------------ */

        toggleWishlist: (product) =>
          set((state) => {
            if (!state.isLoggedIn) {
              return { lastToast: "login_required" };
            }

            const exists = state.wishlist.find(
              (p) => p.id === product.id
            );

            return {
              wishlist: exists
                ? state.wishlist.filter((p) => p.id !== product.id)
                : [...state.wishlist, product],
            };
          }),

        /* ------------------ COUPON ------------------ */

        applyCoupon: (code) =>
          set(() => {
            if (code === "WELCOME10") return { coupon: code, discount: 10 };
            if (code === "SUPER20") return { coupon: code, discount: 20 };
            return { coupon: null, discount: 0 };
          }),

        removeCoupon: () => set({ coupon: null, discount: 0 }),

        clearToast: () => set({ lastToast: null }),

        /* ------------------ ORDERS ------------------ */

        createOrder: () =>
          set((state) => {
            if (!state.isLoggedIn || state.cart.length === 0) return state;

            const subtotal = state.cart.reduce(
              (sum, i) =>
                sum +
                parseFloat(i.price.replace(/[^0-9.]/g, "")) *
                  (i.qty || 1),
              0
            );

            const discountAmount = (subtotal * state.discount) / 100;
            const total = subtotal - discountAmount;

            const newOrder: Order = {
              id: `ORD-${Date.now()}`,
              items: [...state.cart],
              total,
              discount: state.discount,
              date: new Date().toISOString(),
              status: "pending",
            };

            return {
              orders: [...state.orders, newOrder],
              currentOrder: newOrder,
              cart: [],
              coupon: null,
              discount: 0,
              lastToast: "order_created",
            };
          }),

        confirmOrder: (orderId) =>
          set((state) => ({
            orders: state.orders.map((o) =>
              o.id === orderId ? { ...o, status: "confirmed" } : o
            ),
            currentOrder: null,
          })),

        getOrderHistory: () => get().orders,

        getOrderById: (orderId) =>
          get().orders.find((o) => o.id === orderId),

        cancelOrder: (orderId) =>
          set((state) => ({
            orders: state.orders.filter((o) => o.id !== orderId),
          })),

        clearCurrentOrder: () => set({ currentOrder: null }),
      }),
      {
        name: "shop-storage",
        storage: createJSONStorage(() => createSafeStorage()),
        partialize: (state) => ({
          cart: state.cart,
          wishlist: state.wishlist,
          darkMode: state.darkMode,
          isLoggedIn: state.isLoggedIn,
          coupon: state.coupon,
          discount: state.discount,
          orders: state.orders,
        }),
      }
    )
  )
);
