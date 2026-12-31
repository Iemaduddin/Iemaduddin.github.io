"use client";
import React, { createContext, useCallback, useContext } from "react";
import { translations, TranslationKey } from "../locales/translations";

export type Locale = "en" | "id";

interface LanguageContextType {
  locale: Locale;
  t: (key: TranslationKey | string) => string | string[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ locale: Locale; children: React.ReactNode }> = ({ locale, children }) => {
  const t = useCallback(
    (key: TranslationKey | string): string | string[] => {
      const value = translations[locale][key as TranslationKey];
      return value || key;
    },
    [locale],
  );

  return <LanguageContext.Provider value={{ locale, t }}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
