import type { Metadata } from "next";
import { Libre_Baskerville, Lora } from "next/font/google";
import "./globals.css";
import { SITE } from "@/config/site";

const sans = Libre_Baskerville({ variable: "--font-sans", weight: ["400", "700"], subsets: ["latin"] });
const serif = Lora({ variable: "--font-serif", weight: ["500", "600", "700"], subsets: ["latin"] });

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
  return <html lang="en"><body className={`${sans.variable} ${serif.variable} antialiased`}>{children}</body></html>;
}

