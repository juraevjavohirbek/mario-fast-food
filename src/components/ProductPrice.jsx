import { useLanguage } from "../i18n/languageContext.js";

export default function ProductPrice({ price, originalPrice, promotionPrice }) {
  const { t, formatPrice } = useLanguage();
  if (promotionPrice == null) {
    return <strong className="product-promotion-price">{formatPrice(price)}</strong>;
  }

  return (
    <div className="product-prices">
      <span className="product-original-price">
        {t("was")} <del>{formatPrice(originalPrice)}</del>
      </span>
      <strong className="product-promotion-price">
        {t("now")} {formatPrice(promotionPrice)}
      </strong>
    </div>
  );
}
