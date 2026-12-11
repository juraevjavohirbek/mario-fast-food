import { useDispatch } from "react-redux";
import { openOrderItem } from "../store/orderSlice.js";
import { useLanguage } from "../i18n/languageContext.js";

export default function OrderButton({ product, className, labelKey = "order" }) {
  const dispatch = useDispatch();
  const { t, productText } = useLanguage();
  const label = t(labelKey);
  return (
    <button
      type="button"
      className={className}
      onClick={() => dispatch(openOrderItem(product.id))}
      aria-label={`${label}: ${productText(product).name}`}
      aria-haspopup="dialog"
    >
      {label} <span aria-hidden="true">→</span>
    </button>
  );
}
