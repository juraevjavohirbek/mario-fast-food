import { Link } from "react-router-dom";
import ProductPhoto from "./ProductPhoto.jsx";
import { useLanguage } from "../i18n/languageContext.js";

export default function CategoryNavigation({ categories, activeCategory }) {
  const { t, categoryText } = useLanguage();
  return (
    <nav className="menu-categories" aria-label={t("categories")}>
      {categories.map((category) => (
        <Link
          key={category.id}
          className="menu-category-link"
          to={category.id === "all" ? "/menu" : `?category=${category.id}`}
          aria-current={activeCategory === category.id ? "page" : undefined}
        >
          <ProductPhoto className="menu-category-photo" product={category.photo} />
          <span className="menu-category-label">{category.id === "all" ? t("all") : categoryText(category).label}</span>
        </Link>
      ))}
    </nav>
  );
}
