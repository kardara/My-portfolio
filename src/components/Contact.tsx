import React, { useState } from "react";
import { useLanguage, type Localized } from "../contexts/LanguageContext";
import { profile } from "../data/profile";
import SectionHeading from "./ui/SectionHeading";

const ui = {
  title: { en: "Get in touch", fr: "Me contacter", ar: "تواصل معي" },
  subtitle: {
    en: "Tell me about a role, a project or an idea. I usually reply within a day.",
    fr: "Parlez-moi d'un poste, d'un projet ou d'une idée. Je réponds généralement sous 24 h.",
    ar: "حدثني عن وظيفة أو مشروع أو فكرة. عادةً أرد خلال يوم.",
  },
  name: { en: "Name", fr: "Nom", ar: "الاسم" },
  email: { en: "Email", fr: "E-mail", ar: "البريد الإلكتروني" },
  subject: { en: "Subject", fr: "Sujet", ar: "الموضوع" },
  message: { en: "Message", fr: "Message", ar: "الرسالة" },
  send: { en: "Send message", fr: "Envoyer le message", ar: "إرسال الرسالة" },
  sending: { en: "Sending…", fr: "Envoi…", ar: "جارٍ الإرسال…" },
  sent: { en: "Message sent. I'll get back to you soon.", fr: "Message envoyé. Je vous réponds bientôt.", ar: "تم إرسال الرسالة. سأرد عليك قريباً." },
  error: {
    en: "Your message wasn't sent. Try again, or email me at",
    fr: "Votre message n'a pas été envoyé. Réessayez ou écrivez-moi à",
    ar: "لم تُرسل رسالتك. حاول مجدداً أو راسلني على",
  },
  phone: { en: "Phone", fr: "Téléphone", ar: "الهاتف" },
  whatsapp: { en: "Start a chat", fr: "Démarrer une discussion", ar: "ابدأ محادثة" },
  meeting: { en: "Meeting", fr: "Rendez-vous", ar: "اجتماع" },
  calendar: { en: "Book on Google Calendar", fr: "Réserver sur Google Agenda", ar: "احجز عبر تقويم Google" },
  hours: { en: "Weekdays, 09:00 to 18:00 (CAT)", fr: "En semaine, de 9 h à 18 h (CAT)", ar: "أيام الأسبوع، 09:00 إلى 18:00 (CAT)" },
} satisfies Record<string, Localized>;

const empty = { name: "", email: "", subject: "", message: "" };

const Contact: React.FC = () => {
  const { tr } = useLanguage();
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (status !== "sending") setStatus("idle");
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/mzzgjpzr", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      setForm(empty);
      setStatus("sent");
    } catch (error) {
      console.error("Contact submission failed:", error);
      setStatus("error");
    }
  };

  const channels: { label: string; text: string; href: string; ltr?: boolean }[] = [
    { label: tr(ui.email), text: profile.email, href: `mailto:${profile.email}`, ltr: true },
    { label: "WhatsApp", text: tr(ui.whatsapp), href: profile.whatsapp },
    { label: tr(ui.phone), text: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, ltr: true },
    { label: tr(ui.meeting), text: tr(ui.calendar), href: profile.calendar },
    { label: "LinkedIn", text: "Abdoulaye Zakaria Djerou", href: profile.linkedin, ltr: true },
    { label: "GitHub", text: profile.handle, href: profile.github, ltr: true },
  ];

  const input = (name: "name" | "email" | "subject", type = "text", autoComplete?: string) => (
    <div>
      <label htmlFor={`contact-${name}`} className="mb-1.5 block font-semibold text-heading">{tr(ui[name])}</label>
      <input id={`contact-${name}`} name={name} type={type} value={form[name]} onChange={onChange} required autoComplete={autoComplete} className="field" />
    </div>
  );

  return (
    <section id="contact" className="section">
      <SectionHeading title={tr(ui.title)}>{tr(ui.subtitle)}</SectionHeading>

      <div className="grid gap-x-12 gap-y-16 lg:grid-cols-12">
        <form onSubmit={submit} className="space-y-5 lg:col-span-7">
          <div className="grid gap-5 sm:grid-cols-2">
            {input("name", "text", "name")}
            {input("email", "email", "email")}
          </div>
          {input("subject")}
          <div>
            <label htmlFor="contact-message" className="mb-1.5 block font-semibold text-heading">{tr(ui.message)}</label>
            <textarea id="contact-message" name="message" value={form.message} onChange={onChange} required rows={6} className="field block resize-y" />
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="submit" disabled={status === "sending"} className="btn-fill disabled:opacity-60">
              {tr(status === "sending" ? ui.sending : ui.send)}
            </button>
            <p role="status" className="font-medium text-heading">
              {status === "sent" && tr(ui.sent)}
              {status === "error" && (
                <>
                  {tr(ui.error)}{" "}
                  <a href={`mailto:${profile.email}`} className="link" dir="ltr">{profile.email}</a>
                </>
              )}
            </p>
          </div>
        </form>

        <div className="lg:col-span-5">
          <dl className="border-b border-line">
            {channels.map((c) => (
              <div key={c.label} className="grid grid-cols-[7rem_1fr] items-center gap-4 border-t border-line">
                <dt className="text-base text-muted">{c.label}</dt>
                <dd className="min-w-0">
                  <a
                    href={c.href}
                    {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="block break-words py-3.5 font-semibold text-heading transition-colors duration-200 hover:text-accent"
                  >
                    <bdi dir={c.ltr ? "ltr" : undefined}>{c.text}</bdi>
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-base text-muted">{tr(ui.hours)}</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
