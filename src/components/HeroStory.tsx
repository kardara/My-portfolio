import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { RepoIcon } from "@primer/octicons-react";
import { useLanguage, type Localized } from "../contexts/LanguageContext";
import { projects } from "../data/projects";
import { openContact, openCvViewer, openProject } from "../lib/events";

const ui = {
  lead: { en: "I build software for", fr: "Je crée des logiciels pour", ar: "أبني برمجيات من أجل" },
  all: {
    en: "I build software for a university, a perfumery, agronomists and emergencies.",
    fr: "Je crée des logiciels pour une université, une parfumerie, des agronomes et les urgences.",
    ar: "أبني برمجيات من أجل جامعة ومتجر عطور ومهندسين زراعيين وحالات الطوارئ.",
  },
  detail: {
    en: "I'm a full-stack developer from Chad, working in Kigali. I take projects from the database to the screen, mostly with Java, Spring Boot, PostgreSQL and Next.js, and I'm doing my Master of Science in Information Technology (MSIT) at Carnegie Mellon Africa.",
    fr: "Je suis un développeur full-stack tchadien, installé à Kigali. Je mène les projets de la base de données jusqu'à l'écran, surtout avec Java, Spring Boot, PostgreSQL et Next.js, et je prépare un Master of Science in Information Technology (MSIT) à Carnegie Mellon Africa.",
    ar: "مطور برمجيات متكامل من تشاد، أعمل في كيغالي. أتولى المشاريع من قاعدة البيانات حتى الشاشة، غالباً بـ Java وSpring Boot وPostgreSQL وNext.js، وأدرس ماجستير تقنية المعلومات (MSIT) في كارنيغي ميلون أفريقيا.",
  },
  contact: { en: "Get in touch", fr: "Me contacter", ar: "تواصل معي" },
  cv: { en: "View CV", fr: "Voir le CV", ar: "عرض السيرة الذاتية" },
} satisfies Record<string, Localized>;

/** Each ending of the headline is a real project, shown on the card below it. */
const stories: { id: string; who: Localized; fact: Localized }[] = [
  {
    id: "auca-ims",
    who: { en: "a university.", fr: "une université.", ar: "جامعة كاملة." },
    fact: { en: "Built for 1,500 to 2,000 students registering at once", fr: "Conçu pour 1 500 à 2 000 étudiants inscrits en même temps", ar: "مصمم لتسجيل 1500 إلى 2000 طالب في الوقت نفسه" },
  },
  {
    id: "haggar-royal",
    who: { en: "a perfumery.", fr: "une parfumerie.", ar: "متجر عطور." },
    fact: { en: "Turns a shopping cart into a WhatsApp order", fr: "Transforme le panier en commande WhatsApp", ar: "يحوّل سلة التسوق إلى طلب عبر واتساب" },
  },
  {
    id: "agro-pastoral",
    who: { en: "agronomists.", fr: "des agronomes.", ar: "مهندسين زراعيين." },
    fact: { en: "Farm advice and field training, with online booking", fr: "Conseil agricole et formation terrain, avec réservation en ligne", ar: "استشارات زراعية وتدريب ميداني مع الحجز عبر الإنترنت" },
  },
  {
    id: "safe-ride",
    who: { en: "emergencies.", fr: "les urgences.", ar: "حالات الطوارئ." },
    fact: { en: "One press or one shout raises the alarm", fr: "Un appui ou un cri suffit à donner l'alerte", ar: "ضغطة واحدة أو صرخة واحدة تطلق الإنذار" },
  },
];

const HOLD = 3400;
/** Two full rounds, then it rests on the first story. */
const TURNS = stories.length * 2;
const ease = [0.22, 1, 0.36, 1] as const;

const HeroStory: React.FC = () => {
  const { tr } = useLanguage();
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);
  const [{ active, previous }, setShown] = useState({ active: 0, previous: -1 });
  const [turns, setTurns] = useState(0);
  const [held, setHeld] = useState(false);
  const running = !reduce && seen && !held && turns < TURNS;

  const show = (next: number) => setShown((s) => (s.active === next ? s : { active: next, previous: s.active }));

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      setShown((s) => ({ active: (s.active + 1) % stories.length, previous: s.active }));
      setTurns((t) => t + 1);
    }, HOLD);
    return () => window.clearTimeout(id);
  }, [running, turns, active]);

  return (
    <div ref={ref}>
      <p className="text-[clamp(2rem,10vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-heading [font-stretch:115%] rtl:leading-[1.35] rtl:tracking-normal lg:text-[clamp(3rem,5.2vw,4.75rem)]">
        <span className="sr-only">{tr(ui.all)}</span>
        <motion.span
          aria-hidden="true"
          className="block text-balance"
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
        >
          {tr(ui.lead)}
        </motion.span>
        {/* every ending shares one cell, so changing it never moves the page */}
        <span aria-hidden="true" className="-mb-[0.22em] grid overflow-hidden whitespace-nowrap pb-[0.22em] text-success">
          {stories.map((s, i) => (
            <motion.span
              key={s.id}
              className="col-start-1 row-start-1"
              initial={{ y: "130%" }}
              animate={{ y: i === active ? "0%" : i === previous ? "-130%" : "130%" }}
              // endings that are waiting go back below the line unseen
              transition={{ duration: reduce || (i !== active && i !== previous) ? 0 : 0.75, delay: previous < 0 && !reduce ? 0.35 : 0, ease }}
            >
              {tr(s.who)}
            </motion.span>
          ))}
        </span>
      </p>

      <motion.div initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6, ease }}>
        <p className="mt-5 max-w-[60ch] text-lg text-muted">{tr(ui.detail)}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button onClick={openContact} className="btn-fill whitespace-nowrap max-sm:flex-1 max-sm:px-3">{tr(ui.contact)}</button>
          <button onClick={openCvViewer} className="btn-line whitespace-nowrap max-sm:flex-1 max-sm:px-3">{tr(ui.cv)}</button>
        </div>

        <ul
          className="mt-8 grid gap-3 sm:grid-cols-2"
          onMouseLeave={() => setHeld(false)}
          onBlur={() => setHeld(false)}
        >
          {stories.map((s, i) => {
            const project = projects.find((p) => p.id === s.id);
            const on = i === active;
            const hold = () => {
              setHeld(true);
              show(i);
            };
            return (
              <li key={s.id}>
                <button
                  onClick={() => openProject(s.id)}
                  onMouseEnter={hold}
                  onFocus={hold}
                  className={`relative flex h-full w-full flex-col overflow-hidden rounded border px-4 py-3.5 text-start transition-colors duration-500 ${
                    on ? "border-success bg-success/10" : "border-line hover:border-muted"
                  }`}
                >
                  <span className="flex items-center gap-2 font-semibold text-heading">
                    <span className={`transition-colors duration-500 ${on ? "text-success" : "text-muted"}`} aria-hidden="true"><RepoIcon size={16} /></span>
                    {project?.title}
                  </span>
                  <span className="mt-1 text-pretty text-[0.95rem] text-muted">{tr(s.fact)}</span>
                  {on && running && (
                    <motion.span
                      key={turns}
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-success rtl:origin-right"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: HOLD / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </motion.div>
    </div>
  );
};

export default HeroStory;
