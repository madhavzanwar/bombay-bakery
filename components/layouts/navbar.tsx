"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/logo";
import { SITE, navItems } from "@/config/site";
import { useOrderStore } from "@/stores/order-store";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const count = useOrderStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/92 backdrop-blur-xl">
      <div className="container flex h-20 items-center justify-between gap-6">
        <Logo />
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={cn("relative py-2 text-sm font-bold transition-colors hover:text-primary", pathname === item.href ? "text-primary after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-primary" : "text-muted-foreground")}>{item.label}</Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <a href={`tel:${SITE.phone}`} className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-bold hover:border-primary"><Phone className="size-4" /> Call bakery</a>
          <Link href="/cart" className="relative grid size-10 place-items-center rounded-full bg-primary text-primary-foreground" aria-label={`Cart with ${mounted ? count : 0} items`}><ShoppingBag className="size-4" />{mounted && count > 0 && <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-gold text-[0.65rem] font-black text-maroon">{count}</span>}</Link>
        </div>
        <button className="grid size-10 place-items-center rounded-full border border-border md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && <div className="border-t border-border bg-card p-4 md:hidden"><nav className="container grid gap-2">{navItems.map((item) => <Link key={item.href} href={item.href} className="rounded-xl px-4 py-3 font-bold hover:bg-muted">{item.label}</Link>)}<Link href="/cart" className="rounded-xl bg-primary px-4 py-3 font-bold text-primary-foreground">View order · {mounted ? count : 0}</Link></nav></div>}
    </header>
  );
}

export default Navbar;

