import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as D from "./data";

export type CartLine = { id: string; qty: number; variant?: string };

type Collections = {
  products: D.Product[]; categories: D.Category[]; orders: D.Order[]; customers: D.Customer[]; leads: D.Lead[];
  enquiries: D.Enquiry[]; testimonials: D.Testimonial[]; igPosts: D.IgPost[]; banners: D.Banner[]; coupons: D.Coupon[];
};
export type CollectionKey = keyof Collections;

type State = Collections & { settings: D.Settings; cart: CartLine[]; wishlist: string[]; admin: boolean };

const SEED: State = {
  products: D.PRODUCTS, categories: D.CATEGORIES, orders: D.ORDERS, customers: D.CUSTOMERS, leads: D.LEADS,
  enquiries: D.ENQUIRIES, testimonials: D.TESTIMONIALS, igPosts: D.IG_POSTS, banners: D.BANNERS, coupons: D.COUPONS,
  settings: D.SETTINGS, cart: [], wishlist: [], admin: false,
};
const KEY = "vastrakala-demo-v1";

type Toast = { id: number; text: string; tone: "ok" | "err" };

type Ctx = State & {
  hydrated: boolean;
  set: <K extends keyof State>(k: K, v: State[K] | ((prev: State[K]) => State[K])) => void;
  upsert: <K extends CollectionKey>(k: K, item: Collections[K][number]) => void;
  remove: (k: CollectionKey, id: string) => void;
  addToCart: (id: string, qty?: number, variant?: string) => void;
  toggleWish: (id: string) => void;
  notify: (text: string, tone?: "ok" | "err") => void;
  toasts: Toast[];
  resetDemo: () => void;
};

const StoreCtx = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(SEED);
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const tid = useRef(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...SEED, ...(JSON.parse(raw) as Partial<State>) });
    } catch { /* ignore corrupt demo storage */ }
    setHydrated(true);
  }, []);
  useEffect(() => { if (hydrated) localStorage.setItem(KEY, JSON.stringify(state)); }, [state, hydrated]);

  const notify = useCallback((text: string, tone: "ok" | "err" = "ok") => {
    const id = ++tid.current;
    setToasts((t) => [...t, { id, text, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800);
  }, []);

  const set: Ctx["set"] = useCallback((k, v) => {
    setState((s) => ({ ...s, [k]: typeof v === "function" ? (v as (p: unknown) => unknown)(s[k]) : v }));
  }, []);

  const upsert: Ctx["upsert"] = useCallback((k, item) => {
    setState((s) => {
      const list = s[k] as { id: string }[];
      const exists = list.some((x) => x.id === item.id);
      return { ...s, [k]: exists ? list.map((x) => (x.id === item.id ? item : x)) : [item, ...list] };
    });
  }, []);

  const remove: Ctx["remove"] = useCallback((k, id) => {
    setState((s) => ({ ...s, [k]: (s[k] as { id: string }[]).filter((x) => x.id !== id) }));
  }, []);

  const addToCart: Ctx["addToCart"] = useCallback((id, qty = 1, variant) => {
    setState((s) => {
      const found = s.cart.find((l) => l.id === id && l.variant === variant);
      const cart = found
        ? s.cart.map((l) => (l === found ? { ...l, qty: l.qty + qty } : l))
        : [...s.cart, variant ? { id, qty, variant } : { id, qty }];
      return { ...s, cart };
    });
    notify("Added to your bag");
  }, [notify]);

  const toggleWish: Ctx["toggleWish"] = useCallback((id) => {
    setState((s) => ({ ...s, wishlist: s.wishlist.includes(id) ? s.wishlist.filter((x) => x !== id) : [...s.wishlist, id] }));
  }, []);

  const resetDemo = useCallback(() => { setState({ ...SEED, admin: true }); notify("Demo data reset"); }, [notify]);

  const value = useMemo<Ctx>(() => ({ ...state, hydrated, set, upsert, remove, addToCart, toggleWish, notify, toasts, resetDemo }),
    [state, hydrated, set, upsert, remove, addToCart, toggleWish, notify, toasts, resetDemo]);
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error("useStore must be used inside StoreProvider");
  return c;
}

export const newId = (prefix: string) => `${prefix}-${Date.now().toString(36).toUpperCase().slice(-6)}`;
export const today = () => new Date().toISOString().slice(0, 10);
