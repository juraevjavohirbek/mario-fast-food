import { useLanguage } from "../../i18n/languageContext.js";
import "./Contact.css";

function ContactIcon({ children }) {
  return (
    <svg className="contact-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

export default function Contact() {
  const { t } = useLanguage();
  return (
    <section className="menu-page contact-page" aria-labelledby="contact-title">
      <header className="menu-heading menu-heading-centered">
        <h1 className="menu-title" id="contact-title">{t("contact")}</h1>
      </header>
      <section className="contact-details" aria-labelledby="contact-details-title">
        <h2 className="contact-details-title" id="contact-details-title">MARIO Fast Food</h2>
        <dl className="contact-facts">
          <div className="contact-fact">
            <dt>
              <ContactIcon>
                <path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z" />
                <circle cx="12" cy="10" r="2.4" />
              </ContactIcon>
              {t("address")}
            </dt>
            <dd>Yozyovon, 44a</dd>
          </div>
          <div className="contact-fact">
            <dt>
              <ContactIcon>
                <path d="m7 3 3 4-2 2c1.3 2.8 3.2 4.7 6 6l2-2 5 3-1 3c-.3 1-1.2 1.5-2.2 1.4C10.7 19.8 4.2 13.3 3.6 6.2 3.5 5.2 4 4.3 5 4l2-1Z" />
              </ContactIcon>
              {t("phone")}
            </dt>
            <dd><a className="contact-link" href="tel:+998904637283">+998904637283</a></dd>
          </div>
          <div className="contact-fact">
            <dt>
              <ContactIcon>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </ContactIcon>
              {t("email")}
            </dt>
            <dd><a className="contact-link" href="mailto:mariofastfood@gmail.com">mariofastfood@gmail.com</a></dd>
          </div>
          <div className="contact-fact">
            <dt>
              <ContactIcon>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </ContactIcon>
              {t("openingHours")}
            </dt>
            <dd><time dateTime="08:00">08:00</time>–<time dateTime="22:00">22:00</time></dd>
          </div>
        </dl>
      </section>
    </section>
  );
}
