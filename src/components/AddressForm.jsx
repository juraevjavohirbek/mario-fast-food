import { lazy, Suspense, useState } from "react";
import { nanoid } from "@reduxjs/toolkit";
import { useLanguage } from "../i18n/languageContext.js";
import "./AddressForm.css";

const DeliveryMapDialog = lazy(() => import("./DeliveryMapDialog.jsx"));

export default function AddressForm({ onSave, onCancel }) {
  const { t } = useLanguage();
  const [hasError, setHasError] = useState(false);
  const [address, setAddress] = useState("");
  const [location, setLocation] = useState(null);
  const [showMap, setShowMap] = useState(false);
  const [addressNotFound, setAddressNotFound] = useState(false);

  function submitAddress(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const address = formData.get("address").trim();
    const phone = formData.get("phone").trim();
    if (!address || !phone) {
      setHasError(true);
      return;
    }

    onSave({ id: nanoid(), address, phone, location });
  }

  function applyMapLocation(pin, mapAddress) {
    setLocation(pin);
    if (mapAddress) {
      setAddress(mapAddress);
      setHasError(false);
    }
    setAddressNotFound(!mapAddress);
    setShowMap(false);
  }

  return (
    <form className="address-form" onSubmit={submitAddress}>
      <div className="address-input-row">
        <label className="customer-field">
          <span className="customer-field-label">{t("address")}</span>
          <input
            className="customer-input"
            name="address"
            autoComplete="street-address"
            maxLength={250}
            value={address}
            onChange={(event) => {
              setAddress(event.target.value);
              setAddressNotFound(false);
            }}
            required
          />
        </label>
        <button className="address-map-icon-button" type="button" aria-label={t("openDeliveryMap")} title={t("openDeliveryMap")} aria-haspopup="dialog" onClick={() => setShowMap(true)}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m2 6 6-2 8 2 6-2v14l-6 2-8-2-6 2z" fill="#ffcf39" />
            <path d="M8 4v14l-6 2V6zm8 2 6-2v14l-6 2z" fill="#53b879" />
            <path d="M17 8c0 3.2-5 7.5-5 7.5S7 11.2 7 8a5 5 0 0 1 10 0Z" fill="#c91831" stroke="#fff" strokeWidth="1.2" />
            <circle cx="12" cy="8" r="1.6" fill="#fff" />
          </svg>
        </button>
      </div>
      {addressNotFound && <p className="address-map-note" role="status">{t("deliveryAddressNotFound")}</p>}
      <label className="customer-field">
        <span className="customer-field-label">{t("phoneNumber")}</span>
        <input className="customer-input" type="tel" name="phone" autoComplete="tel" pattern=".*[0-9].*" maxLength={30} required />
      </label>
      {hasError && <p className="address-form-error" role="alert">{t("addressRequired")}</p>}
      <div className="customer-form-actions">
        <button className="customer-primary-button" type="submit">{t("add")}</button>
        <button className="customer-secondary-button" type="button" onClick={onCancel}>{t("cancel")}</button>
      </div>
      {showMap && (
        <Suspense fallback={<p className="address-map-note" role="status">{t("loadingDeliveryMap")}</p>}>
          <DeliveryMapDialog location={location} onConfirm={applyMapLocation} onClose={() => setShowMap(false)} />
        </Suspense>
      )}
    </form>
  );
}
