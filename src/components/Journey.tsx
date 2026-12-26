import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useLanguage, type Language, type Localized } from "../contexts/LanguageContext";
import { kindLabels, milestones } from "../data/journey";
import SectionHeading from "./ui/SectionHeading";

const ui = {
  title: { en: "Experience", fr: "Parcours", ar: "المسيرة" },
  subtitle: {
    en: "From the Red Cross in N'Djamena to Carnegie Mellon University Africa in Kigali.",
    fr: "De la Croix-Rouge à N'Djamena à Carnegie Mellon University Africa à Kigali.",
    ar: "من الصليب الأحمر في نجامينا إلى جامعة كارنيغي ميلون أفريقيا في كيغالي.",
  },
  chad: { en: "Chad, until 2022", fr: "Tchad, jusqu'en 2022", ar: "تشاد، حتى 2022" },
  rwanda: { en: "Rwanda, since 2023", fr: "Rwanda, depuis 2023", ar: "رواندا، منذ 2023" },
  ndjamena: { en: "N'Djamena", fr: "N'Djamena", ar: "نجامينا" },
  kigali: { en: "Kigali", fr: "Kigali", ar: "كيغالي" },
  km: { en: "2,280 km", fr: "2 280 km", ar: "2280 كم" },
} satisfies Record<string, Localized>;

const words: Record<string, Localized> = {
  now: { en: "now", fr: "aujourd'hui", ar: "الآن" },
  Feb: { en: "Feb", fr: "févr.", ar: "فبراير" },
  Apr: { en: "Apr", fr: "avr.", ar: "أبريل" },
  Jun: { en: "Jun", fr: "juin", ar: "يونيو" },
  Aug: { en: "Aug", fr: "août", ar: "أغسطس" },
  Sep: { en: "Sep", fr: "sept.", ar: "سبتمبر" },
  Nov: { en: "Nov", fr: "nov.", ar: "نوفمبر" },
};
const localPeriod = (period: string, language: Language) =>
  period.replace(/[A-Za-z]+/g, (w) => words[w]?.[language] ?? w);

/** Newest first, with what is still running at the top. */
const ordered = [...milestones].reverse().sort((a, b) => Number(!!b.current) - Number(!!a.current));

const Route: React.FC = () => {
  const { tr, language } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "-15%" });
  const reduce = useReducedMotion();
  return (
    <div ref={ref} className="mb-14 grid grid-cols-[auto_1fr_auto] items-center gap-4 sm:mb-20 sm:gap-8">
      <p>
        <span className="block text-xl font-bold text-heading sm:text-3xl">{tr(ui.ndjamena)}</span>
        <span className="text-sm text-muted sm:text-base">{tr(ui.chad)}</span>
      </p>
      <div className="text-center">
        <span className="text-sm text-muted sm:text-base">{tr(ui.km)}</span>
        <motion.span
          aria-hidden="true"
          className="mt-1 block h-0.5 bg-accent"
          style={{ originX: language === "ar" ? 1 : 0 }}
          initial={false}
          animate={{ scaleX: seen || reduce ? 1 : 0 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
      </div>
      <p className="text-end">
        <span className="block text-xl font-bold text-heading sm:text-3xl">{tr(ui.kigali)}</span>
        <span className="text-sm text-muted sm:text-base">{tr(ui.rwanda)}</span>
      </p>
    </div>
  );
};

const Journey: React.FC = () => {
  const { tr, language } = useLanguage();
  return (
    <section id="journey" className="section">
      <SectionHeading title={tr(ui.title)}>{tr(ui.subtitle)}</SectionHeading>
      <Route />
      <ol className="border-b border-line">
        {ordered.map((m) => (
          <li key={`${m.period}-${m.org}`} className="grid gap-x-12 gap-y-3 border-t border-line py-7 lg:grid-cols-12">
            <p className={`text-base lg:col-span-3 ${m.current ? "font-semibold text-accent" : "text-muted"}`}>
              {localPeriod(m.period, language)}
              <span className="block font-normal text-muted">{tr(kindLabels[m.kind])}</span>
            </p>
            <div className="lg:col-span-4">
              <h3 className="text-xl leading-snug">{tr(m.title)}</h3>
              <p className="mt-1 text-base text-muted">{m.org}</p>
            </div>
            <p className="max-w-[65ch] lg:col-span-5">{tr(m.description)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Journey;
