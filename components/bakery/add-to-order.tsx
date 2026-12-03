"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { useOrderStore } from "@/stores/order-store";
import type { CatalogItem } from "@/data/menu";
import { formatPrice } from "@/data/menu";

export function AddToOrder({ item, compact = false }: { item: CatalogItem; compact?: boolean }) {
  const [variantIndex, setVariantIndex] = useState(0);
  const [added, setAdded] = useState(false);
  const add = useOrderStore((state) => state.add);
  const variant = item.variants[variantIndex] || { label: item.unit, price: item.price };
  const handleAdd = () => {
    add({ slug: item.slug, category: item.category, name: item.name, variant: variant.label, unitPrice: variant.price });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };
  return (
    <div className={compact ? "flex items-center gap-2" : "grid gap-3"}>
      {item.variants.length > 1 && <label className="sr-only" htmlFor={`variant-${item.slug}`}>Choose size</label>}
      {item.variants.length > 1 && <select id={`variant-${item.slug}`} className="h-10 min-w-28 rounded-xl border border-border bg-card px-3 text-sm font-bold" value={variantIndex} onChange={(event) => setVariantIndex(Number(event.target.value))}>{item.variants.map((option, index) => <option key={option.label} value={index}>{option.label}{option.price ? ` · ${formatPrice(option.price)}` : ""}</option>)}</select>}
      <button type="button" onClick={handleAdd} className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-black text-primary-foreground transition hover:-translate-y-0.5 hover:bg-maroon focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" aria-label={`Add ${item.name} to order`}>{added ? <Check className="size-4" /> : <Plus className="size-4" />}{compact ? (added ? "Added" : "Add") : (added ? "Added to order" : item.price ? `Add · ${formatPrice(variant.price)}` : "Add to enquiry")}</button>
    </div>
  );
}

