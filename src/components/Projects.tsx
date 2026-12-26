import React, { useCallback, useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage, type Localized } from "../contexts/LanguageContext";
import { categoryLabels, projects, type Project } from "../data/projects";
import SectionHeading from "./ui/SectionHeading";
import CaseStudy from "./CaseStudy";
import GitHubActivity from "./GitHubActivity";
import { RegistrationFlow, SosFigure } from "./ui/ProjectFigures";

const ui = {
  title: { en: "Selected work", fr: "Projets choisis", ar: "أعمال مختارة" },
  subtitle: {
    en: "Systems in daily use at a university, sites for clients in Chad, and a piece of hardware.",
    fr: "Des systèmes utilisés chaque jour dans une université, des sites pour des clients au Tchad et un objet connecté.",
    ar: "أنظمة تُستخدم يومياً في جامعة، ومواقع لعملاء في تشاد، وجهاز إلكتروني.",
  },
  caseStudy: { en: "Read the case study", fr: "Lire l'étude de cas", ar: "اقرأ دراسة الحالة" },
  live: { en: "Visit live site", fr: "Voir le site", ar: "زيارة الموقع" },
  more: { en: "More projects", fr: "Autres projets", ar: "مشاريع أخرى" },
} satisfies Record<string, Localized>;

type CardProps = { project: Project; onOpen: () => void };

const Meta: React.FC<{ project: Project }> = ({ project }) => {
  const { tr, language } = useLanguage();
  return (
    <p className="text-base text-muted">
      {tr(project.context)}
      {language === "ar" ? "، " : ", "}
      {project.year}
    </p>
  );
};

const Actions: React.FC<CardProps> = ({ project, onOpen }) => {
  const { tr } = useLanguage();
  return (
    <div className="mt-6 flex flex-wrap gap-x-7">
      <button onClick={onOpen} aria-label={`${tr(ui.caseStudy)}: ${project.title}`} className="link min-h-[2.75rem]">
        {tr(ui.caseStudy)}
      </button>
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${tr(ui.live)}: ${project.title}`}
          className="link inline-flex min-h-[2.75rem] items-center gap-1"
        >
          {tr(ui.live)} <ArrowUpRight size={17} className="rtl:-scale-x-100" aria-hidden="true" />
        </a>
      )}
    </div>
  );
};

/** The screenshot opens the case study too, but the text button is the one keyboards and screen readers get. */
const Shot: React.FC<CardProps & { className?: string }> = ({ project, onOpen, className = "" }) => (
  <button onClick={onOpen} tabIndex={-1} aria-hidden="true" className={`group block w-full overflow-hidden border border-line bg-panel ${className}`}>
    <img
      src={project.image}
      alt=""
      loading="lazy"
      width={1200}
      height={750}
      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  </button>
);

const byId = (id: string) => projects.find((p) => p.id === id)!;

const Projects: React.FC = () => {
  const { tr } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(null);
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

  const ims = byId("auca-ims");
  const sos = byId("safe-ride");
  const pair = [byId("auca-website"), byId("haggar-royal")];
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section">
      <SectionHeading title={tr(ui.title)}>{tr(ui.subtitle)}</SectionHeading>

      <div className="space-y-20 sm:space-y-28">
        <article>
          <div className="grid gap-x-12 gap-y-7 lg:grid-cols-12 lg:items-center">
            <Shot project={ims} onOpen={() => setOpenId(ims.id)} className="aspect-[2/1] lg:col-span-7" />
            <div className="lg:col-span-5">
              <h3 className="text-3xl sm:text-4xl">{ims.title}</h3>
              <div className="mt-3">
                <Meta project={ims} />
              </div>
              <p className="mt-5 text-lg">{tr(ims.summary)}</p>
              <Actions project={ims} onOpen={() => setOpenId(ims.id)} />
            </div>
          </div>
          <div className="mt-10 border-t border-line pt-7">
            <RegistrationFlow />
          </div>
        </article>

        <div className="grid gap-x-12 gap-y-20 md:grid-cols-2">
          {pair.map((p) => (
            <article key={p.id}>
              <Shot project={p} onOpen={() => setOpenId(p.id)} className="aspect-[16/10]" />
              <h3 className="mt-7 text-2xl sm:text-3xl">{p.title}</h3>
              <div className="mt-3">
                <Meta project={p} />
              </div>
              <p className="mt-4">{tr(p.summary)}</p>
              <Actions project={p} onOpen={() => setOpenId(p.id)} />
            </article>
          ))}
        </div>

        <article className="grid border border-line lg:grid-cols-12">
          <div className="p-6 sm:p-10 lg:col-span-5">
            <h3 className="text-3xl sm:text-4xl">{sos.title}</h3>
            <div className="mt-3">
              <Meta project={sos} />
            </div>
            <p className="mt-5">{tr(sos.summary)}</p>
            <Actions project={sos} onOpen={() => setOpenId(sos.id)} />
          </div>
          <div className="border-t border-line lg:col-span-7 lg:border-s lg:border-t-0">
            <SosFigure />
          </div>
        </article>

        <div>
          <h3 className="mb-6 text-2xl sm:text-3xl">{tr(ui.more)}</h3>
          <ul className="border-b border-line">
            {rest.map((p) => (
              <li key={p.id}>
                <button
                  onClick={() => setOpenId(p.id)}
                  className="group flex w-full flex-wrap gap-x-4 gap-y-1 border-t border-line py-5 text-start md:grid md:grid-cols-12 md:gap-x-6 md:items-baseline"
                >
                  <span className="text-xl font-semibold text-heading transition-colors duration-200 group-hover:text-accent max-md:w-full md:col-span-5">
                    {p.title}
                  </span>
                  <span className="text-base text-muted max-md:w-full md:col-span-4">{p.stack.slice(0, 3).join(", ")}</span>
                  <span className="text-base text-muted md:col-span-2">{tr(categoryLabels[p.category])}</span>
                  <span className="text-base tabular-nums text-muted md:text-end">{p.year}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <GitHubActivity />
      </div>

      <CaseStudy project={projects.find((p) => p.id === openId) ?? null} onClose={close} onStep={step} />
    </section>
  );
};

export default Projects;
