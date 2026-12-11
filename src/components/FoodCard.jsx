import OrderButton from "./OrderButton.jsx";
import ProductPhoto from "./ProductPhoto.jsx";
import ProductPrice from "./ProductPrice.jsx";
import { useLanguage } from "../i18n/languageContext.js";

export default function FoodCard({ product }) {
  const { productText, portionText, formatNumber } = useLanguage();
  return (
    <article className="menu-product">
      <ProductPhoto product={product} />
      <div className="menu-product-content">
        <h3 className="menu-product-name">{productText(product).name}</h3>
        {product.portions.length > 1 ? (
          <dl className="menu-portion-prices">
            {product.portions.map((portion) => (
              <div className="menu-portion" key={portion.id}>
                <dt className="menu-portion-label">{portionText(portion)}</dt>
                <dd className="menu-portion-price">
                  {formatNumber(portion.price)} <span className="menu-price-currency">UZS</span>
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <ProductPrice
            price={product.price}
            originalPrice={product.originalPrice}
            promotionPrice={product.promotionPrice}
          />
        )}
        <OrderButton product={product} className="menu-order-button" labelKey="addToCart" />
      </div>
    </article>
  );
}
