import FoodCard from "../../components/FoodCard.jsx";
import { promotionProducts } from "../../data/menuProducts.js";
import { useLanguage } from "../../i18n/languageContext.js";
import "../Menu/Menu.css";

export default function Promotions() {
  const { t } = useLanguage();
  return (
    <section className="menu-page" aria-labelledby="promotions-title">
      <header className="menu-heading">
        <h1 className="menu-title" id="promotions-title">{t("promotions")}</h1>
      </header>
      <section className="menu-section menu-promotions" aria-labelledby="combo-deals-title">
        <h2 className="menu-section-title" id="combo-deals-title">{t("comboDeals")}</h2>
        <div className="menu-product-grid">
          {promotionProducts.map((product) => <FoodCard key={product.id} product={product} />)}
        </div>
      </section>
    </section>
  );
}
