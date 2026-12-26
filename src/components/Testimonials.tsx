import React from "react";
import { CommentDiscussionIcon } from "@primer/octicons-react";
import { useLanguage } from "../contexts/LanguageContext";
import { testimonials } from "../data/testimonials";
import SectionHeading from "./ui/SectionHeading";

const ui = {
  title: { en: "Kind words", fr: "Ils en parlent", ar: "كلمات طيبة" },
  subtitle: {
    en: "From people I've built with, taught, and worked for.",
    fr: "De personnes avec qui j'ai construit, que j'ai formées, ou pour qui j'ai travaillé.",
    ar: "من أشخاص بنيت معهم ودرّستهم وعملت لديهم.",
  },
};

/** Hidden until src/data/testimonials.ts has entries. */
const Testimonials: React.FC = () => {
  const { tr } = useLanguage();
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="section border-t border-line">
      <SectionHeading title={tr(ui.title)} icon={CommentDiscussionIcon}>{tr(ui.subtitle)}</SectionHeading>
      <div className="grid gap-12 md:grid-cols-2">
        {testimonials.map((t) => (
          <figure key={t.name} className="border-t border-line pt-6">
            <blockquote className="text-xl font-medium leading-relaxed text-heading">{tr(t.quote)}</blockquote>
            <figcaption className="mt-5 text-base text-muted">
              {t.href ? (
                <a href={t.href} target="_blank" rel="noopener noreferrer" className="link">{t.name}</a>
              ) : (
                <span className="font-semibold text-heading">{t.name}</span>
              )}
              , {t.role}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
