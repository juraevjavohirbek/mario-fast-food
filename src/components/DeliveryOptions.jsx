import { useId, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addAddress, selectAddress } from "../store/customerSlice.js";
import { useLanguage } from "../i18n/languageContext.js";
import AddressDialog from "./AddressDialog.jsx";
import "./DeliveryOptions.css";

export default function DeliveryOptions() {
  const { t } = useLanguage();
  const { addresses, addressId } = useSelector((state) => state.customer);
  const dispatch = useDispatch();
  const headingId = useId();
  const [isAddressDialogOpen, setIsAddressDialogOpen] = useState(false);
  const savedLocation = addresses.find(({ id }) => id === addressId)?.location;
  function addDeliveryAddress(address) {
    dispatch(addAddress(address));
    setIsAddressDialogOpen(false);
  }

  return (
    <section className="order-delivery" aria-labelledby={headingId}>
      <div className="delivery-heading">
        <span className="delivery-icon" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h6v5H3zM14 5h3l2 9M9 10h3a2 2 0 0 1 2 2v3h3" />
            <path d="M3 13v3h2m4 0h5" />
            <circle cx="7" cy="17" r="2" />
            <circle cx="19" cy="17" r="2" />
          </svg>
        </span>
        <div>
          <h2 className="order-delivery-title" id={headingId}>{t("delivery")}</h2>
          <p className="delivery-estimate">{t("deliveryEstimate")}</p>
        </div>
      </div>
      {addresses.length > 0 && (
        <fieldset className="delivery-addresses">
          <legend className="delivery-addresses-label">{t("savedAddresses")}</legend>
          {addresses.map((address) => (
            <label className="delivery-address" key={address.id}>
              <input
                className="delivery-address-radio"
                type="radio"
                name={`delivery-address-${headingId}`}
                checked={addressId === address.id}
                onChange={() => dispatch(selectAddress(address.id))}
              />
              <span className="delivery-address-details">
                {address.label && <strong className="delivery-address-name">{address.label}</strong>}
                <span className="delivery-address-value">{address.address}</span>
                {address.phone && <span className="delivery-address-phone">{address.phone}</span>}
              </span>
            </label>
          ))}
        </fieldset>
      )}
      {savedLocation && (
        <a
          className="delivery-map-link"
          href={`https://www.openstreetmap.org/?mlat=${savedLocation.latitude}&mlon=${savedLocation.longitude}#map=17/${savedLocation.latitude}/${savedLocation.longitude}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("viewDeliveryPin")}
        </a>
      )}
      <button className="customer-secondary-button delivery-add-address" type="button" aria-haspopup="dialog" onClick={() => setIsAddressDialogOpen(true)}>
        + {t("addAddress")}
      </button>
      {isAddressDialogOpen && <AddressDialog onSave={addDeliveryAddress} onClose={() => setIsAddressDialogOpen(false)} />}
    </section>
  );
}
