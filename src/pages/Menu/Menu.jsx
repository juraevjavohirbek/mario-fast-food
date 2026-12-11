import { useSearchParams } from "react-router-dom";
import CategoryNavigation from "../../components/CategoryNavigation.jsx";
import FoodCard from "../../components/FoodCard.jsx";
import ProductPhoto from "../../components/ProductPhoto.jsx";
import { featuredProducts } from "../../data/featuredProducts.js";
import { useLanguage } from "../../i18n/languageContext.js";
import { menuSections } from "../../data/menuProducts.js";
import "./Menu.css";

const catalogSections = menuSections.filter((section) => section.id !== "promotions");
const categories = [
  { id: "all", label: "All", photo: featuredProducts[0] },
  ...catalogSections.map((section) => ({ id: section.id, label: section.label, photo: section.products[0] })),
];

export default function Menu() {
  const { t, categoryText } = useLanguage();
  const [searchParams] = useSearchParams();
  const selectedProduct = searchParams.get("product");
  const requestedCategory = searchParams.get("category");
  const selectedProductSection = catalogSections.find((section) =>
    section.products.some((product) => product.id === selectedProduct),
  );
  const activeCategory = categories.some((category) => category.id === requestedCategory)
    ? requestedCategory
    : selectedProductSection?.id ?? "all";
  const visibleSections = activeCategory === "all"
    ? catalogSections
    : catalogSections.filter((section) => section.id === activeCategory);

  return (
    <section className="menu-page" aria-labelledby="menu-title">
      <header className="menu-heading menu-heading-centered">
        <h1 className="menu-title" id="menu-title">{t("menu")}</h1>
      </header>

      <CategoryNavigation categories={categories} activeCategory={activeCategory} />

      {visibleSections.map((section) => (
        <section
          key={section.id}
          className="menu-section"
          aria-labelledby={`menu-section-${section.id}`}
        >
          <div className="menu-section-heading">
            <ProductPhoto className="menu-section-photo" product={section.products[0]} />
            <div className="menu-section-intro">
              <h2 className="menu-section-title" id={`menu-section-${section.id}`}>
                {categoryText(section).label}
              </h2>
              <p className="menu-section-description">{categoryText(section).description}</p>
            </div>
          </div>
          <div className="menu-product-grid">
            {section.products.map((product) => (
              <FoodCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      ))}
    </section>
  );
}
