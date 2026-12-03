import Link from "next/link";
import { Clock3, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { SITE, navItems } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-24 bg-maroon text-cream">
      <div className="container grid gap-12 py-14 md:grid-cols-[1.25fr_0.75fr_1fr]">
        <div><Logo className="[&_span]:text-cream" /><p className="mt-5 max-w-md text-sm leading-7 text-cream/70">{SITE.description} Call before visiting to confirm current availability, pricing and opening hours.</p></div>
        <div><h2 className="font-serif text-lg font-bold">Explore</h2><div className="mt-5 grid gap-3 text-sm text-cream/75">{navItems.slice(1).map((item) => <Link key={item.href} href={item.href} className="hover:text-gold">{item.label}</Link>)}<Link href="/legals" className="hover:text-gold">Policies</Link></div></div>
        <div><h2 className="font-serif text-lg font-bold">Visit & order</h2><div className="mt-5 grid gap-4 text-sm text-cream/75"><a href={`tel:${SITE.phone}`} className="flex gap-3 hover:text-gold"><Phone className="mt-0.5 size-4 shrink-0" />{SITE.phoneDisplay}</a><a href={SITE.mapsUrl} className="flex gap-3 hover:text-gold"><MapPin className="mt-0.5 size-4 shrink-0" />{SITE.address}</a><p className="flex gap-3"><Clock3 className="mt-0.5 size-4 shrink-0" />{SITE.hours}</p></div></div>
      </div>
      <div className="border-t border-cream/10"><div className="container flex flex-col justify-between gap-3 py-5 text-xs text-cream/55 sm:flex-row"><p>© {new Date().getFullYear()} New Bombay Bakery. All rights reserved.</p><p>Local bakery in Khamgaon, Maharashtra.</p></div></div>
    </footer>
  );
}

export default Footer;
