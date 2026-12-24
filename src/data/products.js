export const groups = {
  "Green Patravali": [
    "Green Khacha Patravali",
    "Green Plain",
    "2 Color Green Patravali",
    "2 Color Green Plain Patravali",
    "Green Brown Patravali",
  ],
  "Paper Plates & Dishes": [
    "0 No Duplex",
    "0 No Brown",
    "0 No SW Plate",
    "5 No Paper Dish Small",
    "4 No Paper Dish Big",
    "Biryani Plates Silver White 0 No",
  ],
  "Silver Patravali": [
    "Silver Khacha",
    "Silver Plain",
    "Silver Khacha 180",
  ],
  "Bowls & Drona": ["Drona"],
  "Cups & Glasses": ["Glass", "Tea Cup 65ml", "Tea Cup 80ml"],
};
export const categories = Object.keys(groups);
const covers = [
  "green-divided",
  "small-dish",
  "silver-divided",
  "drona-top",
  "cups",
];
const examples = {
  "Green Plain": "green-plain",
  "2 Color Green Patravali": "leaf-divided",
  "2 Color Green Plain Patravali": "leaf-plain",
  "0 No Brown": "brown-dish",
  "4 No Paper Dish Big": "large-dish",
  "0 No SW Plate": "silver-round",
  "Biryani Plates Silver White 0 No": "silver-round",
  "Silver Plain": "silver-round",
};
export const photo = (i, name) =>
  "/images/products/" + (examples[name] ?? covers[i]) + ".webp";
export const products = categories.flatMap((category, i) =>
  groups[category].map((name) => ({
    name,
    category,
    image: photo(i, name),
  })),
);
