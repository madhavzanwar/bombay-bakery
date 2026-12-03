import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/data/menu";
import { MenuCard } from "@/components/bakery/menu-card";

export function generateStaticParams() { return categories.map((category) => ({ category: category.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> { const { category } = await params; const data = getCategory(category); return data ? { title: data.name, description: data.description } : {}; }
export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) { const { category } = await params; const data = getCategory(category); if (!data) notFound(); const items = data.items.map((item) => ({ ...item, category: data.slug, categoryName: data.name })); return <main className="section-pad container"><div className="max-w-2xl"><p className="eyebrow">Bakery menu</p><h1 className="mt-4 display-title">{data.name}</h1><p className="mt-5 leading-7 text-muted-foreground">{data.description}</p></div><div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map((item) => <MenuCard key={item.slug} item={item} />)}</div></main>; }

