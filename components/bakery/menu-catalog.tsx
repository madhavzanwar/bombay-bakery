"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { categories, menuItems } from "@/data/menu";
import { MenuCard } from "./menu-card";
import { cn } from "@/lib/utils";

export function MenuCatalog() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("all");
  const items = useMemo(() => menuItems.filter((item) => (active === "all" || item.category === active) && `${item.name} ${item.description}`.toLowerCase().includes(query.toLowerCase())), [active, query]);
  return (
    <>
      <div className="sticky top-20 z-30 border-y border-border bg-background/95 py-4 backdrop-blur"><div className="container flex flex-col gap-4 lg:flex-row lg:items-center"><label className="relative block lg:w-80"><Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><span className="sr-only">Search menu</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search cakes, khari, bread…" className="h-11 w-full rounded-xl border border-border bg-card pl-11 pr-4 text-sm outline-none focus:border-primary" /></label><div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by category"><button onClick={() => setActive("all")} className={cn("shrink-0 rounded-full border px-4 py-2 text-xs font-black", active === "all" ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card")}>All</button>{categories.map((category) => <button key={category.slug} onClick={() => setActive(category.slug)} className={cn("shrink-0 rounded-full border px-4 py-2 text-xs font-black", active === category.slug ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card")}>{category.name}</button>)}</div></div></div>
      <div className="container py-10"><p className="mb-6 text-sm text-muted-foreground"><strong className="text-foreground">{items.length}</strong> items found</p>{items.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map((item) => <MenuCard key={`${item.category}-${item.slug}`} item={item} />)}</div> : <div className="rounded-3xl border border-dashed border-border p-14 text-center"><h2 className="font-serif text-2xl font-bold">No menu items found</h2><p className="mt-2 text-sm text-muted-foreground">Try a different search or category.</p></div>}</div>
    </>
  );
}
