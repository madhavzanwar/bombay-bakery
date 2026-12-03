"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type OrderLine = { id: string; slug: string; category: string; name: string; variant: string; unitPrice: number; quantity: number };
type OrderState = {
  items: OrderLine[];
  add: (item: Omit<OrderLine, "id" | "quantity">) => void;
  increment: (id: string) => void; decrement: (id: string) => void; remove: (id: string) => void; clear: () => void;
};

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      items: [],
      add: (item) => set((state) => {
        const id = `${item.slug}:${item.variant}`;
        const existing = state.items.find((line) => line.id === id);
        if (existing) return { items: state.items.map((line) => line.id === id ? { ...line, quantity: line.quantity + 1 } : line) };
        return { items: [...state.items, { ...item, id, quantity: 1 }] };
      }),
      increment: (id) => set((state) => ({ items: state.items.map((line) => line.id === id ? { ...line, quantity: line.quantity + 1 } : line) })),
      decrement: (id) => set((state) => ({ items: state.items.flatMap((line) => line.id !== id ? [line] : line.quantity > 1 ? [{ ...line, quantity: line.quantity - 1 }] : []) })),
      remove: (id) => set((state) => ({ items: state.items.filter((line) => line.id !== id) })),
      clear: () => set({ items: [] }),
    }),
    { name: "new-bombay-bakery-order" }
  )
);
