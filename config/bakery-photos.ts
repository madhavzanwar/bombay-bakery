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

const productSubjects: Record<string, string> = {
  "black-forest-cake": "a Black Forest cake with cherries and chocolate shavings",
  "pineapple-cake": "a pineapple cream cake with pineapple pieces",
  "strawberry-cake": "a strawberry cream cake topped with sliced strawberries",
  "mango-cake": "a mango cream cake with mango glaze and mango pieces",
  "blueberry-cake": "a blueberry cream cake with blueberry compote",
  "chocolate-truffle-cake": "a chocolate truffle cake with dark chocolate ganache",
  "butterscotch-cake": "a butterscotch cake with caramel cream and praline",
  "red-velvet-cake": "a sliced red velvet cake with cream cheese frosting",
  "jeera-khari": "layered khari pastry sticks topped with cumin seeds",
  "classic-khari": "plain golden khari biscuits with flaky layers",
  nankhatai: "round nankhatai shortbread biscuits",
  "jeera-biscuits": "flat savoury biscuits dotted with cumin seeds",
  "coconut-biscuits": "golden coconut biscuits with coconut flakes",
  "veg-puff": "a vegetable puff with potato, peas and carrot filling",
  "paneer-puff": "a flaky paneer puff with paneer filling",
  "cream-roll": "flaky bakery rolls filled with vanilla cream",
  dilpasand: "a sliced dilpasand pastry filled with coconut and tutti-frutti",
  "chocolate-pastry": "a single slice of chocolate layer pastry",
  "pineapple-pastry": "a single slice of pineapple cream pastry",
  "personalised-birthday-cake": "a pastel birthday cake with candles",
};

export function bakeryMenuPhoto(category: string | null | undefined, item?: string | null) {
  if (item && Object.hasOwn(productSubjects, item)) {
    return photo(`menu/${item}`, productSubjects[item]);
  }

  return category ? categoryPhotos[category] : undefined;
}
