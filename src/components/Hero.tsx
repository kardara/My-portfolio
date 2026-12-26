import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../contexts/LanguageContext";
import { profile } from "../data/profile";
import { openContact, openCvViewer } from "../lib/events";
import CyborgPhoto from "./ui/CyborgPhoto";

const ui = {
  claim: {
    en: "I build the software a university runs on.",
    fr: "Je construis les logiciels qui font tourner une université.",
    ar: "أبني البرمجيات التي تعمل بها جامعة كاملة.",
  },
  detail: {
    en: "Software developer at AUCA in Kigali, and MSIT student at Carnegie Mellon University Africa, specializing in AI and machine learning.",
    fr: "Développeur logiciel à l'AUCA, à Kigali, et étudiant MSIT à Carnegie Mellon University Africa, spécialisé en IA et apprentissage automatique.",
    ar: "مطور برمجيات في AUCA بكيغالي، وطالب ماجستير تقنية المعلومات في جامعة كارنيغي ميلون أفريقيا بتخصص الذكاء الاصطناعي وتعلم الآلة.",
  },
  contact: { en: "Get in touch", fr: "Me contacter", ar: "تواصل معي" },
  cv: { en: "View CV", fr: "Voir le CV", ar: "عرض السيرة الذاتية" },
};

const ease = [0.22, 1, 0.36, 1] as const;

const Hero: React.FC = () => {
  const { tr, language } = useLanguage();
  const reduce = useReducedMotion();
  const name = language === "ar" ? profile.nameAr : profile.name;
  // "عبد الله" is one name, so keep it on one line
  const lines = name.replace("عبد الله", "عبد\u00a0الله").split(" ");

  return (
    <section id="home" className="lg:grid lg:min-h-[min(calc(100svh-4rem),60rem)] lg:grid-cols-[1.3fr_1fr]">
      <div className="flex flex-col justify-between gap-12 px-[var(--gutter)] py-10 sm:py-14 lg:pe-12">
        <h1 aria-label={name} className="text-[clamp(3.1rem,15vw,6rem)] leading-[0.95] lg:text-[clamp(4.5rem,8vw,8rem)]">
          {lines.map((line, i) => (
            <span key={line} aria-hidden="true" className="block overflow-hidden -mb-[0.22em] pb-[0.22em]">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.08, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="max-w-xl">
          <p className="text-balance text-2xl font-semibold leading-snug text-heading sm:text-3xl">{tr(ui.claim)}</p>
          <p className="mt-4 text-muted">{tr(ui.detail)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={openContact} className="btn-fill">
              {tr(ui.contact)}
            </button>
            <button onClick={openCvViewer} className="btn-line">
              {tr(ui.cv)}
            </button>
          </div>
        </div>
      </div>

      {/* The crimson backdrop runs to the edge of the window. Hovering or scrolling scans the photo. */}
      <motion.div
        className="bg-fill"
        initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }}
        animate={{ clipPath: "inset(0% 0 0 0)" }}
        transition={{ duration: 1, delay: 0.1, ease }}
      >
        <CyborgPhoto src={profile.photo} alt={name} className="aspect-[4/5] w-full sm:aspect-square lg:aspect-auto lg:h-full" />
      </motion.div>
    </section>
  );
};

export default Hero;
