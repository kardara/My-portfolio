import React, { useCallback, useEffect, useRef, useState } from "react";
import { Download, ExternalLink, X } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { asset, profile } from "../data/profile";
import Modal from "./ui/Modal";

const ui = {
  title: { en: "Curriculum Vitae", fr: "Curriculum Vitae", ar: "السيرة الذاتية" },
  download: { en: "Download PDF", fr: "Télécharger le PDF", ar: "تحميل PDF" },
  openTab: { en: "Open in a new tab", fr: "Ouvrir dans un nouvel onglet", ar: "فتح في علامة تبويب جديدة" },
  close: { en: "Close", fr: "Fermer", ar: "إغلاق" },
  page: { en: "Page", fr: "Page", ar: "صفحة" },
};

const pages = Array.from({ length: profile.cvPages }, (_, i) => i + 1);
const FILE_NAME = "CV-Abdoulaye-Zakaria-Djerou.pdf";

const Page: React.FC<{ n: number; label: string }> = ({ n, label }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <div
      data-page={n}
      className="relative w-full aspect-[210/297] overflow-hidden bg-white border border-line"
    >
      {!loaded && <div className="absolute inset-0 animate-pulse bg-gradient-to-b from-slate-100 to-slate-200" />}
      <img
        src={asset(`cv/page-${n}.jpg`)}
        srcSet={`${asset(`cv/page-sm-${n}.jpg`)} 760w, ${asset(`cv/page-${n}.jpg`)} 1400w`}
        sizes="(min-width: 900px) 820px, 100vw"
        alt={`${label} ${n}`}
        width={1400}
        height={1980}
        loading={n === 1 ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`relative block w-full h-full object-cover transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
};

const CvViewer: React.FC = () => {
  const { tr } = useLanguage();
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(1);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOpen = () => {
      setCurrent(1);
      setOpen(true);
    };
    window.addEventListener("open-cv-viewer", onOpen);
    return () => window.removeEventListener("open-cv-viewer", onOpen);
  }, []);

  /** The page whose top has passed the upper third of the viewer is the current one. */
  const onScroll = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const mark = el.getBoundingClientRect().top + el.clientHeight / 3;
    let page = 1;
    el.querySelectorAll<HTMLElement>("[data-page]").forEach((p) => {
      if (p.getBoundingClientRect().top <= mark) page = Number(p.dataset.page);
    });
    setCurrent(page);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  return (
    <Modal open={open} onClose={close} label={tr(ui.title)} className="h-[100dvh] w-full max-sm:rounded-none max-sm:border-0 sm:h-[94dvh] sm:w-[min(58rem,calc(100vw-3rem))]">
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-1 border-b border-line bg-panel px-2 py-1.5">
          <h2 className="min-w-0 flex-1 truncate ps-3 text-lg tracking-normal sm:ps-4">{tr(ui.title)}</h2>
          <span className="px-3 text-base tabular-nums text-muted" aria-live="polite">
            <span className="max-sm:sr-only">{tr(ui.page)} </span>
            {current} / {pages.length}
          </span>
          <a href={profile.cv} download={FILE_NAME} className="btn-fill !min-h-[2.75rem] !px-4 text-base">
            <Download size={18} aria-hidden="true" />
            <span className="max-sm:sr-only">{tr(ui.download)}</span>
          </a>
          <a href={profile.cv} target="_blank" rel="noopener noreferrer" aria-label={tr(ui.openTab)} title={tr(ui.openTab)} className="icon-btn">
            <ExternalLink size={19} className="rtl:-scale-x-100" />
          </a>
          <button onClick={close} aria-label={tr(ui.close)} className="icon-btn">
            <X size={20} />
          </button>
        </div>
        <div ref={scroller} onScroll={onScroll} tabIndex={0} className="flex-1 overflow-y-auto overscroll-contain bg-line/60">
          <div className="mx-auto w-full max-w-[820px] space-y-4 px-3 py-4 sm:space-y-6 sm:px-8 sm:py-8">
            {pages.map((n) => (
              <Page key={n} n={n} label={tr(ui.page)} />
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default CvViewer;
