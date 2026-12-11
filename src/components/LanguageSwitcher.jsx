import { useRef } from "react";
import { languages, useLanguage } from "../i18n/languageContext.js";

const uzbekStars = [
  [19, 1.5], [21, 1.5], [23, 1.5],
  [17, 3.2], [19, 3.2], [21, 3.2], [23, 3.2],
  [15, 4.9], [17, 4.9], [19, 4.9], [21, 4.9], [23, 4.9],
];

function LanguageFlag({ language }) {
  return (
    <svg className="navbar-language-flag" viewBox="0 0 30 18" width="30" height="18" aria-hidden="true">
      {language === "uz" && (
        <>
          <path fill="#0099b5" d="M0 0h30v6H0z" />
          <path fill="#fff" d="M0 6h30v6H0z" />
          <path fill="#1eb53a" d="M0 12h30v6H0z" />
          <path stroke="#ce1126" strokeWidth=".55" d="M0 6h30M0 12h30" />
          <circle cx="7" cy="3" r="2.3" fill="#fff" />
          <circle cx="7.9" cy="2.7" r="1.85" fill="#0099b5" />
          {uzbekStars.map(([x, y]) => (
            <path key={`${x}-${y}`} fill="#fff" transform={`translate(${x} ${y})`} d="M0-.65.16-.2h.48L.25.09.4.54 0 .26-.4.54-.25.09-.64-.2h.48z" />
          ))}
        </>
      )}
      {language === "en" && (
        <>
          <path fill="#012169" d="M0 0h30v18H0z" />
          <path stroke="#fff" strokeWidth="4" d="m0 0 30 18m0-18L0 18" />
          <path stroke="#c8102e" strokeWidth="1.5" d="m0 0 15 9m15 9L15 9m15-9L15 9M0 18l15-9" />
          <path stroke="#fff" strokeWidth="6" d="M15 0v18M0 9h30" />
          <path stroke="#c8102e" strokeWidth="3.5" d="M15 0v18M0 9h30" />
        </>
      )}
      {language === "ru" && (
        <>
          <path fill="#fff" d="M0 0h30v6H0z" />
          <path fill="#0039a6" d="M0 6h30v6H0z" />
          <path fill="#d52b1e" d="M0 12h30v6H0z" />
        </>
      )}
    </svg>
  );
}

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  const menu = useRef(null);
  const trigger = useRef(null);
  const currentLanguage = languages.find(({ id }) => id === language);

  function closeMenu() {
    menu.current.open = false;
    trigger.current.focus();
  }

  return (
    <details
      className="navbar-language"
      ref={menu}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current.open) {
          event.stopPropagation();
          closeMenu();
        }
      }}
    >
      <summary className="navbar-language-toggle" ref={trigger} aria-label={`${t("language")}: ${currentLanguage.label}`}>
        <LanguageFlag language={language} />
      </summary>
      <div className="navbar-language-options">
        {languages.map(({ id, label }) => (
          <button
            className="navbar-language-option"
            type="button"
            key={id}
            lang={id}
            title={label}
            aria-label={label}
            aria-pressed={language === id}
            onClick={() => {
              setLanguage(id);
              closeMenu();
            }}
          >
            <LanguageFlag language={id} />
          </button>
        ))}
      </div>
    </details>
  );
}
