import React from "react";
import { motion } from "framer-motion";
import { CodeIcon, FileCodeIcon, TrophyIcon } from "@primer/octicons-react";
import { useLanguage } from "../contexts/LanguageContext";
import { certifications, skillGroups } from "../data/skills";
import Reveal from "./ui/Reveal";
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

const Line: React.FC<{ n: number; children: React.ReactNode; indent?: boolean }> = ({ n, children, indent }) => (
  <motion.div
    className="flex gap-4 px-4 py-1 hover:bg-panel sm:gap-7 sm:px-6"
    variants={{ hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } }}
  >
    <span className="w-4 shrink-0 select-none text-end text-muted" aria-hidden="true">{n}</span>
    <div className={indent ? "ps-2 sm:ps-6" : ""}>{children}</div>
  </motion.div>
);

/** The stack as a source file that writes itself, line by line. Code stays left to right in every language. */
const Skills: React.FC = () => {
  const { tr } = useLanguage();
  return (
    <section id="skills" className="section border-t border-line bg-panel">
      <SectionHeading title={tr(ui.title)} icon={CodeIcon}>{tr(ui.subtitle)}</SectionHeading>

      <Reveal className="box">
        <div className="box-head font-mono" dir="ltr">
          <FileCodeIcon size={16} /> skills.ts
        </div>
        <motion.div
          dir="ltr"
          className="py-5 font-mono text-[0.9rem] leading-relaxed sm:text-lg sm:leading-relaxed"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -25% 0px" }}
          transition={{ staggerChildren: 0.13 }}
        >
          <Line n={1}>
            <span className="text-[var(--code-key)]">export const</span> <span className="text-[var(--code-name)]">skills</span> = {"{"}
          </Line>
          {skillGroups.map((g, i) => (
            <Line key={g.title.en} n={i + 2} indent>
              <span className="text-[var(--code-name)]"><bdi>"{tr(g.title)}"</bdi></span>: [
              {g.skills.map((s, k) => (
                <React.Fragment key={s}>
                  <span className="whitespace-nowrap text-[var(--code-string)] transition-colors duration-150 hover:text-heading">"{s}"</span>
                  {k < g.skills.length - 1 && ", "}
                </React.Fragment>
              ))}
              ],
            </Line>
          ))}
          <Line n={skillGroups.length + 2}>
            {"};"}
            <span className="ms-1 inline-block h-[1.1em] w-[0.55em] animate-[blink_1.1s_steps(1)_6] bg-accent align-text-bottom opacity-0" aria-hidden="true" />
          </Line>
        </motion.div>
      </Reveal>

      <h3 className="mb-5 mt-14 text-2xl sm:mt-20">{tr(ui.certifications)}</h3>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-sm:gap-0 max-sm:divide-y max-sm:divide-line max-sm:rounded max-sm:border max-sm:border-line max-sm:bg-surface">
        {certifications.map((c, i) => (
          <li key={c.en}>
            <Reveal delay={(i % 3) * 0.08} className="flex h-full items-start gap-3.5 p-4 sm:box sm:p-5">
              <span className="mt-0.5 text-warm" aria-hidden="true"><TrophyIcon size={20} /></span>
              <span className="font-medium">{tr(c)}</span>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Skills;
