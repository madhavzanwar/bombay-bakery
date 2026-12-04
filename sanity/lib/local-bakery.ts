import { evaluate, parse } from "groq-js";
import menu from "@/research/menu.json";

const phone = "+919850300280";
const reference = (_ref: string) => ({ _type: "reference", _ref });
const slug = (current: string) => ({ _type: "slug", current });

const categories = menu.categories.map((category) => ({
  _type: "menuCategory",
  _id: category.slug,
  title: category.name,
  slug: slug(category.slug),
  description: category.description,
}));

const items = menu.categories.flatMap((category) =>
  category.items.map((item) => ({
      _type: "menuItem",
      _id: item.slug,
      name: item.unit === "500 g" ? `${item.name} (500 g)` : item.name,
      slug: slug(item.slug),
      description: item.unit === "500 g" ? `${item.description} Call to enquire about 1 kg cakes.` : item.description,
      price: item.price > 0 ? item.price : null,
      isAvailable: true,
      isCombo: false,
      categories: [reference(category.slug)],
  }))
);

const dataset = [
  {
    _id: "site-config",
    _type: "siteConfig",
    title: "New Bombay Bakery",
    description: "Celebration cakes, pastries and bakery favourites in Khamgaon, Maharashtra.",
    phoneNumbers: [{ number: phone, label: "Primary" }],
    address: {
      street: "Nandura Road, near Hotel Devendra",
      city: "Khamgaon",
      state: "Maharashtra",
      postalCode: "444303",
      country: "India",
    },
    enableMenuPageGridView: true,
    featuredMenuItems: items.filter(({ price }) => price !== null).map(({ _id }) => reference(_id)),
    menuCategories: categories.map(({ _id }) => reference(_id)),
    freeShippingThreshold: 0,
    shippingCost: 0,
    bulkDiscountPercentage: 0,
  },
  ...categories,
  ...items,
  {
    _id: "faqs",
    _type: "faqs",
    faqItems: [
      { _key: "menu", question: "What else is available?", answer: "Call for today's selection of pastries, biscuits, khari and cream rolls." },
      { _key: "custom", question: "Can I order a custom cake?", answer: "Call +91 98503 00280 to discuss the flavour, size, design and pickup date." },
      { _key: "hours", question: "When can I visit?", answer: "Call to confirm today's hours before visiting Nandura Road, Khamgaon." },
    ],
  },
];

export async function fetchLocalBakery<T>(query: string, params: Record<string, unknown>): Promise<T> {
  const expression = parse(query, { params });
  const result = await evaluate(expression, { dataset, params });
  return (await result.get()) as T;
}
