import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import AddressForm from "./AddressForm.jsx";
import { useLanguage } from "../i18n/languageContext.js";

export default function AddressDialog({ onSave, onClose }) {
  const { t } = useLanguage();
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return createPortal(
    <dialog
      className="address-dialog"
      aria-labelledby="add-address-title"
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }}
    >
      <h2 className="address-dialog-title" id="add-address-title">{t("addAddress")}</h2>
      <AddressForm onSave={onSave} onCancel={onClose} />
    </dialog>,
    document.body,
  );
}
