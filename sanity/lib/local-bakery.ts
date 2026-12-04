import { evaluate, parse } from "groq-js";

const categoryId = "celebration-cakes";
const phone = "+919850300280";
const reference = (_ref: string) => ({ _type: "reference", _ref });
const slug = (current: string) => ({ _type: "slug", current });

// Public Khamgaon menu: https://magicpin.in/Khamgaon/Khamgaon/Restaurant/New-Bombay-Bakery/store/400082
const cakes = ["Strawberry", "Mango", "Pineapple", "Blueberry", "Black Forest"].map(
  (flavour) => {
    const itemSlug = `${flavour.toLowerCase().replaceAll(" ", "-")}-cake`;
    return {
      _type: "menuItem",
      _id: itemSlug,
      name: `${flavour} Cake (500 g)`,
      slug: slug(itemSlug),
      description: `A 500 g ${flavour.toLowerCase()} cake. Call the bakery to confirm availability and today's price.`,
      price: 320,
      isAvailable: true,
      isCombo: false,
      categories: [reference(categoryId)],
    };
  }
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
    featuredMenuItems: cakes.map(({ _id }) => reference(_id)),
    menuCategories: [reference(categoryId)],
    freeShippingThreshold: 0,
    shippingCost: 0,
    bulkDiscountPercentage: 0,
  },
  {
    _id: categoryId,
    _type: "menuCategory",
    title: "Celebration Cakes",
    slug: slug(categoryId),
    description: "500 g cakes for birthdays and celebrations.",
  },
  ...cakes,
  {
    _id: "faqs",
    _type: "faqs",
    faqItems: [
      { _key: "menu", question: "What else is available?", answer: "Call for today's selection of pastries, breads, biscuits, toast, khari and cream rolls." },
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
