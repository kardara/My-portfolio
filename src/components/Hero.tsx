import React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { GlobeIcon, LinkExternalIcon, LocationIcon, MailIcon, MortarBoardIcon, OrganizationIcon } from "@primer/octicons-react";
import { useLanguage } from "../contexts/LanguageContext";
import { profile } from "../data/profile";
import HeroStory from "./HeroStory";
import ContributionBanner from "./ui/ContributionBanner";

const ui = {
  open: { en: "Open to opportunities", fr: "Ouvert aux opportunités", ar: "متاح للفرص" },
  job: { en: "Software developer, AUCA", fr: "Développeur logiciel, AUCA", ar: "مطور برمجيات، AUCA" },
  study: { en: "MSIT, Carnegie Mellon Africa", fr: "MSIT, Carnegie Mellon Africa", ar: "ماجستير، كارنيغي ميلون أفريقيا" },
  place: { en: "Kigali, Rwanda", fr: "Kigali, Rwanda", ar: "كيغالي، رواندا" },
  speaks: { en: "English, French, Arabic", fr: "Anglais, français, arabe", ar: "الإنجليزية والفرنسية والعربية" },
};

const Hero: React.FC = () => {
  const { tr, language } = useLanguage();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 140]);
  const name = language === "ar" ? profile.nameAr : profile.name;

  const facts = [
    { icon: OrganizationIcon, text: tr(ui.job) },
    { icon: MortarBoardIcon, text: tr(ui.study) },
    { icon: LocationIcon, text: tr(ui.place) },
    { icon: GlobeIcon, text: tr(ui.speaks) },
    { icon: MailIcon, text: profile.email, href: `mailto:${profile.email}` },
    { icon: LinkExternalIcon, text: "LinkedIn", href: profile.linkedin },
  ];

  return (
    <section id="home">
      <div className="overflow-hidden border-b border-line">
        <motion.div style={{ y: drift }}>
          <ContributionBanner className="h-48 sm:h-64 lg:h-[13rem] [@media(max-height:500px)]:!h-40" />
        </motion.div>
      </div>

      <div className="wrap relative grid gap-x-14 gap-y-8 bg-surface pb-14 lg:grid-cols-[17rem_1fr] lg:grid-rows-[auto_1fr]">
        <div>
          <motion.div
            initial={reduce ? false : { scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 160, damping: 16, delay: 0.1 }}
            className="relative -mt-14 aspect-square w-36 sm:-mt-20 [@media(max-height:500px)]:!-mt-12 [@media(max-height:500px)]:!w-28 overflow-hidden rounded-full border-[6px] border-surface bg-panel shadow-lg sm:w-52 lg:-mt-14 lg:w-full"
          >
            <img src={profile.photo} alt={name} width={620} height={620} className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-105" />
          </motion.div>
          <h1 className="mt-5 text-[1.7rem] leading-tight">{name}</h1>
          <p className="text-xl font-light text-muted">
            <bdi>{profile.handle}</bdi>
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-sm font-medium">
            <span className="h-2.5 w-2.5 rounded-full bg-success" aria-hidden="true" />
            {tr(ui.open)}
          </p>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-8">
          <HeroStory />
        </div>

        {/* under the name on desktop, after the headline on phones */}
        <ul className="grid content-start gap-x-6 gap-y-1 text-[0.95rem] sm:max-lg:grid-cols-2">
          {facts.map((f) => (
            <li key={f.text} className="flex min-h-[2.25rem] items-center gap-2.5">
              <span className="text-muted" aria-hidden="true"><f.icon size={17} /></span>
              {f.href ? (
                <a href={f.href} {...(f.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex min-h-[2.75rem] items-center hover:text-accent hover:underline">
                  <bdi>{f.text}</bdi>
                </a>
              ) : (
                <span>{f.text}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Hero;
