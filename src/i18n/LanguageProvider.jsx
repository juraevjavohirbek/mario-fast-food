import { useEffect, useMemo, useState } from "react";
import { LanguageContext, languages } from "./languageContext.js";
import { messages } from "./messages.js";
import { categoryTranslations, productTranslations } from "./catalogTranslations.js";

const storageKey = "mario-language";

function getLanguage() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (languages.some(({ id }) => id === saved)) return saved;
  } catch {
    // The language switcher also works when storage is disabled.
  }
  return "en";
}

export default function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // Keep using the selected language for the current page session.
    }
  }, [language]);

  const value = useMemo(() => {
    const locale = languages.find(({ id }) => id === language).locale;
    const currency = new Intl.NumberFormat(locale, {
      style: "currency", currency: "UZS", currencyDisplay: "code", maximumFractionDigits: 0,
    });
    const number = new Intl.NumberFormat(locale);
    const t = (key, values = {}) =>
      (messages[language][key] ?? messages.en[key]).replace(/\{(\w+)\}/g, (_, name) => values[name]);

    return {
      language, setLanguage, t,
      formatPrice: (price) => currency.format(price),
      formatNumber: (amount) => number.format(amount),
      categoryText: (category) => {
        const [label, description] = categoryTranslations[language]?.[category.id] ?? [category.label, category.description];
        return { label, description };
      },
      productText: (product) => {
        if (product.drinkBrand) {
          return {
            name: t(product.drinkType, { brand: product.drinkBrand }),
            description: t(`${product.drinkType}Details`, { brand: product.drinkBrand }),
          };
        }
        const defaultDescription = product.ingredients || product.description;
        const [name, description] = productTranslations[language]?.[product.id] ?? [product.name, defaultDescription];
        return { name, description };
      },
      portionText: (portion) => {
        if (portion.unit) return t(portion.unit, { count: number.format(portion.count) });
        return portion.label ? t(portion.id) : "";
      },
    };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
