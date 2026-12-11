import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "../../i18n/languageContext.js";
import { demoCodeLength } from "./demoAccount.js";

export default function SmsVerificationDialog({ pending, error, onClearError, onVerify, onClose }) {
  const { t } = useLanguage();
  const dialogRef = useRef(null);
  const inputs = useRef([]);
  const pointerStartedOutside = useRef(false);
  const [digits, setDigits] = useState(() => Array(demoCodeLength).fill(""));
  const [wasResent, setWasResent] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  function confirmCode(event) {
    event.preventDefault();
    const code = digits.join("");
    if (!pending && code.length === demoCodeLength) void onVerify(code);
  }

  function enterDigits(index, value) {
    const incoming = value.replace(/\D/g, "").slice(0, demoCodeLength - index);
    setDigits((current) => {
      const next = [...current];
      next.splice(index, Math.max(incoming.length, 1), ...(incoming || [""]));
      return next;
    });
    if (incoming.length) inputs.current[Math.min(index + incoming.length, demoCodeLength - 1)]?.focus();
    setWasResent(false);
    onClearError();
  }

  function resetDigits() {
    setDigits(Array(demoCodeLength).fill(""));
    setWasResent(true);
    inputs.current[0]?.focus();
    onClearError();
  }

  function isOutside(event) {
    if (event.target !== event.currentTarget) return false;
    const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
    return event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom;
  }

  return createPortal(
    <dialog
      className="address-dialog"
      aria-labelledby="profile-sms-title"
      ref={dialogRef}
      onPointerDown={(event) => {
        pointerStartedOutside.current = isOutside(event);
      }}
      onClick={(event) => {
        if (!pending && pointerStartedOutside.current && isOutside(event)) onClose();
        pointerStartedOutside.current = false;
      }}
      onCancel={(event) => {
        event.preventDefault();
        if (!pending) onClose();
      }}
    >
      <h2 className="address-dialog-title" id="profile-sms-title">{t("enterSmsCode")}</h2>
      <form className="profile-fields" onSubmit={confirmCode}>
        <div className="profile-code-inputs" role="group" aria-label={t("smsCode")} aria-describedby="profile-sms-hint">
          {digits.map((digit, index) => (
            <input
              key={index}
              className="customer-input profile-code-digit"
              ref={(input) => { inputs.current[index] = input; }}
              aria-label={t("smsCodeDigit", { number: index + 1 })}
              inputMode="numeric"
              value={digit}
              disabled={pending}
              onFocus={(event) => event.currentTarget.select()}
              onChange={(event) => enterDigits(index, event.target.value)}
              onPaste={(event) => {
                event.preventDefault();
                enterDigits(index, event.clipboardData.getData("text"));
              }}
              onKeyDown={(event) => {
                if (event.key === "Backspace" && !digit) inputs.current[index - 1]?.focus();
              }}
            />
          ))}
        </div>
        <p className="profile-note" id="profile-sms-hint">{t("profileDemoConfirmation")}</p>
        {wasResent && <p className="profile-note" role="status">{t("profileCodeResent")}</p>}
        {error && <p className="profile-error" role="alert">{t(error)}</p>}
        <div className="profile-code-actions">
          <button className="customer-primary-button" type="submit" disabled={pending || digits.some((digit) => !digit)}>{t("verifySmsCode")}</button>
          <button className="customer-secondary-button" type="button" onClick={resetDigits} disabled={pending}>{t("resendSmsCode")}</button>
        </div>
      </form>
    </dialog>,
    document.body,
  );
}
