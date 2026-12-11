import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectOrderCount } from "../store/orderSlice.js";
import { useLanguage } from "../i18n/languageContext.js";
import LanguageSwitcher from "./LanguageSwitcher.jsx";
import "../App.css";

const pageLinks = [
  { to: "/", label: "home" },
  { to: "/menu", label: "menu" },
  { to: "/promotions", label: "promotions" },
  { to: "/contact", label: "contact" },
];

function getInitialTheme() {
  const savedTheme = localStorage.getItem("mario-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function Navbar() {
  const { t, formatNumber } = useLanguage();
  const cartCount = useSelector(selectOrderCount);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);
  const menuDialog = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("mario-theme", theme);
  }, [theme]);

  useEffect(() => {
    const mobileLayout = window.matchMedia("(max-width: 860px)");
    function closeOnDesktop(event) {
      if (!event.matches && menuDialog.current?.open) menuDialog.current.close();
    }
    mobileLayout.addEventListener("change", closeOnDesktop);
    return () => mobileLayout.removeEventListener("change", closeOnDesktop);
  }, []);

  function openMenu() {
    menuDialog.current.showModal();
    setIsMenuOpen(true);
  }

  function closeMenu() {
    menuDialog.current.close();
  }

  const links = pageLinks.map(({ to, label }) => (
    <NavLink className="navbar-link" key={to} to={to} end onClick={closeMenu}>
      {t(label)}
    </NavLink>
  ));

  return (
    <header className="site-header">
      <div className="navbar">
        <Link className="navbar-brand" to="/">
          <img
            className="navbar-logo"
            src={`${import.meta.env.BASE_URL}images/mario-fast-food-banner.png`}
            alt={t("homeLink")}
            width={144}
          />
        </Link>

        <div className="navbar-controls">
          <NavLink
            className="navbar-cart"
            to="/cart"
            aria-label={t("cartCount", { count: formatNumber(cartCount) })}
            title={t("cart")}
          >
            <svg className="navbar-cart-icon" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 3h3l2.2 11h11.5l2.1-7H6" />
              <circle cx="9" cy="19" r="1.3" />
              <circle cx="17.5" cy="19" r="1.3" />
            </svg>
            {cartCount > 0 && <span className="navbar-cart-count" aria-hidden="true">{formatNumber(cartCount)}</span>}
          </NavLink>
          <LanguageSwitcher />
          <button
            type="button"
            className="theme-toggle"
            aria-label={t(theme === "light" ? "switchDark" : "switchLight")}
            title={t(theme === "light" ? "darkMode" : "lightMode")}
            onClick={() => setTheme((current) => current === "light" ? "dark" : "light")}
          >
            <span className="theme-icon" aria-hidden="true">
              {theme === "light" ? "☾" : "☀"}
            </span>
          </button>

          <NavLink className="navbar-profile" to="/profile" aria-label={t("profile")} title={t("profile")}>
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="8" r="3.5" />
              <path d="M4.5 20v-1a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5v1" />
            </svg>
          </NavLink>

          <button
            type="button"
            className="menu-toggle"
            aria-label={t(isMenuOpen ? "closeMenu" : "openMenu")}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-haspopup="dialog"
            onClick={openMenu}
          >
            <span className="menu-toggle-line" aria-hidden="true" />
            <span className="menu-toggle-line" aria-hidden="true" />
            <span className="menu-toggle-line" aria-hidden="true" />
          </button>
        </div>

        <nav className="navbar-navigation" aria-label={t("mainNavigation")}>
          <div className="navbar-links">{links}</div>
        </nav>
        <dialog
          className="mobile-menu"
          id="mobile-menu"
          ref={menuDialog}
          aria-label={t("mainNavigation")}
          onClose={() => setIsMenuOpen(false)}
          onClick={(event) => {
            if (event.target === event.currentTarget && event.clientX < event.currentTarget.getBoundingClientRect().left) closeMenu();
          }}
        >
          <button className="mobile-menu-close" type="button" onClick={closeMenu} aria-label={t("closeMenu")}>×</button>
          <nav className="mobile-menu-links" aria-label={t("mainNavigation")}>{links}</nav>
        </dialog>
      </div>
    </header>
  );
}

export default Navbar;
