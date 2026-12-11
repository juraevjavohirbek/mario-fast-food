import { featuredProducts } from "./featuredProducts.js";
import pizzaPhotos from "../assets/menu/pizza.png";
import burgerPhotos from "../assets/menu/burgers.png";
import lavashPhotos from "../assets/menu/lavash.png";
import shaurmaPhotos from "../assets/menu/shaurma-bread.png";
import wingPhotos from "../assets/menu/spicy-wings.png";
import cakePhotos from "../assets/menu/cakes.png";
import drinkBottlePhotos from "../assets/menu/drinks-bottles.png";
import drinkCanPhotos from "../assets/menu/drinks-cans.png";
import comboPhotos from "../assets/menu/extra-combos.png";

const categoryPhotos = {
  pizza: pizzaPhotos,
  burgers: burgerPhotos,
  lavash: lavashPhotos,
  shaurma: shaurmaPhotos,
  "spicy-wings": wingPhotos,
  cakes: cakePhotos,
};

const menuCategories = [
  { id: "pizza", label: "Pizzas", icon: "🍕", description: "Oven-baked pizzas with a golden crust." },
  { id: "burgers", label: "Burgers", icon: "🍔", description: "Grilled patties, toasted buns, and house sauces." },
  { id: "lavash", label: "Lavash", icon: "🌯", description: "Grilled flatbread wraps packed with meat and vegetables." },
  { id: "shaurma", label: "Shaurma", icon: "🥙", description: "Shaurma served in toasted half-flatbread pockets." },
  { id: "spicy-wings", label: "Spicy Wings", icon: "🌶️", description: "Crispy chicken wings tossed in your choice of sauce." },
  { id: "cakes", label: "Cakes", icon: "🍰", description: "Cake slices for dessert." },
  { id: "drinks", label: "Drinks", icon: "🥤", description: "Chilled bottles and cans." },
  { id: "promotions", label: "Promotions", icon: "✦", description: "Save with our featured combo deals." },
];

const productsByCategory = {
  pizza: [
    { id: "pepperoni-pizza", name: "Pepperoni Pizza", price: 69000, description: "Tomato sauce, mozzarella, and crisp pepperoni." },
    { id: "cheese-pizza", name: "Margherita Pizza", price: 59000, description: "Mozzarella and tomato on a golden crust." },
    { id: "chicken-pizza", name: "Grilled Chicken Pizza", price: 65000, description: "Grilled chicken, red onion, and mozzarella." },
    { id: "veggie-pizza", name: "Garden Veggie Pizza", price: 62000, description: "Bell peppers, mushrooms, olives, and mozzarella." },
  ],
  burgers: [
    { id: "classic-cheeseburger", name: "Classic Cheeseburger", price: 40000, description: "Beef patty, cheddar, pickles, and burger sauce." },
    { id: "double-cheeseburger", name: "Double Cheeseburger", price: 55000, description: "Two beef patties, two slices of cheddar, and caramelized onions." },
    { id: "crispy-chicken-burger", name: "Crispy Chicken Burger", price: 42000, description: "Breaded chicken, lettuce, and creamy house sauce." },
    { id: "bbq-smash-burger", name: "BBQ Smash Burger", price: 49000, description: "Smashed beef, crispy onions, cheddar, and smoky BBQ sauce." },
  ],
  lavash: [
    { id: "chicken-lavash", name: "Grilled Chicken Lavash", price: 38000, description: "Grilled chicken, tomato, cucumber, and garlic sauce." },
    { id: "beef-lavash", name: "Beef Lavash", price: 43000, description: "Seasoned beef, onions, fresh herbs, and house sauce." },
    { id: "cheesy-lavash", name: "Cheesy Chicken Lavash", price: 42000, description: "Chicken and melted cheese in toasted lavash." },
    { id: "spicy-lavash", name: "Spicy Chicken Lavash", price: 41000, description: "Chili chicken, pickled peppers, and crunchy cabbage." },
  ],
  shaurma: [
    { id: "chicken-shaurma", name: "Chicken Shaurma", price: 36000, ingredients: "Half-flatbread, grilled chicken, ketchup, and mayonnaise." },
    { id: "beef-shaurma", name: "Beef Shaurma", price: 42000, ingredients: "Half-flatbread, grilled beef, ketchup, and mayonnaise." },
    { id: "mixed-shaurma", name: "Mixed Shaurma", price: 47000, ingredients: "Half-flatbread, grilled chicken and beef, ketchup, and mayonnaise." },
    { id: "spicy-shaurma", name: "Spicy Chicken Shaurma", price: 39000, ingredients: "Half-flatbread, chili-seasoned chicken, ketchup, and mayonnaise." },
  ],
  "spicy-wings": [
    { id: "buffalo-wings", name: "Buffalo Wings", price: 42000, description: "Crispy wings in tangy cayenne sauce." },
    { id: "sweet-chili-wings", name: "Sweet Chili Wings", price: 42000, description: "Wings tossed with sweet chili and garlic." },
    { id: "hot-bbq-wings", name: "Hot BBQ Wings", price: 44000, description: "Crispy wings coated in smoky, spicy BBQ sauce." },
    { id: "wings-box", name: "Spicy Wings Box", price: 74000, description: "Buffalo wings with two dip cups to share." },
  ],
  cakes: [
    { id: "chocolate-cake", name: "Chocolate Fudge Cake", price: 28000, ingredients: "Chocolate sponge and chocolate fudge frosting." },
    { id: "strawberry-cake", name: "Strawberry Layer Cake", price: 29000, ingredients: "Vanilla sponge, strawberries, and whipped cream." },
    { id: "red-velvet-cake", name: "Red Velvet Cake", price: 32000, ingredients: "Red velvet sponge and cream cheese frosting." },
    { id: "blueberry-cheesecake", name: "Blueberry Cheesecake", price: 34000, ingredients: "Cream cheese filling, biscuit crust, and blueberries." },
  ],
  drinks: [
    ...["Coca-Cola", "Pepsi", "Fanta", "Sprite"].flatMap((name, imageTile) => [
      { id: `drink-${imageTile}-bottle`, drinkBrand: name, drinkType: "bottle", price: 13000, image: drinkBottlePhotos, imageTile },
      { id: `drink-${imageTile}-can`, drinkBrand: name, drinkType: "can", price: 11000, image: drinkCanPhotos, imageTile },
    ]),
  ],
  promotions: [
    ...featuredProducts,
    ...[
      { id: "margherita-pepperoni", name: "Margherita + Pepperoni", originalPrice: 128000, promotionPrice: 99000, ingredients: "One Margherita pizza and one pepperoni pizza." },
      { id: "lavash-1-plus-1", name: "1 + 1 Lavash", originalPrice: 76000, promotionPrice: 59000, ingredients: "Two grilled chicken lavash wraps." },
      { id: "double-burger-cola", name: "Double Burger + Canned Cola", originalPrice: 66000, promotionPrice: 55000, ingredients: "One double cheeseburger and one 330 ml can of cola." },
      { id: "burger-lavash-cola", name: "Burger + Lavash + Cola", originalPrice: 89000, promotionPrice: 73000, ingredients: "One cheeseburger, one grilled chicken lavash, and one 330 ml can of cola." },
    ].map((product, imageTile) => ({ ...product, image: comboPhotos, imageTile })),
  ],
};

const sizeTiers = [
  { id: "small", multiplier: 0.8 },
  { id: "regular", multiplier: 1 },
  { id: "large", multiplier: 1.3 },
];

const sizeLabels = {
  default: ["Small", "Regular", "Large"],
  pizza: ["25 cm", "30 cm", "35 cm"],
};

function getPortions(product, categoryId) {
  if (["burgers", "cakes", "drinks", "promotions"].includes(categoryId)) {
    return [{ id: "regular", price: product.promotionPrice ?? product.price }];
  }

  if (categoryId === "spicy-wings") {
    const regularCount = product.id === "wings-box" ? 12 : 6;

    return sizeTiers.map(({ id }, index) => {
      const count = regularCount * [2 / 3, 1, 4 / 3][index];
      return {
        id,
        label: `${count} pcs`,
        unit: "pieces",
        count,
        price: Math.round(product.price * count / regularCount / 1000) * 1000,
      };
    });
  }

  const labels = sizeLabels[categoryId] ?? sizeLabels.default;
  return sizeTiers.map(({ id, multiplier }, index) => ({
    id,
    label: labels[index],
    ...(categoryId === "pizza" ? { unit: "centimeters", count: [25, 30, 35][index] } : {}),
    price: Math.round(product.price * multiplier / 1000) * 1000,
  }));
}

export const menuSections = menuCategories.map((category) => ({
  ...category,
  products: productsByCategory[category.id].map((product, index) => ({
    ...product,
    image: product.image ?? categoryPhotos[category.id],
    imageTile: product.image ? product.imageTile : index,
    portions: getPortions(product, category.id),
  })),
}));

export const promotionProducts = menuSections.find((section) => section.id === "promotions").products;

export const menuProductsById = new Map(
  menuSections.flatMap((section) => section.products).map((product) => [product.id, product]),
);
