import pizzaTrioImage from "../assets/combos/pizza-trio.png";
import burgerDuoImage from "../assets/combos/burger-duo.png";
import crispyChickenImage from "../assets/combos/crispy-chicken-combo.png";
import lavashImage from "../assets/combos/lavash-combo.png";

export const featuredProducts = [
  {
    id: "pizza-trio",
    name: "Pizza Trio",
    description: "Pepperoni, classic cheese, and grilled chicken pizzas. Three favorites in one deal.",
    image: pizzaTrioImage,
    originalPrice: 189000,
    promotionPrice: 149000,
    accent: "yellow",
    icon: "✦",
  },
  {
    id: "burger-duo",
    name: "Burger Duo & Cola",
    description: "A classic cheeseburger, a double cheeseburger, and an ice-cold cola.",
    image: burgerDuoImage,
    originalPrice: 109000,
    promotionPrice: 89000,
    accent: "green",
    icon: "★",
  },
  {
    id: "crispy-chicken-combo",
    name: "Crispy Chicken Combo",
    description: "Golden chicken tenders, hot fries, and a side of dipping sauce.",
    image: crispyChickenImage,
    originalPrice: 79000,
    promotionPrice: 59000,
    accent: "blue",
    icon: "✺",
  },
  {
    id: "lavash-combo",
    name: "Lavash Combo",
    description: "Two grilled chicken lavash wraps and fries to share.",
    image: lavashImage,
    originalPrice: 99000,
    promotionPrice: 79000,
    accent: "yellow",
    icon: "✦",
  },
];
