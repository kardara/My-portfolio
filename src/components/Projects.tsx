import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { LinkExternalIcon, LockIcon, RepoIcon } from "@primer/octicons-react";
import { useLanguage, type Localized } from "../contexts/LanguageContext";
import { useMediaQuery } from "../lib/useMediaQuery";
import { categoryLabels, projects, type Project } from "../data/projects";
import { profile } from "../data/profile";
import CaseStudy from "./CaseStudy";
import GitHubActivity from "./GitHubActivity";
import { RegistrationFlow, SosFigure } from "./ui/ProjectFigures";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const ui = {
  title: { en: "Projects", fr: "Projets", ar: "المشاريع" },
  subtitle: {
    en: "Systems used at a university, sites for clients in Chad, and a piece of hardware.",
    fr: "Des systèmes utilisés dans une université, des sites pour des clients au Tchad et un objet connecté.",
    ar: "أنظمة تُستخدم في جامعة، ومواقع لعملاء في تشاد، وجهاز إلكتروني.",
  },
  caseStudy: { en: "Read the case study", fr: "Lire l'étude de cas", ar: "اقرأ دراسة الحالة" },
  live: { en: "Live site", fr: "Voir le site", ar: "زيارة الموقع" },
  public: { en: "Public", fr: "Public", ar: "عام" },
  private: { en: "Private", fr: "Privé", ar: "خاص" },
  more: { en: "More projects", fr: "Autres projets", ar: "مشاريع أخرى" },
} satisfies Record<string, Localized>;

/** GitHub's language colours, for the dot under each project. */
const dot: Record<string, string> = {
  TypeScript: "#3178c6", JavaScript: "#f1e05a", Java: "#b07219", Dart: "#00b4ab", "C#": "#178600", PHP: "#4f5d95", "C++": "#f34b7d",
};
const mainLanguage = (p: Project) => p.stack.find((s) => dot[s]);

const LanguageDot: React.FC<{ project: Project }> = ({ project }) => {
  const lang = mainLanguage(project);
  return lang ? (
    <span className="inline-flex items-center gap-1.5">
      <span className="h-3 w-3 rounded-full" style={{ background: dot[lang] }} aria-hidden="true" />
      {lang}
    </span>
  ) : null;
};

/** Says whether the code is open; projects with neither a repo nor the private flag say nothing. */
const Visibility: React.FC<{ project: Project }> = ({ project }) => {
  const { tr } = useLanguage();
  if (project.isPrivate) return <span className="pill"><LockIcon size={12} /> {tr(ui.private)}</span>;
  return project.github ? <span className="pill">{tr(ui.public)}</span> : null;
};

type StackCardProps = { project: Project; index: number; count: number; progress: MotionValue<number>; onOpen: () => void };

/** A repository card that sticks to the top and shrinks back as the next one slides over it. */
const StackCard: React.FC<StackCardProps> = ({ project, index, count, progress, onOpen }) => {
  const { tr } = useLanguage();
  const reduce = useReducedMotion();
  // cards only stack on wide screens; elsewhere they simply follow each other
  const stacks = useMediaQuery("(min-width: 1024px)");
  const from = (index + 0.35) / count;
  const scale = useTransform(progress, [from, 1], [1, reduce ? 1 : 1 - (count - 1 - index) * 0.045]);
  const dim = useTransform(progress, [from, Math.min(1, from + 0.3)], [1, index === count - 1 || reduce ? 1 : 0.72]);
  const filter = useMotionTemplate`brightness(${dim})`;

  return (
    <div className="lg:sticky lg:pb-[14vh]" style={{ top: `calc(4.25rem + ${index * 0.9}rem)` }}>
      <motion.article style={stacks ? { scale, filter } : undefined} className="box origin-top lg:shadow-[0_-8px_40px_-12px_rgb(1_4_9/0.25)] lg:flex lg:h-[clamp(29rem,calc(100vh-9.5rem),34rem)] lg:flex-col">
        <div className="box-head">
          <span className="text-muted" aria-hidden="true"><RepoIcon size={17} /></span>
          <p className="min-w-0 truncate font-mono text-sm" dir="ltr">
            <span className="max-sm:hidden">{profile.handle} / </span>
            <strong>{project.id}</strong>
          </p>
          <Visibility project={project} />
          <span className="ms-auto shrink-0 text-muted">{project.year}</span>
        </div>

        <div className="grid min-h-0 flex-1 lg:grid-cols-[5fr_7fr]">
          <div className="flex flex-col p-5 sm:p-8">
            <h3 className="text-3xl [font-stretch:110%] sm:text-4xl">{project.title}</h3>
            <p className="mt-4 text-muted lg:line-clamp-5">{tr(project.summary)}</p>
            <ul className="mt-5 flex flex-wrap gap-2" dir="ltr">
              {project.stack.slice(0, 5).map((s) => (
                <li key={s} className="rounded-full bg-accent/10 px-3 py-0.5 text-sm font-medium text-accent">{s}</li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-2.5 pt-7 sm:gap-3">
              <button onClick={onOpen} aria-label={`${tr(ui.caseStudy)}: ${project.title}`} className="btn-fill whitespace-nowrap max-sm:flex-1 max-sm:px-3">{tr(ui.caseStudy)}</button>
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`${tr(ui.live)}: ${project.title}`} className="btn-line whitespace-nowrap max-sm:flex-1 max-sm:px-3">
                  {tr(ui.live)} <LinkExternalIcon size={16} />
                </a>
              )}
            </div>
          </div>
          <div className="min-h-0 overflow-hidden border-line bg-panel max-lg:border-t lg:border-s">
            {project.image ? (
              <button onClick={onOpen} tabIndex={-1} aria-hidden="true" className="group block h-full w-full overflow-hidden">
                <img
                  src={project.image}
                  alt=""
                  loading="lazy"
                  width={1200}
                  height={750}
                  className="h-full w-full object-cover object-top max-lg:aspect-[8/5] max-lg:h-auto transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </button>
            ) : (
              <SosFigure />
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
};

const Projects: React.FC = () => {
  const { tr } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });
  const close = useCallback(() => setOpenId(null), []);
  const step = useCallback(
    (delta: number) =>
      setOpenId((id) => {
        const i = projects.findIndex((p) => p.id === id);
        return projects[(i + delta + projects.length) % projects.length].id;
      }),
    [],
  );

  // Opened from the command palette
  useEffect(() => {
    const onOpen = (e: Event) => setOpenId((e as CustomEvent<string>).detail);
    window.addEventListener("open-project", onOpen);
    return () => window.removeEventListener("open-project", onOpen);
  }, []);

  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section border-t border-line">
      <SectionHeading title={tr(ui.title)} icon={RepoIcon}>{tr(ui.subtitle)}</SectionHeading>

      <div ref={stackRef} className="relative space-y-8 lg:space-y-0">
        {featured.map((p, i) => (
          <StackCard key={p.id} project={p} index={i} count={featured.length} progress={scrollYProgress} onOpen={() => setOpenId(p.id)} />
        ))}
      </div>

      <Reveal className="box mt-8 p-6 sm:p-9 lg:mt-0">
        <RegistrationFlow />
      </Reveal>

      <h3 className="mb-5 mt-14 text-2xl sm:mt-20">{tr(ui.more)}</h3>
      {/* a swipeable row on phones, a grid from sm */}
      <ul
        data-row
        className="grid gap-4 max-sm:-mx-[var(--gutter)] max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:gap-3 max-sm:overflow-x-auto max-sm:overflow-y-hidden max-sm:overscroll-x-contain max-sm:scroll-px-[var(--gutter)] max-sm:px-[var(--gutter)] max-sm:pb-2 max-sm:[scrollbar-width:none] sm:grid-cols-2 lg:grid-cols-3"
      >
        {rest.map((p, i) => (
          <li key={p.id} className="max-sm:w-[82%] max-sm:shrink-0 max-sm:snap-start">
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <button
                onClick={() => setOpenId(p.id)}
                className="box group flex h-full w-full flex-col p-5 text-start transition duration-300 ease-out hover:-translate-y-1.5 hover:border-accent hover:shadow-xl"
              >
                <span className="flex w-full items-center gap-2">
                  <span className="text-muted" aria-hidden="true"><RepoIcon size={16} /></span>
                  <span className="min-w-0 flex-1 text-lg font-semibold leading-snug text-accent group-hover:underline">{p.title}</span>
                </span>
                <span className="mt-2.5 line-clamp-3 text-[0.95rem] text-muted">{tr(p.summary)}</span>
                <span className="mt-auto flex w-full flex-wrap items-center gap-x-4 gap-y-1 pt-5 text-sm text-muted">
                  <LanguageDot project={p} />
                  <span>{tr(categoryLabels[p.category])}</span>
                  <span className="ms-auto">{p.year}</span>
                </span>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-14 sm:mt-20">
        <GitHubActivity />
      </Reveal>

      <CaseStudy project={projects.find((p) => p.id === openId) ?? null} onClose={close} onStep={step} />
    </section>
  );
};

export default Projects;
