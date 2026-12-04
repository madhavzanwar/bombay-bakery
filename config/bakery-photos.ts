const photo = (name: string, subject: string) => ({
  src: `/assets/bakery/${name}.webp`,
  alt: `Illustrative photo of ${subject}`,
});

const blackForest = photo("black-forest", "a Black Forest cake");
const strawberry = photo("strawberry", "a strawberry cream cake");
const mango = photo("mango", "a fruit-topped cream cake");
const bakeryCounter = photo("bakery-counter", "a neighbourhood cake shop counter");
const pastries = photo("pastries", "chocolate and pineapple pastries");
const teaTime = photo("tea-time", "khari, biscuits and savoury puffs");

export const bakeryHeroPhotos = [bakeryCounter, blackForest, strawberry, mango];

const categoryPhotos: Record<string, typeof blackForest> = {
  "celebration-cakes": blackForest,
  "tea-time-favourites": teaTime,
  "quick-bites": teaTime,
  "pastries-custom-cakes": pastries,
};

const productPhotos: Record<string, typeof blackForest> = {
  "black-forest-cake": blackForest,
  "strawberry-cake": strawberry,
  "mango-cake": mango,
  "pineapple-cake": mango,
};

export function bakeryMenuPhoto(category: string | null | undefined, item?: string | null) {
  return (item ? productPhotos[item] : undefined) || (category ? categoryPhotos[category] : undefined);
}
