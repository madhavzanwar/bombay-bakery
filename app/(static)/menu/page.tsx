import type { Metadata } from "next";
import { MenuCatalog } from "@/components/bakery/menu-catalog";

export const metadata: Metadata = { title: "Menu", description: "Browse celebration cakes, khari, biscuits, breads, pastries and bakery favourites in Khamgaon." };
export default function MenuPage() { return <main><section className="container pb-12 pt-16 text-center sm:pt-20"><p className="eyebrow">Fresh choices, familiar flavours</p><h1 className="mt-4 display-title">The bakery menu</h1><p className="mx-auto mt-5 max-w-2xl text-muted-foreground">Five cake prices are sourced from a public Khamgaon listing. All other prices are clearly marked for confirmation.</p></section><MenuCatalog /></main>; }

