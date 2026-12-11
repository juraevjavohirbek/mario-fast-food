import { Link } from "react-router-dom";
import { useLanguage } from "../../i18n/languageContext.js";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <section className="menu-page" aria-labelledby="not-found-title">
      <header className="menu-heading">
        <h1 className="menu-title" id="not-found-title">{t("notFound")}</h1>
      </header>
      <p><Link to="/menu">{t("backToMenu")}</Link></p>
    </section>
  );
}
