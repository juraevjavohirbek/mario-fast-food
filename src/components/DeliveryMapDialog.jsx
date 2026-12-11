import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "../i18n/languageContext.js";
import DeliveryMap from "./DeliveryMap.jsx";

const reverseGeocodingUrl = import.meta.env.VITE_DELIVERY_REVERSE_GEOCODER || "https://photon.komoot.io/reverse";

async function findDeliveryAddress({ latitude, longitude }, language, signal) {
  const url = new URL(reverseGeocodingUrl, window.location.origin);
  url.searchParams.set("lat", latitude);
  url.searchParams.set("lon", longitude);
  url.searchParams.set("limit", "1");
  url.searchParams.set("radius", "1");
  url.searchParams.set("lang", language);

  const response = await fetch(url, { signal });
  if (!response.ok) return "";
  const { features } = await response.json();
  const place = features?.[0]?.properties;
  if (!place) return "";

  const street = [place.street, place.housenumber].filter(Boolean).join(" ");
  const parts = [street || place.name, place.locality, place.district, place.city, place.county, place.state];
  return [...new Set(parts.filter(Boolean))].join(", ").slice(0, 250);
}

export default function DeliveryMapDialog({ location, onConfirm, onClose }) {
  const { language, t } = useLanguage();
  const dialogRef = useRef(null);
  const request = useRef(null);
  const [pin, setPin] = useState(location);
  const [isLookingUp, setIsLookingUp] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => {
      request.current?.abort();
      dialog.close();
    };
  }, []);

  async function confirmLocation() {
    if (!pin || request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setIsLookingUp(true);

    let address = "";
    try {
      const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(6000)]);
      address = await findDeliveryAddress(pin, language, signal);
    } catch {
      // The selected pin is still useful if a street name cannot be looked up.
    }

    if (!controller.signal.aborted) onConfirm(pin, address);
  }

  return createPortal(
    <dialog
      className="address-dialog delivery-map-dialog"
      aria-labelledby="delivery-map-title"
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }}
    >
      <h2 className="address-dialog-title" id="delivery-map-title">{t("deliveryMap")}</h2>
      <div className="address-map-dialog-content">
        <div inert={isLookingUp}>
          <DeliveryMap location={pin} onSelect={setPin} />
        </div>
        {isLookingUp && <p className="address-map-note" role="status">{t("lookingUpAddress")}</p>}
        <div className="delivery-map-actions">
          {pin && <button className="customer-primary-button" type="button" disabled={isLookingUp} onClick={confirmLocation}>{t("selectDeliveryPin")}</button>}
          <button className="customer-secondary-button" type="button" onClick={onClose}>{t("cancel")}</button>
        </div>
      </div>
    </dialog>,
    document.body,
  );
}
