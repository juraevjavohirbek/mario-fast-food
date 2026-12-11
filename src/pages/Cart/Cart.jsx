import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import DeliveryOptions from "../../components/DeliveryOptions.jsx";
import ProductPhoto from "../../components/ProductPhoto.jsx";
import { menuProductsById } from "../../data/menuProducts.js";
import { changeOrderQuantity, clearOrderItems, selectOrderItems } from "../../store/orderSlice.js";
import { useLanguage } from "../../i18n/languageContext.js";
import "./Cart.css";

function CartLine({ item, product, portion, total }) {
  const { t, productText, portionText, formatPrice, formatNumber } = useLanguage();
  const dispatch = useDispatch();
  const { name } = productText(product);
  const portionLabel = portionText(portion);
  const itemName = portionLabel ? `${name}, ${portionLabel}` : name;

  function changeQuantity(adjustment) {
    dispatch(changeOrderQuantity({ productId: item.productId, portionId: item.portionId, adjustment }));
  }

  return (
    <li className="cart-line">
      <ProductPhoto className="cart-line-photo" product={product} />
      <div className="cart-line-details">
        <h2 className="cart-product-name">{name}</h2>
        {portionLabel && <p className="cart-product-portion">{portionLabel}</p>}
        <p className="cart-unit-price">{t("each", { price: formatPrice(portion.price) })}</p>
      </div>
      <div className="cart-line-actions">
        <strong className="cart-line-total">{formatPrice(total)}</strong>
        <div className="cart-quantity">
          <button
            className="customer-secondary-button cart-quantity-button"
            type="button"
            aria-label={t(item.quantity === 1 ? "remove" : "decrease", { name: itemName })}
            onClick={() => changeQuantity(-1)}
          >
            −
          </button>
          <span className="cart-quantity-value">{formatNumber(item.quantity)}</span>
          <button className="customer-secondary-button cart-quantity-button" type="button" aria-label={t("increase", { name: itemName })} onClick={() => changeQuantity(1)}>+</button>
        </div>
      </div>
    </li>
  );
}

export default function Cart() {
  const { t, formatPrice } = useLanguage();
  const dispatch = useDispatch();
  const items = useSelector(selectOrderItems);
  const heading = useRef(null);
  const confirmation = useRef(null);

  useEffect(() => {
    heading.current.focus();
    window.scrollTo(0, 0);
  }, []);

  const lines = items.map((item) => {
    const product = menuProductsById.get(item.productId);
    const portion = product.portions.find((option) => option.id === item.portionId);
    return { item, product, portion, total: item.quantity * portion.price };
  });
  const subtotal = lines.reduce((amount, line) => amount + line.total, 0);

  function finishOrder() {
    dispatch(clearOrderItems());
    heading.current.focus();
  }

  return (
    <section className="menu-page cart-page" aria-labelledby="cart-title">
      <header className="menu-heading">
        <h1 className="menu-title" id="cart-title" ref={heading} tabIndex={-1}>{t("yourCart")}</h1>
      </header>
      {items.length > 0 ? (
        <div className="cart-layout">
          <div className="cart-items">
            <ul className="cart-lines" aria-label={t("cartItems")}>
              {lines.map(({ item, product, portion, total }) => (
                <CartLine key={`${item.productId}-${item.portionId}`} item={item} product={product} portion={portion} total={total} />
              ))}
            </ul>
            <Link className="customer-primary-button cart-add-more" to="/menu">
              <span aria-hidden="true">+</span>
              {t("addMoreItems")}
            </Link>
            <label className="customer-field cart-promo-field">
              <span className="customer-field-label">{t("promoCode")}</span>
              <input className="customer-input cart-promo-input" name="promo-code" type="text" autoComplete="off" spellCheck={false} />
            </label>
          </div>
          <div className="cart-details">
            <p className="cart-subtotal" aria-live="polite">
              <span className="cart-subtotal-label">{t("subtotal")}</span>
              <strong className="cart-subtotal-value">{formatPrice(subtotal)}</strong>
            </p>
            <DeliveryOptions />
          </div>
          <button
            className="customer-primary-button cart-place-order"
            type="button"
            aria-haspopup="dialog"
            onClick={() => confirmation.current.showModal()}
          >
            {t("placeOrder")}
          </button>
          <dialog
            className="address-dialog cart-confirmation"
            ref={confirmation}
            aria-labelledby="cart-confirmation-title"
            aria-describedby="cart-confirmation-note"
            onClose={finishOrder}
          >
            <div className="cart-confirmation-content">
              <span className="cart-confirmation-icon" aria-hidden="true">✓</span>
              <h2 className="cart-confirmation-title" id="cart-confirmation-title">{t("orderSuccess")}</h2>
              <p className="cart-confirmation-note" id="cart-confirmation-note">{t("orderDemoConfirmation")}</p>
              <button className="customer-primary-button cart-confirmation-close" type="button" onClick={() => confirmation.current.close()}>
                {t("closeOrderConfirmation")}
              </button>
            </div>
          </dialog>
        </div>
      ) : (
        <p className="cart-empty" role="status">{t("emptyCart")}</p>
      )}
    </section>
  );
}
