import type { Metadata } from "next";
import "./globals.css";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | Bakery in Khamgaon`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  keywords: ["bakery in Khamgaon", "birthday cake Khamgaon", "cakes Khamgaon", "New Bombay Bakery", "eggless cake Khamgaon"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", title: SITE.name, description: SITE.description, siteName: SITE.name },
  twitter: { card: "summary_large_image", title: SITE.name, description: SITE.description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="antialiased">{children}</body></html>;
}

