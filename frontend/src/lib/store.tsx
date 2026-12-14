import { createContext, useCallback, useContext, useMemo, useRef, useState, useEffect, type ReactNode } from "react";

/**
 * Shopper state (cart / wishlist / compare / open panel).
 * Browser persistence is isolated behind safe helpers so storage restrictions never break shopping.
 * In the backend phase these actions can be replaced with API calls behind the same hook.
 */
export type Panel = "cart" | "wishlist" | "compare" | "account" | null;
interface StoreCtx {
  cart: Record<string, number>;
  wishlist: string[];
  compare: string[];
  panel: Panel;
  toast: string;
  setPanel: (p: Panel) => void;
  addToCart: (id: string, qty?: number, variantId?: string, warrantyId?: string) => void;
  setQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  toggleWishlist: (id: string) => void;
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  cartCount: number;
}
const Ctx = createContext<StoreCtx>(null as unknown as StoreCtx);
export const useStore = () => useContext(Ctx);

function readStorage<T>(key: string, fallback: T, isValid: (value: unknown) => value is T): T {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(key) ?? "null");
    return isValid(value) ? value : fallback;
  } catch { return fallback; }
}

function writeStorage(key: string, value: unknown) {
  try { window.localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage may be disabled or full. */ }
}

const isCart = (value: unknown): value is Record<string, number> =>
  !!value && typeof value === "object" && !Array.isArray(value) &&
  Object.values(value).every((qty) => typeof qty === "number" && Number.isSafeInteger(qty) && qty > 0);
const isStringList = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Record<string, number>>(() => readStorage("pcfaster-cart", {}, isCart));
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage("pcfaster-wishlist", [], isStringList));
  const [compare, setCompare] = useState<string[]>(() => readStorage("pcfaster-compare", [], isStringList));
  const [panel, setPanel] = useState<Panel>(null);
  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof window.setTimeout> | null>(null);

  useEffect(() => { writeStorage("pcfaster-cart", cart); }, [cart]);
  useEffect(() => { writeStorage("pcfaster-wishlist", wishlist); }, [wishlist]);
  useEffect(() => { writeStorage("pcfaster-compare", compare); }, [compare]);
  useEffect(() => () => { if (toastTimer.current) window.clearTimeout(toastTimer.current); }, []);

  const notify = useCallback((m: string) => {
    setToast(m);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2200);
  }, []);

  const value = useMemo<StoreCtx>(() => ({
    cart, wishlist, compare, panel, toast, setPanel,
    cartCount: Object.values(cart).reduce((a, b) => a + b, 0),
    addToCart: (id, qty = 1, variantId, warrantyId) => {
      const amount = Number.isSafeInteger(qty) && qty > 0 ? qty : 1;
      const lineId = variantId || warrantyId ? `${id}::${variantId ?? "default"}::${warrantyId ?? "default"}` : id;
      setCart((c) => ({ ...c, [lineId]: (c[lineId] ?? 0) + amount }));
      notify("به سبد خرید اضافه شد");
    },
    setQty: (id, qty) => setCart((c) => {
      const n = { ...c };
      if (!Number.isSafeInteger(qty) || qty <= 0) delete n[id];
      else n[id] = qty;
      return n;
    }),
    removeFromCart: (id) => setCart((c) => { const n = { ...c }; delete n[id]; return n; }),
    toggleWishlist: (id) => setWishlist((w) => {
      const has = w.includes(id); notify(has ? "از علاقه‌مندی‌ها حذف شد" : "به علاقه‌مندی‌ها اضافه شد");
      return has ? w.filter((x) => x !== id) : [...w, id];
    }),
    toggleCompare: (id) => setCompare((c) => {
      if (c.includes(id)) { notify("از مقایسه حذف شد"); return c.filter((x) => x !== id); }
      if (c.length >= 4) { notify("حداکثر ۴ محصول قابل مقایسه است"); return c; }
      notify("به مقایسه اضافه شد"); return [...c, id];
    }),
    clearCompare: () => setCompare([]),
  }), [cart, wishlist, compare, panel, toast, notify]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
