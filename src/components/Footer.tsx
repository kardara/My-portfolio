import React from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { profile } from "../data/profile";

const ui = {
  place: { en: "Kigali, Rwanda", fr: "Kigali, Rwanda", ar: "كيغالي، رواندا" },
  top: { en: "Back to top", fr: "Retour en haut", ar: "العودة للأعلى" },
};

const Footer: React.FC = () => {
  const { tr, language } = useLanguage();
  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-line py-8 text-base text-muted">
      <p>
        © {new Date().getFullYear()} {language === "ar" ? profile.nameAr : profile.name}
      </p>
      <p>{tr(ui.place)}</p>
      <a href="#home" className="link inline-flex min-h-[2.75rem] items-center">{tr(ui.top)}</a>
    </footer>
  );
};

export default Footer;
