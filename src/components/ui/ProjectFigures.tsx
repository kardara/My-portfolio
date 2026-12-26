import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Cpu, Smartphone } from "lucide-react";
import { useLanguage, type Localized } from "../../contexts/LanguageContext";

const stages: Localized[] = [
  { en: "Pending", fr: "En attente", ar: "قيد الانتظار" },
  { en: "Student", fr: "Étudiant", ar: "الطالب" },
  { en: "Department", fr: "Département", ar: "القسم" },
  { en: "Registrar", fr: "Scolarité", ar: "التسجيل" },
  { en: "Finance", fr: "Finances", ar: "المالية" },
];

const flowLabel: Localized = {
  en: "AUCA IMS: how one course registration gets approved",
  fr: "AUCA IMS : comment une inscription aux cours est validée",
  ar: "نظام AUCA IMS: كيف يُعتمد تسجيل واحد في المقررات",
};

/** The five validation stages of a registration in AUCA IMS. */
export const RegistrationFlow: React.FC = () => {
  const { tr, language } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, margin: "-15%" });
  const reduce = useReducedMotion();
  const on = seen || reduce;

  return (
    <figure ref={ref}>
      <figcaption className="mb-5 text-lg font-semibold text-heading">{tr(flowLabel)}</figcaption>
      <ol className="relative grid gap-4 sm:grid-cols-5 sm:gap-0">
        {/* the line runs through the markers: down on phones, across from sm */}
        <span aria-hidden="true" className="absolute start-[5px] top-3 bottom-3 w-0.5 bg-line sm:start-0 sm:end-[calc(20%-0.75rem)] sm:bottom-auto sm:top-[5px] sm:h-0.5 sm:w-auto" />
        <motion.span
          aria-hidden="true"
          className="absolute end-[calc(20%-0.75rem)] start-0 top-[5px] hidden h-0.5 bg-success sm:block"
          style={{ originX: language === "ar" ? 1 : 0 }}
          initial={false}
          animate={{ scaleX: on ? 1 : 0 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
        {stages.map((s) => (
          <li key={s.en} className="relative flex items-center gap-4 font-semibold text-heading sm:block">
            <span aria-hidden="true" className="block h-3 w-3 shrink-0 rounded-full bg-success sm:mb-3" />
            {tr(s)}
          </li>
        ))}
      </ol>
    </figure>
  );
};

const sos = {
  board: { en: "Wearable", fr: "Boîtier porté", ar: "الجهاز القابل للارتداء" },
  boardText: {
    en: "A press or a shout triggers the alert",
    fr: "Un appui ou un cri déclenche l'alerte",
    ar: "ضغطة أو صرخة تطلق التنبيه",
  },
  phone: { en: "Phone", fr: "Téléphone", ar: "الهاتف" },
  phoneText: {
    en: "Siren, vibration and GPS until someone accepts",
    fr: "Sirène, vibration et GPS jusqu'à acceptation",
    ar: "صفارة واهتزاز وموقع حتى القبول",
  },
  out: { en: "Alert over Bluetooth", fr: "Alerte Bluetooth", ar: "تنبيه عبر البلوتوث" },
  back: { en: "Accepted, LED turns green", fr: "Accepté, la LED passe au vert", ar: "تم القبول، ويصبح الضوء أخضر" },
};

/** The two-way Bluetooth exchange in SafeRide SOS, which has no screenshot. */
export const SosFigure: React.FC = () => {
  const { tr } = useLanguage();
  const device = "flex flex-col gap-3 rounded border border-line bg-surface p-5";
  return (
    <figure className="grid h-full items-center gap-5 bg-panel p-5 sm:grid-cols-[1fr_auto_1fr] sm:p-8">
      <div className={device}>
        <Cpu size={28} className="text-success" aria-hidden="true" />
        <p className="font-bold text-heading">{tr(sos.board)}</p>
        <p className="text-base text-muted">{tr(sos.boardText)}</p>
      </div>
      <div className="flex flex-col gap-4 text-sm text-ink sm:w-36">
        <p>
          <ArrowRight className="mb-1 rotate-90 text-success sm:rotate-0 sm:rtl:rotate-180" aria-hidden="true" />
          {tr(sos.out)}
        </p>
        <p>
          <ArrowLeft className="mb-1 rotate-90 text-success sm:rotate-0 sm:rtl:rotate-180" aria-hidden="true" />
          {tr(sos.back)}
        </p>
      </div>
      <div className={device}>
        <Smartphone size={28} className="text-success" aria-hidden="true" />
        <p className="font-bold text-heading">{tr(sos.phone)}</p>
        <p className="text-base text-muted">{tr(sos.phoneText)}</p>
      </div>
    </figure>
  );
};
