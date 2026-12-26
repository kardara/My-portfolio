import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarIcon, CheckIcon, CommentIcon, CopyIcon, DeviceMobileIcon, IssueOpenedIcon, MailIcon, PaperAirplaneIcon, type Icon } from "@primer/octicons-react";
import { Github, Linkedin } from "lucide-react";
import { useLanguage, type Localized } from "../contexts/LanguageContext";
import { profile } from "../data/profile";
import Identicon from "./ui/Identicon";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const ui = {
  title: { en: "Let's talk", fr: "Discutons", ar: "لنتحدث" },
  subtitle: {
    en: "Open an issue. It lands straight in my inbox.",
    fr: "Ouvrez un ticket. Il arrive directement dans ma boîte mail.",
    ar: "افتح طلباً، وسيصل مباشرة إلى بريدي.",
  },
  author: { en: "Author", fr: "Auteur", ar: "صاحب الموقع" },
  hello: {
    en: "Hi, thanks for scrolling this far. Are you hiring, starting a project, or just curious about something you saw here?",
    fr: "Bonjour, et merci d'être arrivé jusqu'ici. Vous recrutez, vous lancez un projet, ou quelque chose ici vous a intrigué ?",
    ar: "مرحباً، وشكراً لوصولك إلى هنا. هل تبحث عن مطور، أو تبدأ مشروعاً، أو لفت انتباهك شيء هنا؟",
  },
  hello2: {
    en: "Pick a label and write me a few lines. English, French or Arabic all work. I usually reply within a day.",
    fr: "Choisissez une étiquette et écrivez-moi quelques lignes, en français, en anglais ou en arabe. Je réponds généralement sous 24 h.",
    ar: "اختر تصنيفاً واكتب لي بضعة أسطر، بالعربية أو الفرنسية أو الإنجليزية. عادةً أرد خلال يوم.",
  },
  topic: { en: "Label", fr: "Étiquette", ar: "التصنيف" },
  subject: { en: "Title", fr: "Titre", ar: "العنوان" },
  message: { en: "Message", fr: "Message", ar: "الرسالة" },
  name: { en: "Your name", fr: "Votre nom", ar: "اسمك" },
  email: { en: "Your email", fr: "Votre e-mail", ar: "بريدك الإلكتروني" },
  you: { en: "You", fr: "Vous", ar: "أنت" },
  send: { en: "Send message", fr: "Envoyer le message", ar: "إرسال الرسالة" },
  sending: { en: "Sending…", fr: "Envoi…", ar: "جارٍ الإرسال…" },
  shortcut: { en: "or Ctrl + Enter", fr: "ou Ctrl + Entrée", ar: "أو Ctrl + Enter" },
  justNow: { en: "commented just now", fr: "à l'instant", ar: "الآن" },
  sent: { en: "Message sent. I'll reply to", fr: "Message envoyé. Je répondrai à", ar: "تم إرسال الرسالة. سأرد على" },
  again: { en: "Write another message", fr: "Écrire un autre message", ar: "كتابة رسالة أخرى" },
  error: {
    en: "Your message wasn't sent. Try again, or email me at",
    fr: "Votre message n'a pas été envoyé. Réessayez ou écrivez-moi à",
    ar: "لم تُرسل رسالتك. حاول مجدداً أو راسلني على",
  },
  time: { en: "My time in Kigali", fr: "Mon heure à Kigali", ar: "الوقت عندي في كيغالي" },
  inHours: { en: "Within my usual hours", fr: "Pendant mes heures habituelles", ar: "ضمن ساعات عملي المعتادة" },
  offHours: { en: "Outside my usual hours, so a reply may take longer", fr: "En dehors de mes heures habituelles, la réponse peut tarder", ar: "خارج ساعات عملي المعتادة، وقد يتأخر الرد" },
  hours: { en: "Weekdays, 09:00 to 18:00 (CAT)", fr: "En semaine, de 9 h à 18 h (CAT)", ar: "أيام الأسبوع، 09:00 إلى 18:00 (CAT)" },
  direct: { en: "Rather skip the form?", fr: "Sans passer par le formulaire ?", ar: "تفضّل التواصل مباشرة؟" },
  whatsapp: { en: "Chat on WhatsApp", fr: "Discuter sur WhatsApp", ar: "الدردشة عبر واتساب" },
  calendar: { en: "Book a meeting", fr: "Réserver un rendez-vous", ar: "احجز اجتماعاً" },
  copy: { en: "Copy email address", fr: "Copier l'adresse e-mail", ar: "نسخ البريد الإلكتروني" },
  copied: { en: "Copied", fr: "Copié", ar: "تم النسخ" },
} satisfies Record<string, Localized>;

/** Picking a label also suggests a title, as long as the visitor hasn't written their own. */
const topics: { id: string; label: Localized; title: Localized; color: string }[] = [
  { id: "job", label: { en: "job offer", fr: "offre d'emploi", ar: "عرض عمل" }, title: { en: "A role you might like", fr: "Un poste qui pourrait vous plaire", ar: "وظيفة قد تناسبك" }, color: "var(--done)" },
  { id: "project", label: { en: "new project", fr: "nouveau projet", ar: "مشروع جديد" }, title: { en: "I need something built", fr: "J'ai un projet à réaliser", ar: "لدي مشروع أريد تنفيذه" }, color: "var(--accent)" },
  { id: "research", label: { en: "research", fr: "recherche", ar: "بحث" }, title: { en: "A research idea", fr: "Une idée de recherche", ar: "فكرة بحثية" }, color: "var(--warm)" },
  { id: "hello", label: { en: "just saying hi", fr: "un simple bonjour", ar: "مجرد تحية" }, title: { en: "Hello!", fr: "Bonjour !", ar: "مرحباً!" }, color: "var(--success)" },
];

const empty = { name: "", email: "", subject: "", message: "" };
type Form = typeof empty;

const Label: React.FC<{ topic: (typeof topics)[number]; on?: boolean }> = ({ topic, on = true }) => {
  const { tr } = useLanguage();
  return (
    <span
      className="inline-flex items-center rounded-full border px-3.5 py-1 text-sm font-semibold transition-colors duration-200"
      style={{ color: topic.color, borderColor: on ? topic.color : "var(--line)", background: on ? `color-mix(in srgb, ${topic.color} 16%, transparent)` : undefined }}
    >
      {tr(topic.label)}
    </span>
  );
};

/** One comment in the thread: an avatar on the line, and a box pointing at it. */
const Comment: React.FC<{ avatar: React.ReactNode; head: React.ReactNode; children: React.ReactNode }> = ({ avatar, head, children }) => (
  <div className="relative sm:ps-[4.5rem]">
    <div className="absolute start-0 top-0 hidden h-12 w-12 overflow-hidden rounded-full border border-line bg-surface sm:block">{avatar}</div>
    <div className="relative rounded border border-line bg-surface">
      <span aria-hidden="true" className="absolute -start-[7px] top-4 hidden h-3 w-3 rotate-45 border-b border-l border-line bg-panel rtl:rotate-[225deg] sm:block" />
      <div className="relative flex min-h-[3rem] flex-wrap items-center gap-x-2.5 gap-y-1 rounded-t border-b border-line bg-panel px-4 py-2 text-sm">
        <span className="h-7 w-7 overflow-hidden rounded-full sm:hidden">{avatar}</span>
        {head}
      </div>
      {children}
    </div>
  </div>
);

/** Clock for Kigali, and whether it falls within working hours there. */
const useKigaliTime = (language: string) => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 10_000);
    return () => window.clearInterval(id);
  }, []);
  // Rwanda is on UTC+2 all year
  const local = new Date(now.getTime() + 2 * 3_600_000);
  const day = local.getUTCDay();
  const hour = local.getUTCHours();
  return {
    time: new Intl.DateTimeFormat(language === "ar" ? "ar-u-nu-latn" : language, { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "Africa/Kigali" }).format(now),
    weekday: new Intl.DateTimeFormat(language, { weekday: "long", timeZone: "Africa/Kigali" }).format(now),
    working: day >= 1 && day <= 5 && hour >= 9 && hour < 18,
  };
};

const Sidebar: React.FC = () => {
  const { tr, language } = useLanguage();
  const { time, weekday, working } = useKigaliTime(language);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  const row = "group flex min-h-[3.25rem] w-full items-center gap-3 px-4 text-start font-semibold text-heading transition-colors duration-200 hover:bg-panel hover:text-accent";
  const links: { icon: Icon; text: string; href: string; ltr?: boolean }[] = [
    { icon: CommentIcon, text: tr(ui.whatsapp), href: profile.whatsapp },
    { icon: CalendarIcon, text: tr(ui.calendar), href: profile.calendar },
    { icon: DeviceMobileIcon, text: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, ltr: true },
  ];

  return (
    <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
      <div>
        <h3 className="text-sm font-semibold tracking-normal text-muted">{tr(ui.time)}</h3>
        <p className="mt-1 flex items-baseline gap-3">
          <span className="font-mono text-5xl font-bold tabular-nums tracking-tight text-heading" dir="ltr">{time}</span>
          <span className="text-muted">{weekday}</span>
        </p>
        <p className="mt-2 flex items-start gap-2 text-[0.95rem]">
          <span className={`mt-[0.45em] h-2.5 w-2.5 shrink-0 rounded-full ${working ? "bg-success" : "bg-warm"}`} aria-hidden="true" />
          {tr(working ? ui.inHours : ui.offHours)}
        </p>
        <p className="mt-1 ps-[1.125rem] text-sm text-muted">{tr(ui.hours)}</p>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold tracking-normal text-muted">{tr(ui.direct)}</h3>
        <ul className="box divide-y divide-line">
          <li className="flex">
            <a href={`mailto:${profile.email}`} className={`${row} min-w-0 flex-1`}>
              <span className="text-muted" aria-hidden="true"><MailIcon size={18} /></span>
              <bdi className="truncate">{profile.email}</bdi>
            </a>
            <button
              onClick={() => navigator.clipboard?.writeText(profile.email).then(() => setCopied(true)).catch(() => undefined)}
              aria-label={tr(copied ? ui.copied : ui.copy)}
              title={tr(copied ? ui.copied : ui.copy)}
              className="grid w-12 shrink-0 place-items-center border-s border-line text-muted transition-colors duration-200 hover:bg-panel hover:text-heading"
            >
              {copied ? <CheckIcon size={18} className="text-success" /> : <CopyIcon size={18} />}
            </button>
          </li>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={row}>
                <span className="text-muted" aria-hidden="true"><l.icon size={18} /></span>
                <bdi dir={l.ltr ? "ltr" : undefined}>{l.text}</bdi>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-line !px-3 text-[0.95rem]"><Linkedin size={18} aria-hidden="true" /> LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-line !px-3 text-[0.95rem]"><Github size={18} aria-hidden="true" /> GitHub</a>
        </div>
      </div>
      <p role="status" className="sr-only">{copied && tr(ui.copied)}</p>
    </aside>
  );
};

const Contact: React.FC = () => {
  const { tr, language } = useLanguage();
  const [form, setForm] = useState<Form>(empty);
  const [topicId, setTopicId] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [posted, setPosted] = useState<(Form & { topicId: string | null }) | null>(null);
  const topic = topics.find((t) => t.id === topicId);
  const postedTopic = topics.find((t) => t.id === posted?.topicId);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (status === "error") setStatus("idle");
  };

  const pick = (next: (typeof topics)[number]) => {
    const id = next.id === topicId ? null : next.id;
    setTopicId(id);
    setForm((f) => {
      const suggested = !f.subject.trim() || topics.some((t) => Object.values(t.title).includes(f.subject));
      return suggested ? { ...f, subject: id ? tr(next.title) : "" } : f;
    });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const website = new FormData(e.currentTarget as HTMLFormElement).get("website");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, topic: topicId, website }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setPosted({ ...form, topicId });
      // keep the name and email, in case there is a second message
      setForm((f) => ({ ...f, subject: "", message: "" }));
      setTopicId(null);
      setStatus("idle");
    } catch (error) {
      console.error("Contact submission failed:", error);
      setStatus("error");
    }
  };

  const input = (name: "name" | "email" | "subject", type = "text", autoComplete?: string) => (
    <div>
      <label htmlFor={`contact-${name}`} className="mb-1.5 block text-[0.95rem] font-semibold text-heading">{tr(ui[name])}</label>
      <input id={`contact-${name}`} name={name} type={type} value={form[name]} onChange={onChange} required maxLength={name === "name" ? 100 : 200} autoComplete={autoComplete} className="field" />
    </div>
  );

  return (
    <section id="contact" className="section border-t border-line">
      <SectionHeading title={tr(ui.title)} icon={IssueOpenedIcon}>{tr(ui.subtitle)}</SectionHeading>

      <div className="grid gap-x-14 gap-y-14 lg:grid-cols-[1fr_20rem]">
        <div className="relative space-y-6">
          {/* the thread the comments hang on */}
          <span aria-hidden="true" className="absolute inset-y-4 start-[calc(1.5rem-1px)] hidden w-0.5 bg-line sm:block" />

          <Reveal>
            <Comment
              avatar={<img src={profile.photo} alt="" width={48} height={48} loading="lazy" className="h-full w-full object-cover" />}
              head={
                <>
                  <strong className="text-heading"><bdi>{language === "ar" ? profile.nameAr : profile.name}</bdi></strong>
                  <span className="pill ms-auto">{tr(ui.author)}</span>
                </>
              }
            >
              <div className="space-y-3 p-4 text-lg sm:p-5">
                <p>{tr(ui.hello)}</p>
                <p>{tr(ui.hello2)}</p>
              </div>
            </Comment>
          </Reveal>

          <div aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {posted ? (
                <motion.div
                  key="posted"
                  initial={{ opacity: 0, y: 40, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  className="space-y-6"
                >
                  <Comment
                    avatar={<Identicon seed={posted.name} className="h-full w-full" />}
                    head={
                      <>
                        <strong className="text-heading"><bdi>{posted.name}</bdi></strong>
                        <span className="text-muted">{tr(ui.justNow)}</span>
                      </>
                    }
                  >
                    <div className="p-4 sm:p-5">
                      <div className="flex flex-wrap items-center gap-3">
                        <p className="break-words text-xl font-bold text-heading" dir="auto">{posted.subject}</p>
                        {postedTopic && <Label topic={postedTopic} />}
                      </div>
                      <p className="mt-2 whitespace-pre-wrap break-words" dir="auto">{posted.message}</p>
                    </div>
                  </Comment>
                  <div className="relative flex flex-wrap items-center gap-x-3 gap-y-3 sm:ps-[4.5rem]">
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 14, delay: 0.35 }}
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-fill text-white sm:absolute sm:start-1.5"
                      aria-hidden="true"
                    >
                      <CheckIcon size={18} />
                    </motion.span>
                    <p className="flex-1 basis-52 font-medium">
                      {tr(ui.sent)} <bdi className="font-bold text-heading">{posted.email}</bdi>
                    </p>
                    <button onClick={() => setPosted(null)} className="btn-line">{tr(ui.again)}</button>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="form" exit={{ opacity: 0, y: -16, transition: { duration: 0.2 } }}>
                  <Reveal>
                    <Comment
                      avatar={<Identicon seed={form.name} className="h-full w-full" />}
                      head={<strong className="text-heading"><bdi>{form.name.trim() || tr(ui.you)}</bdi></strong>}
                    >
                      <form
                        onSubmit={submit}
                        onKeyDown={(e) => {
                          if ((e.ctrlKey || e.metaKey) && e.key === "Enter") e.currentTarget.requestSubmit();
                        }}
                        className="space-y-5 p-4 sm:p-5"
                      >
                        {/* a trap for bots; people never see or reach it */}
                        <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                        <fieldset>
                          <legend className="mb-1 text-[0.95rem] font-semibold text-heading">{tr(ui.topic)}</legend>
                          <div className="flex flex-wrap gap-x-2">
                            {topics.map((t) => (
                              <button
                                key={t.id}
                                type="button"
                                aria-pressed={topicId === t.id}
                                onClick={() => pick(t)}
                                className="flex min-h-[2.75rem] items-center rounded-full transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
                              >
                                <Label topic={t} on={topic === t} />
                              </button>
                            ))}
                          </div>
                        </fieldset>
                        {input("subject")}
                        <div>
                          <label htmlFor="contact-message" className="mb-1.5 block text-[0.95rem] font-semibold text-heading">{tr(ui.message)}</label>
                          <textarea id="contact-message" name="message" value={form.message} onChange={onChange} required maxLength={5000} rows={5} data-lenis-prevent dir="auto" className="field block resize-y" />
                        </div>
                        <div className="grid gap-5 sm:grid-cols-2">
                          {input("name", "text", "name")}
                          {input("email", "email", "email")}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                          <button type="submit" disabled={status === "sending"} className="btn-fill group disabled:opacity-60 max-sm:w-full">
                            {tr(status === "sending" ? ui.sending : ui.send)}
                            <span className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden="true">
                              <PaperAirplaneIcon size={16} />
                            </span>
                          </button>
                          <span className="hidden text-sm text-muted lg:inline">{tr(ui.shortcut)}</span>
                        </div>
                        {status === "error" && (
                          <p role="alert" className="rounded border border-warm bg-warm/10 px-4 py-3 font-medium text-heading">
                            {tr(ui.error)}{" "}
                            <a href={`mailto:${profile.email}`} className="link" dir="ltr">{profile.email}</a>
                          </p>
                        )}
                      </form>
                    </Comment>
                  </Reveal>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <Reveal delay={0.12} className="lg:h-full">
          <Sidebar />
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
