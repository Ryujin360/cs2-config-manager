import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import ru from "./locales/ru";

export const SUPPORTED_LANGUAGES = [
  { code: "ru", label: "Русский" },
  { code: "en", label: "English" },
] as const;
export type LanguageCode = (typeof SUPPORTED_LANGUAGES)[number]["code"];
const STORAGE_KEY = "cs2cm-lang";
function isLanguageCode(value: unknown): value is LanguageCode {
  return SUPPORTED_LANGUAGES.some((lang) => lang.code === value);
}
function detectInitialLanguage(): LanguageCode {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (isLanguageCode(stored)) return stored;
  return navigator.language.toLowerCase().startsWith("ru") ? "ru" : "en";
}
void i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, ru: { translation: ru } },
  lng: detectInitialLanguage(), fallbackLng: "en",
  interpolation: { escapeValue: false },
});
export function setLanguage(code: LanguageCode) {
  window.localStorage.setItem(STORAGE_KEY, code);
  void i18n.changeLanguage(code);
}
export default i18n;
