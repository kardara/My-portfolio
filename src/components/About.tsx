import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { BookIcon } from "@primer/octicons-react";
import { useLanguage, type Localized } from "../contexts/LanguageContext";
import { nowItems, nowUpdated } from "../data/now";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const ui = {
  title: { en: "About", fr: "À propos", ar: "نبذة" },
  lead: {
    en: "I studied nursing and volunteered with the Red Cross in Chad before I chose software.",
    fr: "J'ai étudié les soins infirmiers et été volontaire à la Croix-Rouge au Tchad avant de choisir le logiciel.",
    ar: "درست التمريض وتطوعت مع الصليب الأحمر في تشاد قبل أن أختار البرمجيات.",
  },
  body: {
    en: "In 2023 I moved to Kigali for a degree in information technology. I went on to help teach web technology there, and now I build the university's information systems. I'm also doing my Master of Science in Information Technology at Carnegie Mellon University Africa. What interests me most is research and technology that addresses challenges in Africa.",
    fr: "En 2023, je me suis installé à Kigali pour une licence en technologies de l'information. J'y ai ensuite été assistant d'enseignement en technologies web, et je développe aujourd'hui les systèmes d'information de l'université. Je prépare aussi un Master of Science in Information Technology à Carnegie Mellon University Africa. Ce qui m'intéresse le plus : la recherche et la technologie au service des défis de l'Afrique.",
    ar: "في 2023 انتقلت إلى كيغالي لدراسة تقنية المعلومات. ثم عملت هناك مساعد تدريس في تقنيات الويب، وأبني اليوم أنظمة معلومات الجامعة. كما أدرس ماجستير تقنية المعلومات في جامعة كارنيغي ميلون أفريقيا. أكثر ما يهمني البحث والتقنية التي تعالج تحديات أفريقيا.",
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

const Word: React.FC<{ children: string; range: [number, number]; progress: MotionValue<number> }> = ({ children, range, progress }) => {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
};

/** Text that lights up word by word as it is scrolled through. */
const ScrollText: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const all = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {reduce
        ? text
        : all.map((w, i) => (
            <Word key={i} range={[i / all.length, (i + 1) / all.length]} progress={scrollYProgress}>
              {w}
            </Word>
          ))}
    </p>
  );
};

const About: React.FC = () => {
  const { tr } = useLanguage();
  return (
    <section id="about" className="section border-t border-line">
      <SectionHeading title={tr(ui.title)} icon={BookIcon} />

      <Reveal className="box">
        <div className="box-head font-mono" dir="ltr">
          <BookIcon size={16} /> README.md
        </div>
        <div className="px-5 py-8 sm:px-12 sm:py-16">
          <ScrollText
            text={tr(ui.lead)}
            className="max-w-5xl text-3xl font-extrabold leading-tight tracking-tight text-heading [font-stretch:112%] rtl:leading-normal rtl:tracking-normal sm:text-5xl sm:leading-[1.12]"
          />
          <p className="mt-8 max-w-[68ch] text-lg">{tr(ui.body)}</p>
        </div>
      </Reveal>

      <div className="mb-5 mt-14 flex sm:mt-20 flex-wrap items-baseline justify-between gap-x-6">
        <h3 className="text-2xl">{tr(ui.now)}</h3>
        <p className="text-sm text-muted">
          {tr(ui.updated)} {tr(nowUpdated)}
        </p>
      </div>
      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 max-sm:gap-0 max-sm:divide-y max-sm:divide-line max-sm:rounded max-sm:border max-sm:border-line max-sm:bg-surface">
        {nowItems.map((item, i) => (
          <Reveal key={item.label.en} delay={i * 0.08} className="p-4 sm:box sm:p-5">
            <dt className="flex items-center gap-2.5 font-semibold text-heading">
              <span className="h-3 w-3 rounded-full bg-success" aria-hidden="true" />
              {tr(item.label)}
            </dt>
            <dd className="mt-2 text-[0.95rem] text-muted">{tr(item.text)}</dd>
          </Reveal>
        ))}
      </dl>

      <div className="mt-14 grid sm:mt-20 gap-x-10 gap-y-12 lg:grid-cols-2">
        <Reveal>
          <h3 className="mb-5 text-2xl">{tr(ui.languages)}</h3>
          <ul className="box divide-y divide-line">
            {spoken.map((l) => (
              <li key={l.name} className="group flex items-center justify-between gap-4 px-5 py-3">
                <span lang={l.lang} className="text-2xl font-bold text-heading transition-transform duration-300 group-hover:translate-x-2 rtl:group-hover:-translate-x-2 sm:text-3xl">
                  {l.name}
                </span>
                <span className="text-sm text-muted">{tr(l.level)}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className="mb-5 text-2xl">{tr(ui.community)}</h3>
          <ul className="box divide-y divide-line">
            {community.map((c) => (
              <li key={c.org} className="flex items-baseline justify-between gap-6 px-5 py-2.5">
                <p className="text-[0.95rem]">
                  <span className="font-semibold text-heading">{tr(c.role)}</span>
                  <span className="block text-sm text-muted">{c.org}</span>
                </p>
                <span className="shrink-0 text-sm tabular-nums text-muted" dir="ltr">{c.period}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
