import Lenis from "lenis";

/** Height of the sticky tab bar, in px, plus a little air. */
const OFFSET = 72;

let lenis: Lenis | null = null;

/** Smooth wheel scrolling plus smooth jumps for every in-page link. Returns a clean-up. */
export const startSmoothScroll = () => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) lenis = new Lenis({ autoRaf: true, lerp: 0.1, wheelMultiplier: 1.05 });

  const onClick = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const link = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]');
    const id = link?.hash.slice(1);
    // the skip link keeps its native behaviour, which also moves focus
    if (!id || id === "main" || !document.getElementById(id)) return;
    e.preventDefault();
    window.history.replaceState(null, "", `#${id}`);
    scrollToId(id);
  };
  document.addEventListener("click", onClick);
  // the page is drawn after the browser looks for the #section in the address, so jump there now
  const release = window.location.hash.length > 1 ? holdOnSection(window.location.hash.slice(1)) : undefined;
  return () => {
    release?.();
    document.removeEventListener("click", onClick);
    lenis?.destroy();
    lenis = null;
  };
};

/** Jump to a section and stay on it while the page above is still loading, or until the visitor takes over. */
const holdOnSection = (id: string) => {
  const align = () => {
    const el = document.getElementById(id);
    if (!el || id === "home") return;
    const top = el.getBoundingClientRect().top + window.scrollY - OFFSET;
    if (lenis) {
      lenis.resize();
      lenis.scrollTo(top, { immediate: true, force: true });
    } else window.scrollTo({ top });
  };
  const observer = new ResizeObserver(align);
  const inputs = ["wheel", "touchstart", "pointerdown", "keydown"];
  const release = () => {
    observer.disconnect();
    window.clearTimeout(timer);
    inputs.forEach((type) => window.removeEventListener(type, release));
  };
  const timer = window.setTimeout(release, 8000);
  inputs.forEach((type) => window.addEventListener(type, release, { passive: true }));
  observer.observe(document.body);
  return release;
};

export const scrollToId = (id: string) => {
  // wait a beat, so a dialog that is closing has released the page first
  window.setTimeout(() => {
    const el = document.getElementById(id);
    if (!el) return;
    const target = () => (id === "home" ? 0 : el.getBoundingClientRect().top + window.scrollY - OFFSET);
    if (!lenis) return window.scrollTo({ top: target() });
    lenis.scrollTo(target(), {
      duration: 1.3,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      // something on the way may have loaded and changed height: settle on where the section is now
      onComplete: () => Math.abs(target() - window.scrollY) > 4 && lenis?.scrollTo(target(), { duration: 0.3 }),
    });
  }, 40);
};

/** Hold the page still while a dialog is open. */
export const lockScroll = () => {
  lenis?.stop();
  document.documentElement.style.overflow = "hidden";
  return () => {
    document.documentElement.style.overflow = "";
    lenis?.start();
  };
};
