export const SITE = {
  name: "New Bombay Bakery",
  shortName: "NBB",
  tagline: "Khamgaon’s everyday bakery, made for every celebration.",
  description: "Celebration cakes, fresh breads, khari, biscuits and bakery favourites in Khamgaon, Maharashtra.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  locale: "en-IN",
  currency: "INR",
  city: "Khamgaon",
  region: "Maharashtra",
  postalCode: "444303",
  address: "Nandura Road / Civil Line Road, near Hotel Devendra, Khamgaon, Maharashtra 444303",
  addressVerified: false,
  phone: "+919850300280",
  phoneDisplay: "+91 98503 00280",
  whatsapp: "919850300280",
  whatsappVerified: false,
  email: "",
  hours: "Please call to confirm today’s hours",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=New+Bombay+Bakery+Nandura+Road+Khamgaon",
  mapsEmbed: "https://www.google.com/maps?q=New%20Bombay%20Bakery%20Nandura%20Road%20Khamgaon&output=embed",
  zomatoUrl: "https://www.zomato.com/khamgaon/new-bombay-bakery-khamgaon-locality/order",
  delivery: "Takeaway and local delivery are listed publicly; please call to confirm availability and charges.",
  socials: { instagram: "", facebook: "" },
} as const;

export const SITE_CONFIG = { URL: SITE.url };

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our bakery" },
  { href: "/contact", label: "Visit us" },
] as const;
