import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const menu = JSON.parse(fs.readFileSync(path.join(root, "research/menu.json"), "utf8"));
const docs = [];
for (const category of menu.categories) {
  docs.push({ _id: `category-${category.slug}`, _type: "menuCategory", title: category.name, slug: { _type: "slug", current: category.slug }, description: category.description });
  for (const item of category.items) {
    docs.push({ _id: `item-${category.slug}-${item.slug}`, _type: "menuItem", name: item.name, slug: { _type: "slug", current: item.slug }, description: item.description, price: item.price, unit: item.unit, variants: item.variants.map((variant, index) => ({ _key: `variant-${index}`, _type: "object", ...variant })), isVeg: item.isVeg, isEggless: item.isEggless, isBestseller: item.isBestseller, verified: item.verified, isAvailable: true, allergens: item.allergens, categories: [{ _key: category.slug, _type: "reference", _ref: `category-${category.slug}` }] });
  }
}
docs.push({ _id: "site-config", _type: "siteConfig", title: "New Bombay Bakery", description: "Celebration cakes, fresh breads, khari, biscuits and bakery favourites in Khamgaon, Maharashtra." });
fs.mkdirSync(path.join(root, "sanity/seed"), { recursive: true });
fs.writeFileSync(path.join(root, "sanity/seed/seed.ndjson"), docs.map((doc) => JSON.stringify(doc)).join("\n") + "\n");
console.log(`Wrote ${docs.length} Sanity documents.`);
