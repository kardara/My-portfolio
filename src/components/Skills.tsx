import React from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { certifications, skillGroups } from "../data/skills";
import SectionHeading from "./ui/SectionHeading";

const ui = {
  title: { en: "Skills", fr: "Compétences", ar: "المهارات" },
  subtitle: {
    en: "Java, Spring Boot, PostgreSQL and Next.js are what I reach for first. The rest I've used on real projects or in class.",
    fr: "Java, Spring Boot, PostgreSQL et Next.js sont mes premiers choix. Le reste, je l'ai utilisé sur des projets réels ou en cours.",
    ar: "Java وSpring Boot وPostgreSQL وNext.js هي خياري الأول. أما البقية فاستخدمتها في مشاريع حقيقية أو أثناء الدراسة.",
  },
  certifications: { en: "Certifications and training", fr: "Certifications et formations", ar: "الشهادات والتدريب" },
};

/** Technology names stay in Latin script, so each is isolated to keep Arabic lists in order. */
const Skills: React.FC = () => {
  const { tr } = useLanguage();
  return (
    <section id="skills" className="section">
      <SectionHeading title={tr(ui.title)}>{tr(ui.subtitle)}</SectionHeading>

      <dl className="border-b border-line">
        {skillGroups.map((g) => (
          <div key={g.title.en} className="grid gap-x-12 gap-y-2 border-t border-line py-6 lg:grid-cols-12">
            <dt className="pt-1 text-base text-muted lg:col-span-3">{tr(g.title)}</dt>
            <dd className="lg:col-span-9">
              <ul className="flex flex-wrap gap-x-7 gap-y-1.5 text-xl font-semibold text-heading sm:text-2xl">
                {g.skills.map((s) => (
                  <li key={s} dir="ltr">{s}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-20 grid gap-x-12 gap-y-6 lg:grid-cols-12">
        <h3 className="text-2xl lg:col-span-3">{tr(ui.certifications)}</h3>
        <ul className="grid gap-x-12 gap-y-4 sm:grid-cols-2 lg:col-span-9">
          {certifications.map((c) => (
            <li key={c.en} className="border-s-2 border-accent ps-4">{tr(c)}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Skills;
