import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { menuProductsById } from "../data/menuProducts.js";
import { addOrderItem, closeOrderItem, selectActiveProductId } from "../store/orderSlice.js";
import { useLanguage } from "../i18n/languageContext.js";
import ProductPhoto from "./ProductPhoto.jsx";
import ProductPrice from "./ProductPrice.jsx";
import "./OrderModal.css";

function ProductOrderDialog({ product }) {
  const { t, productText, portionText, formatPrice } = useLanguage();
  const { name, description } = productText(product);
  const dialogRef = useRef(null);
  const dispatch = useDispatch();
  const [portionId, setPortionId] = useState("regular");

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  function close() {
    dispatch(closeOrderItem());
  }

  function addProduct() {
    dispatch(addOrderItem({ productId: product.id, portionId }));
    close();
  }

  return (
    <dialog
      className="order-modal"
      ref={dialogRef}
      aria-labelledby="order-product-title"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
    >
      <div className="order-modal-content">
        <div className="order-modal-header">
          <h2 className="order-product-title" id="order-product-title">{name}</h2>
          <button className="order-close-button" type="button" aria-label={t("closeDetails")} onClick={close}>×</button>
        </div>
        <ProductPhoto product={product} className="order-product-photo" />
        <div className="order-ingredients">
          <h3 className="order-section-title">{t("ingredients")}</h3>
          <p className="order-ingredients-description">{description || t("noIngredients")}</p>
        </div>
        {product.portions.length > 1 ? (
          <fieldset className="order-portions">
            <legend className="order-section-title">{t("sizeAndPrice")}</legend>
            <div className="order-portion-grid">
              {product.portions.map((portion) => (
                <label key={portion.id} className="order-portion-choice">
                  <input className="order-portion-radio" type="radio" name="portion" value={portion.id} checked={portionId === portion.id} onChange={() => setPortionId(portion.id)} />
                  <span className="order-portion-label">{portionText(portion)}</span>
                  <strong className="order-portion-value">{formatPrice(portion.price)}</strong>
                </label>
              ))}
            </div>
          </fieldset>
        ) : (
          <ProductPrice price={product.price} originalPrice={product.originalPrice} promotionPrice={product.promotionPrice} />
        )}
        <button className="customer-primary-button order-add-button" type="button" onClick={addProduct}>{t("add")}</button>
      </div>
    </dialog>
  );
}

export default function OrderModal() {
  const productId = useSelector(selectActiveProductId);
  const product = menuProductsById.get(productId);
  return product ? <ProductOrderDialog key={productId} product={product} /> : null;
}
