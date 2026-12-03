import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/menu";
import { ProductArt } from "@/components/bakery/product-art";

export const metadata: Metadata = { title: "Menu categories" };
export default function CategoriesPage() { return <main className="section-pad container"><div className="max-w-2xl"><p className="eyebrow">Browse by craving</p><h1 className="mt-4 display-title">Menu categories</h1></div><div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{categories.map((category) => <Link key={category.slug} href={`/menu/${category.slug}`} className="paper-card group overflow-hidden"><ProductArt name={category.name} category={`${category.items.length} items`} /><div className="p-6"><h2 className="font-serif text-2xl font-bold group-hover:text-primary">{category.name}</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">{category.description}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-primary">View category <ArrowRight className="size-4" /></span></div></Link>)}</div></main>; }

