import React from "react";
import { useLanguage, type Localized } from "../contexts/LanguageContext";
import { nowItems, nowUpdated } from "../data/now";
import SectionHeading from "./ui/SectionHeading";

const ui = {
  title: { en: "About", fr: "À propos", ar: "نبذة" },
  lead: {
    en: "I studied nursing and volunteered with the Red Cross in Chad before I chose software.",
    fr: "J'ai étudié les soins infirmiers et été volontaire à la Croix-Rouge au Tchad avant de choisir le logiciel.",
    ar: "درست التمريض وتطوعت مع الصليب الأحمر في تشاد قبل أن أختار البرمجيات.",
  },
  body: {
    en: "In 2023 I moved to Kigali for a degree in information technology. I went on to help teach web technology there, and now I build the university's information systems. At Carnegie Mellon University Africa I'm specializing in AI and machine learning. What interests me most is research and technology that addresses challenges in Africa.",
    fr: "En 2023, je me suis installé à Kigali pour une licence en technologies de l'information. J'y ai ensuite été assistant d'enseignement en technologies web, et je développe aujourd'hui les systèmes d'information de l'université. À Carnegie Mellon University Africa, je me spécialise en IA et apprentissage automatique. Ce qui m'intéresse le plus : la recherche et la technologie au service des défis de l'Afrique.",
    ar: "في 2023 انتقلت إلى كيغالي لدراسة تقنية المعلومات. ثم عملت هناك مساعد تدريس في تقنيات الويب، وأبني اليوم أنظمة معلومات الجامعة. وفي جامعة كارنيغي ميلون أفريقيا أتخصص في الذكاء الاصطناعي وتعلم الآلة. أكثر ما يهمني البحث والتقنية التي تعالج تحديات أفريقيا.",
  },
  now: { en: "What I'm doing now", fr: "Ce que je fais en ce moment", ar: "ما أفعله الآن" },
  updated: { en: "Updated", fr: "Mis à jour :", ar: "آخر تحديث:" },
  languages: { en: "Languages I speak", fr: "Langues parlées", ar: "اللغات التي أتحدثها" },
  fluent: { en: "Fluent", fr: "Courant", ar: "بطلاقة" },
  beginner: { en: "Beginner", fr: "Débutant", ar: "مبتدئ" },
  community: { en: "Community roles", fr: "Engagement associatif", ar: "أدوار مجتمعية" },
} satisfies Record<string, Localized>;

const spoken = [
  { name: "English", lang: "en", level: ui.fluent },
  { name: "Français", lang: "fr", level: ui.fluent },
  { name: "العربية", lang: "ar", level: ui.fluent },
  { name: "Español", lang: "es", level: ui.beginner },
];

const community: { role: Localized; org: string; period: string }[] = [
  { role: { en: "Secretary-General", fr: "Secrétaire général", ar: "الأمين العام" }, org: "Beri Bour Rwanda", period: "2023–25" },
  { role: { en: "Secretary-General & Spokesperson", fr: "Secrétaire général & porte-parole", ar: "الأمين العام والناطق الرسمي" }, org: "AEESTR Independent Electoral Commission", period: "2025" },
  { role: { en: "Treasurer", fr: "Trésorier", ar: "أمين الصندوق" }, org: "AC-DEV Sec-Rwanda", period: "2024–" },
  { role: { en: "Lead organizer", fr: "Organisateur principal", ar: "المنظم الرئيسي" }, org: "Chadian Independence Day", period: "2025" },
  { role: { en: "Member", fr: "Membre", ar: "عضو" }, org: "Toastmasters International", period: "" },
];

const About: React.FC = () => {
  const { tr } = useLanguage();
  return (
    <section id="about" className="section">
      <SectionHeading title={tr(ui.title)} />

      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
        <p className="text-balance text-2xl font-semibold leading-snug text-heading sm:text-4xl sm:leading-tight lg:col-span-7">{tr(ui.lead)}</p>
        <p className="max-w-[65ch] text-lg lg:col-span-5">{tr(ui.body)}</p>
      </div>

      <div className="mt-20">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6">
          <h3 className="text-2xl">{tr(ui.now)}</h3>
          <p className="text-base text-muted">
            {tr(ui.updated)} {tr(nowUpdated)}
          </p>
        </div>
        <dl className="grid gap-x-12 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {nowItems.map((item) => (
            <div key={item.label.en} className="pt-5 max-sm:border-b max-sm:border-line max-sm:pb-5 sm:pb-4">
              <dt className="font-bold text-accent">{tr(item.label)}</dt>
              <dd className="mt-1">{tr(item.text)}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-20 grid gap-x-12 gap-y-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h3 className="mb-6 text-2xl">{tr(ui.languages)}</h3>
          <ul className="border-b border-line">
            {spoken.map((l) => (
              <li key={l.name} className="flex items-baseline justify-between gap-4 border-t border-line py-3">
                <span lang={l.lang} className="text-3xl font-semibold leading-normal text-heading sm:text-4xl sm:leading-normal">
                  {l.name}
                </span>
                <span className="text-base text-muted">{tr(l.level)}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-6">
          <h3 className="mb-6 text-2xl">{tr(ui.community)}</h3>
          <ul className="border-b border-line">
            {community.map((c) => (
              <li key={c.org} className="flex items-baseline justify-between gap-6 border-t border-line py-3">
                <p>
                  <span className="block font-semibold text-heading">{tr(c.role)}</span>
                  <span className="text-base text-muted">{c.org}</span>
                </p>
                <span className="shrink-0 text-base tabular-nums text-muted" dir="ltr">{c.period}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
