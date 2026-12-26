import React, { useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowLeftIcon, GitBranchIcon, GitCommitIcon } from "@primer/octicons-react";
import { useLanguage, type Language, type Localized } from "../contexts/LanguageContext";
import { kindLabels, milestones, type MilestoneKind } from "../data/journey";
import { useMediaQuery } from "../lib/useMediaQuery";
import SectionHeading from "./ui/SectionHeading";

const ui = {
  title: { en: "Experience", fr: "Parcours", ar: "المسيرة" },
  subtitle: {
    en: "My history so far, as a git log. Work and community branch off from my studies, and some of it is still open.",
    fr: "Mon histoire jusqu'ici, façon git log. Le travail et l'associatif partent de mes études, et certaines branches sont encore ouvertes.",
    ar: "مسيرتي حتى الآن على شكل سجل git. يتفرع العمل والنشاط المجتمعي من الدراسة، وبعض الفروع ما زال مفتوحاً.",
  },
  kigali: { en: "Kigali", fr: "Kigali", ar: "كيغالي" },
  ndjamena: { en: "N'Djamena", fr: "N'Djamena", ar: "نجامينا" },
  km: { en: "2,280 km ahead", fr: "2 280 km d'avance", ar: "متقدم بـ 2280 كم" },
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

/** Education is the main line; the other two branch off it. */
const lanes: Record<MilestoneKind, { x: number; color: string }> = {
  education: { x: 10, color: "var(--done)" },
  work: { x: 32, color: "var(--success)" },
  community: { x: 54, color: "var(--warm)" },
};
/** Distance from the top of a row to its dot. */
const DOT = 34;
/** Phones get tighter lanes, so the text keeps its width. */
const COMPACT = 0.6;
const BEND = 46;

const branchPath = (kind: MilestoneKind, ys: number[], squeeze: number) => {
  const own = ys.filter((_, i) => ordered[i].kind === kind);
  const x0 = lanes.education.x * squeeze;
  const x = lanes[kind].x * squeeze;
  const top = own[0];
  const bottom = own[own.length - 1];
  if (kind === "education") return `M ${x0} ${top} V ${ys[ys.length - 1] + BEND}`;
  const open = ordered.some((m) => m.kind === kind && m.current);
  const merge = open ? `M ${x} ${top}` : `M ${x0} ${top - BEND} C ${x0} ${top - 14}, ${x} ${top - 32}, ${x} ${top}`;
  return `${merge} V ${bottom} C ${x} ${bottom + 32}, ${x0} ${bottom + 14}, ${x0} ${bottom + BEND}`;
};

const Journey: React.FC = () => {
  const { tr, language } = useLanguage();
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const squeeze = useMediaQuery("(max-width: 639px)") ? COMPACT : 1;
  const [ys, setYs] = useState<number[]>([]);
  const [height, setHeight] = useState(0);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 65%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const hidden = useTransform(smooth, (v) => (reduce ? 0 : 100 - v * 100));
  const clipPath = useMotionTemplate`inset(0 -10px ${hidden}% -10px)`;

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      setYs([...list.children].map((li) => (li as HTMLElement).offsetTop + DOT));
      setHeight(list.offsetHeight);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    measure();
    return () => ro.disconnect();
  }, []);

  const kinds: MilestoneKind[] = ["education", "work", "community"];
  const paths = ys.length ? kinds.map((k) => ({ k, d: branchPath(k, ys, squeeze) })) : [];

  return (
    <section id="journey" className="section overflow-x-clip border-t border-line bg-panel">
      <SectionHeading title={tr(ui.title)} icon={GitCommitIcon}>{tr(ui.subtitle)}</SectionHeading>

      {/* a compare bar: the move that changed everything */}
      <div className="mb-10 flex flex-wrap items-center gap-3 text-sm">
        <span className="inline-flex items-center gap-2 rounded border border-line bg-surface px-3 py-1.5 font-semibold">
          <GitBranchIcon size={16} /> {tr(ui.kigali)}
        </span>
        <span className="text-muted rtl:rotate-180" aria-hidden="true"><ArrowLeftIcon size={16} /></span>
        <span className="inline-flex items-center gap-2 rounded border border-line bg-surface px-3 py-1.5 font-semibold">
          <GitBranchIcon size={16} /> {tr(ui.ndjamena)}
        </span>
        <span className="text-muted">{tr(ui.km)}</span>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 start-0 w-16 rtl:-scale-x-100" aria-hidden="true">
          <svg width="64" height={height} className="absolute inset-0 overflow-visible">
            {paths.map(({ k, d }) => (
              <path key={k} d={d} fill="none" stroke="var(--line)" strokeWidth="2.5" />
            ))}
          </svg>
          <motion.svg width="64" height={height} style={{ clipPath }} className="absolute inset-0 overflow-visible">
            {paths.map(({ k, d }) => (
              <path key={k} d={d} fill="none" stroke={lanes[k].color} strokeWidth="3" />
            ))}
          </motion.svg>
          {ys.map((y, i) => (
            <motion.span
              key={y}
              className="absolute h-4 w-4 rounded-full border-[3px] border-panel"
              style={{ left: lanes[ordered[i].kind].x * squeeze - 8, top: y - 8, background: lanes[ordered[i].kind].color }}
              initial={reduce ? false : { scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: "0px 0px -28% 0px" }}
              transition={{ type: "spring", stiffness: 420, damping: 14 }}
            />
          ))}
        </div>

        <ol ref={listRef} className="relative space-y-4 pb-12 ps-[3.1rem] sm:ps-24">
          {ordered.map((m) => (
            <motion.li
              key={`${m.period}-${m.org}`}
              initial={{ opacity: 0, x: language === "ar" ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -18% 0px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="box p-4 transition-colors sm:p-5 duration-300 hover:border-muted"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <h3 className="text-lg leading-snug sm:text-xl">{tr(m.title)}</h3>
                <span className="rounded-full border px-2.5 text-xs font-semibold leading-5" style={{ color: lanes[m.kind].color, borderColor: "currentColor" }}>
                  {tr(kindLabels[m.kind])}
                </span>
                <span className={`text-sm sm:ms-auto ${m.current ? "font-semibold text-success" : "text-muted"}`}>{localPeriod(m.period, language)}</span>
              </div>
              <p className="mt-0.5 text-[0.95rem] text-muted">{m.org}</p>
              <p className="mt-3 max-w-[70ch]">{tr(m.description)}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Journey;
