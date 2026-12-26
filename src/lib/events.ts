import { scrollToId } from "./scroll";

/** Cross-component UI events, so any button can open an overlay or start a message. */
export const openCommandPalette = () => window.dispatchEvent(new Event("open-command-palette"));
export const openCvViewer = () => window.dispatchEvent(new Event("open-cv-viewer"));
export const openProject = (id: string) => window.dispatchEvent(new CustomEvent("open-project", { detail: id }));

/** Scroll to the contact form. With a real keyboard, also put the cursor in its first field. */
export const openContact = () => {
  scrollToId("contact");
  // on touch screens focusing would throw the on-screen keyboard over the section
  if (window.matchMedia("(pointer: coarse)").matches) return;
  window.setTimeout(() => document.getElementById("contact-subject")?.focus({ preventScroll: true }), 60);
};
