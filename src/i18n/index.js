import { createContext, createElement, useContext, useMemo, useState } from "react";
import en from "./en.json";
import vi from "./vi.json";
import { getStoredLanguage, saveStoredLanguage } from "../services/storageService";

const dictionaries = { vi, en };
const I18nContext = createContext(null);

const getByPath = (source, path) =>
  path.split(".").reduce((value, key) => (value ? value[key] : undefined), source);

const interpolate = (value, params = {}) => {
  if (typeof value !== "string") {
    return value;
  }

  return Object.entries(params).reduce(
    (text, [key, replacement]) => text.replaceAll(`{{${key}}}`, replacement),
    value,
  );
};

export const translateWithLanguage = (language, key, params = {}) => {
  const dictionary = dictionaries[language] || dictionaries.vi;
  const fallback = dictionaries.vi;
  const value = getByPath(dictionary, key) ?? getByPath(fallback, key) ?? key;
  return interpolate(value, params);
};

export const localizeValue = (value, language) => {
  if (!value || typeof value !== "object") {
    return value ?? "";
  }
  return value[language] || value.vi || value.en || "";
};

export const formatDateTime = (value, language, options = {}) => {
  if (!value) {
    return "";
  }

  return new Intl.DateTimeFormat(language === "vi" ? "vi-VN" : "en-US", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    ...options,
  }).format(new Date(value));
};

export function I18nProvider({ children }) {
  const [language, setLanguageState] = useState(() => getStoredLanguage() || "vi");

  const setLanguage = (nextLanguage) => {
    setLanguageState(nextLanguage);
    saveStoredLanguage(nextLanguage);
    document.documentElement.lang = nextLanguage;
  };

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (key, params) => translateWithLanguage(language, key, params),
    }),
    [language],
  );

  return createElement(I18nContext.Provider, { value }, children);
}

export const useTranslation = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useTranslation must be used inside I18nProvider");
  }
  return context;
};
