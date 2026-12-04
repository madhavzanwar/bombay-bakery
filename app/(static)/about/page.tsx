import BakingProcess from "@/components/about/baking-process";
import { Categories } from "@/components/about/categories";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about New Bombay Bakery in Khamgaon and explore our bakery menu.",
};

export default function AboutPage() {
  return (
    <main>
      <BakingProcess />
      <Categories />
    </main>
  );
}
