/** Cross-component UI events, so any button can open an overlay or start a message. */
export const openCommandPalette = () => window.dispatchEvent(new Event("open-command-palette"));
export const openCvViewer = () => window.dispatchEvent(new Event("open-cv-viewer"));

/** Scroll to the contact form and put the cursor in its first field. */
export const openContact = () => {
  document.getElementById("contact")?.scrollIntoView();
  document.getElementById("contact-name")?.focus({ preventScroll: true });
};
