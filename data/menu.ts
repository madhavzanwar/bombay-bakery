import rawMenu from "@/research/menu.json";

export type MenuVariant = { label: string; price: number };
export type MenuItem = {
  name: string; slug: string; price: number; unit: string; variants: MenuVariant[];
  isVeg: boolean; isEggless: boolean; description: string; ingredients: string[];
  allergens: string[]; image: string; imageSource: string; isBestseller: boolean; verified: boolean;
};
export type MenuCategory = { name: string; slug: string; description: string; items: MenuItem[] };

export const categories = rawMenu.categories as MenuCategory[];
export const menuItems = categories.flatMap((category) =>
  category.items.map((item) => ({ ...item, category: category.slug, categoryName: category.name }))
);
export type CatalogItem = (typeof menuItems)[number];
export const bestsellers = menuItems.filter((item) => item.isBestseller).slice(0, 6);

export function getCategory(slug: string) { return categories.find((category) => category.slug === slug); }
export function getItem(categorySlug: string, itemSlug: string) { return menuItems.find((item) => item.category === categorySlug && item.slug === itemSlug); }
export function formatPrice(price: number) {
  if (!price) return "Price on request";
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);
}
