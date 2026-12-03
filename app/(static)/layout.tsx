import { Navbar } from "@/components/layouts/navbar";
import { Footer } from "@/components/layouts/footer";
import { SITE } from "@/config/site";
import { MapPin, Phone } from "lucide-react";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: SITE.name,
    url: SITE.url,
    telephone: SITE.phone,
    address: { "@type": "PostalAddress", addressLocality: SITE.city, addressRegion: SITE.region, postalCode: SITE.postalCode, addressCountry: "IN" },
    servesCuisine: ["Bakery", "Desserts"],
    priceRange: "₹",
    hasMenu: `${SITE.url}/menu`,
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /><Navbar />{children}<Footer /><div className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-2 gap-2 rounded-2xl border border-border bg-card/95 p-2 shadow-2xl backdrop-blur md:hidden"><a href={`tel:${SITE.phone}`} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-black text-primary-foreground"><Phone className="size-4" />Call</a><a href={SITE.mapsUrl} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gold text-sm font-black text-maroon"><MapPin className="size-4" />Directions</a></div></>;
}
