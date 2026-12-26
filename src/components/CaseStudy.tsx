import React, { useEffect, useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLanguage, type Localized } from "../contexts/LanguageContext";
import type { Project } from "../data/projects";
import Modal from "./ui/Modal";
import { RegistrationFlow, SosFigure } from "./ui/ProjectFigures";

const ui = {
  challenge: { en: "The challenge", fr: "Le défi", ar: "التحدي" },
  approach: { en: "The approach", fr: "L'approche", ar: "النهج" },
  role: { en: "My role", fr: "Mon rôle", ar: "دوري" },
  highlights: { en: "Highlights", fr: "Points forts", ar: "أبرز النقاط" },
  stack: { en: "Built with", fr: "Technologies", ar: "التقنيات" },
  live: { en: "Visit live site", fr: "Voir le site", ar: "زيارة الموقع" },
  code: { en: "Source code", fr: "Code source", ar: "الشيفرة المصدرية" },
  private: { en: "Private repository", fr: "Dépôt privé", ar: "مستودع خاص" },
  close: { en: "Close", fr: "Fermer", ar: "إغلاق" },
  prev: { en: "Previous project", fr: "Projet précédent", ar: "المشروع السابق" },
  next: { en: "Next project", fr: "Projet suivant", ar: "المشروع التالي" },
} satisfies Record<string, Localized>;

const CaseStudy: React.FC<{ project: Project | null; onClose: () => void; onStep: (delta: number) => void }> = ({
  project,
  onClose,
  onStep,
}) => {
  const { tr, language } = useLanguage();
  const scroller = useRef<HTMLDivElement>(null);
  const id = project?.id;

  useEffect(() => {
    if (!id) return;
    scroller.current?.scrollTo(0, 0);
    const forward = language === "ar" ? "ArrowLeft" : "ArrowRight";
    const back = language === "ar" ? "ArrowRight" : "ArrowLeft";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === forward) onStep(1);
      if (e.key === back) onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [id, language, onStep]);

  const sections = [
    { label: ui.challenge, body: project?.problem },
    { label: ui.approach, body: project?.solution },
    { label: ui.role, body: project?.role },
  ].filter((s): s is { label: Localized; body: Localized } => Boolean(s.body));

  return (
    <Modal open={!!project} onClose={onClose} label={project?.title ?? ""} className="h-[100dvh] w-full max-sm:rounded-none max-sm:border-0 sm:h-fit sm:w-[min(60rem,calc(100vw-3rem))]">
      {project && (
        <div className="flex h-full flex-col sm:max-h-[92dvh]">
          <div className="flex items-center justify-end border-b border-line bg-panel px-2 py-1">
            <p className="me-auto truncate ps-3 text-base text-muted sm:ps-8">
              {tr(project.context)}{language === "ar" ? "، " : ", "}{project.year}
            </p>
            <button onClick={() => onStep(-1)} aria-label={tr(ui.prev)} className="icon-btn">
              <ChevronLeft size={20} className="rtl:rotate-180" />
            </button>
            <button onClick={() => onStep(1)} aria-label={tr(ui.next)} className="icon-btn">
              <ChevronRight size={20} className="rtl:rotate-180" />
            </button>
            <button onClick={onClose} aria-label={tr(ui.close)} className="icon-btn">
              <X size={20} />
            </button>
          </div>

          <div ref={scroller} className="flex-1 overflow-y-auto overscroll-contain px-[1.125rem] py-7 sm:px-10 sm:py-10">
            <h2 className="text-3xl font-extrabold [font-stretch:112%] sm:text-5xl">{project.title}</h2>
            <p className="mt-5 max-w-2xl text-lg">{tr(project.summary)}</p>

            {(project.demo || project.github || project.isPrivate) && (
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-fill">
                    {tr(ui.live)} <ArrowUpRight size={18} className="rtl:-scale-x-100" aria-hidden="true" />
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-line">
                    {tr(ui.code)}
                  </a>
                )}
                {project.isPrivate && <span className="text-muted">{tr(ui.private)}</span>}
              </div>
            )}

            {project.image && (
              <img src={project.image} alt="" className="mt-8 w-full sm:mt-10 rounded border border-line" />
            )}
            {project.id === "safe-ride" && (
              <div className="box mt-10">
                <SosFigure />
              </div>
            )}

            <dl className="mt-10 border-b border-line">
              {sections.map((s) => (
                <div key={s.label.en} className="grid gap-2 border-t border-line py-6 sm:grid-cols-[12rem_1fr]">
                  <dt className="font-bold text-heading">{tr(s.label)}</dt>
                  <dd className="max-w-[65ch]">{tr(s.body)}</dd>
                </div>
              ))}
              {project.id === "auca-ims" && (
                <div className="border-t border-line py-8">
                  <RegistrationFlow />
                </div>
              )}
              <div className="grid gap-2 border-t border-line py-6 sm:grid-cols-[12rem_1fr]">
                <dt className="font-bold text-heading">{tr(ui.highlights)}</dt>
                <dd>
                  <ul className="list-disc space-y-1.5 ps-5 marker:text-accent">
                    {project.highlights.map((h) => (
                      <li key={h.en}>{tr(h)}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="grid gap-2 border-t border-line py-6 sm:grid-cols-[12rem_1fr]">
                <dt className="font-bold text-heading">{tr(ui.stack)}</dt>
                <dd>{project.stack.join(language === "ar" ? "، " : ", ")}</dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default CaseStudy;
