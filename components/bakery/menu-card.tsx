import Link from "next/link";
import { ProductArt } from "./product-art";
import { AddToOrder } from "./add-to-order";
import { formatPrice, type CatalogItem } from "@/data/menu";

export function MenuCard({ item }: { item: CatalogItem }) {
  return (
    <article className="paper-card group overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(83,20,25,0.12)]">
      <Link href={`/menu/${item.category}/${item.slug}`}><ProductArt name={item.name} category={item.categoryName} className="transition duration-500 group-hover:scale-[1.02]" /></Link>
      <div className="p-5">
        <div className="mb-3 flex flex-wrap gap-2">{item.isBestseller && <span className="rounded-full bg-gold/25 px-2.5 py-1 text-[0.66rem] font-black uppercase tracking-wider text-maroon">Bestseller</span>}<span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[0.66rem] font-black uppercase tracking-wider text-emerald-800"><span className="size-2 rounded-full bg-emerald-600" />Veg item</span></div>
        <Link href={`/menu/${item.category}/${item.slug}`} className="font-serif text-xl font-bold hover:text-primary">{item.name}</Link>
        <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-muted-foreground">{item.description}</p>
        <div className="mt-5 flex items-end justify-between gap-3"><div><p className="text-sm font-black text-primary">{formatPrice(item.price)}</p><p className="mt-0.5 text-xs text-muted-foreground">{item.unit}</p></div><AddToOrder item={item} compact /></div>
      </div>
    </article>
  );
}
