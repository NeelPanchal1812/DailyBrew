"use client";
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Product } from "@/lib/data";
export type CartLine = { slug: string; name: string; price: number; qty: number };
type CartContext = { items: CartLine[]; count: number; subtotal: number; add: (p: Product, qty: number) => void; remove: (slug: string) => void; setQty: (slug: string, qty: number) => void; clear: () => void };
const CartCtx = createContext<CartContext>({ items: [], count: 0, subtotal: 0, add: () => {}, remove: () => {}, setQty: () => {}, clear: () => {} });
export const useCart = () => useContext(CartCtx);
export default function Providers({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const value = useMemo<CartContext>(() => ({
    items, count: items.reduce((n, x) => n + x.qty, 0), subtotal: items.reduce((n, x) => n + x.price * x.qty, 0),
    add: (p, qty) => setItems(old => old.some(x => x.slug === p.slug) ? old.map(x => x.slug === p.slug ? { ...x, qty: x.qty + qty } : x) : [...old, { slug: p.slug, name: p.name, price: p.price, qty }]),
    remove: slug => setItems(old => old.filter(x => x.slug !== slug)),
    setQty: (slug, qty) => setItems(old => old.map(x => x.slug === slug ? { ...x, qty: Math.max(1, qty) } : x)),
    clear: () => setItems([])
  }), [items]);
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}
