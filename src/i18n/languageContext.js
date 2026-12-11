import { createContext, useContext } from "react";

export const languages = [
  { id: "uz", label: "O‘zbekcha", locale: "uz-UZ" },
  { id: "en", label: "English", locale: "en-US" },
  { id: "ru", label: "Русский", locale: "ru-RU" },
];

export const LanguageContext = createContext(null);
export const useLanguage = () => useContext(LanguageContext);
