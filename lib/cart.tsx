"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { findItem } from "./products";

export type CartLine = { productId: string; variantId: string; qty: number };

type CartCtx = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (o: boolean) => void;
  add: (productId: string, variantId: string, qty?: number) => void;
  setQty: (productId: string, variantId: string, qty: number) => void;
  remove: (productId: string, variantId: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "hostota-cart-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);

  // Remember the cart on this device (best effort).
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(saved)) setLines(saved.filter((l) => findItem(l.productId, l.variantId)));
    } catch {}
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines]);

  const add = useCallback((productId: string, variantId: string, qty = 1) => {
    setLines((ls) => {
      const i = ls.findIndex((l) => l.productId === productId && l.variantId === variantId);
      if (i === -1) return [...ls, { productId, variantId, qty }];
      const next = [...ls];
      next[i] = { ...next[i], qty: Math.min(99, next[i].qty + qty) };
      return next;
    });
  }, []);
  const setQty = useCallback((productId: string, variantId: string, qty: number) => {
    setLines((ls) =>
      ls
        .map((l) => (l.productId === productId && l.variantId === variantId ? { ...l, qty: Math.max(0, Math.min(99, qty)) } : l))
        .filter((l) => l.qty > 0),
    );
  }, []);
  const remove = useCallback((productId: string, variantId: string) => {
    setLines((ls) => ls.filter((l) => !(l.productId === productId && l.variantId === variantId)));
  }, []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(() => {
    let count = 0;
    let subtotal = 0;
    for (const l of lines) {
      const it = findItem(l.productId, l.variantId);
      if (!it) continue;
      count += l.qty;
      subtotal += it.variant.price * l.qty;
    }
    return { lines, count, subtotal, open, setOpen, add, setQty, remove, clear };
  }, [lines, open, add, setQty, remove, clear]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
