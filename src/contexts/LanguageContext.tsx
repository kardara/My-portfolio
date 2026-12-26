import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "en" | "fr" | "ar";

/** Copy in all three languages, written next to where it is used. */
export type Localized = Record<Language, string>;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  tr: (value: Localized) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem("language");
      if (saved === "en" || saved === "fr" || saved === "ar") return saved;
    } catch {
      // storage unavailable (private mode); fall back to default
    }
    return "en";
  });

  useEffect(() => {
    try {
      localStorage.setItem("language", language);
    } catch {
      // ignore
    }
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  const tr = (value: Localized): string => value[language] ?? value.en;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, tr }}>
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
