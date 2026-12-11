import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useLanguage } from "../../i18n/languageContext.js";
import { checkDemoRegistration, getDemoProfile, openDemoProfile, signOutDemoProfile } from "./demoAccount.js";
import SmsVerificationDialog from "./SmsVerificationDialog.jsx";
import "../../components/AddressForm.css";
import "./Profile.css";

export default function Profile({ registration = false }) {
  return <ProfilePage key={registration ? "register" : "login"} registration={registration} />;
}

function ProfilePage({ registration }) {
  const { t } = useLanguage();
  const heading = useRef(null);
  const navigate = useNavigate();
  const [profile, setProfile] = useState(getDemoProfile);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [registrationDetails, setRegistrationDetails] = useState(null);
  const title = registration ? "register" : "profile";

  useEffect(() => {
    heading.current.focus();
    window.scrollTo(0, 0);
  }, [profile]);

  async function completeProfile(formData) {
    if (pending) return;
    setPending(true);
    setError("");

    try {
      const result = await openDemoProfile(formData, registration);
      if (result.error) {
        setError(result.error);
      } else if (registration) {
        navigate("/profile", { replace: true });
      } else {
        setProfile(result.profile);
      }
    } catch {
      setError("profileUnavailable");
    } finally {
      setPending(false);
    }
  }

  function submit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (!registration) {
      void completeProfile(formData);
      return;
    }

    try {
      const { error: registrationError } = checkDemoRegistration(formData);
      setError(registrationError ?? "");
      if (!registrationError) setRegistrationDetails(formData);
    } catch {
      setError("profileUnavailable");
    }
  }

  function verifyCode(code) {
    registrationDetails.set("smsCode", code);
    return completeProfile(registrationDetails);
  }

  function closeVerification() {
    setRegistrationDetails(null);
    setError("");
  }

  function signOut() {
    signOutDemoProfile();
    setProfile(null);
  }

  return (
    <section className="profile-page" aria-labelledby="profile-title">
      <div className="profile-card">
        <h1 className="profile-title" id="profile-title" ref={heading} tabIndex={-1}>{t(title)}</h1>
        {profile ? (
          registration ? <Navigate to="/profile" replace /> : (
            <div className="profile-fields">
              <dl className="profile-details">
                <dt>{t("profileName")}</dt>
                <dd>{profile.name}</dd>
                <dt>{t("phoneNumber")}</dt>
                <dd>{profile.phone}</dd>
              </dl>
              <button className="customer-secondary-button" type="button" onClick={signOut}>{t("signOut")}</button>
            </div>
          )
        ) : (
          <>
            <p className="profile-note">{t("profileDemo")}</p>
            <form className="profile-fields" onSubmit={submit}>
              <label className="customer-field">
                <span className="customer-field-label">{t(registration ? "profileName" : "nameOrPhone")}</span>
                <input className="customer-input" name={registration ? "name" : "identifier"} autoComplete={registration ? "name" : "username"} maxLength={100} required />
              </label>
              {registration && (
                <label className="customer-field">
                  <span className="customer-field-label">{t("phoneNumber")}</span>
                  <input className="customer-input" name="phone" type="tel" autoComplete="tel" maxLength={30} required />
                </label>
              )}
              <label className="customer-field">
                <span className="customer-field-label">{t("password")}</span>
                <input className="customer-input" name="password" type="password" autoComplete={registration ? "new-password" : "current-password"} minLength={registration ? 8 : undefined} maxLength={128} required />
              </label>
              {error && !registrationDetails && <p className="profile-error" role="alert">{t(error)}</p>}
              <button className="customer-primary-button" type="submit" disabled={pending}>
                {t(registration ? "register" : "signIn")}
              </button>
            </form>
            <Link className="profile-switch" to={registration ? "/profile" : "/profile/register"}>
              {t(registration ? "backToProfile" : "register")}
            </Link>
          </>
        )}
      </div>
      {registrationDetails && (
        <SmsVerificationDialog
          pending={pending}
          error={error}
          onClearError={() => setError("")}
          onVerify={verifyCode}
          onClose={closeVerification}
        />
      )}
    </section>
  );
}
