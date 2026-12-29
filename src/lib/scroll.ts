import type Lenis from "lenis";

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y);
  else window.scrollTo(0, y);
}

/** Scrolls to a section and moves keyboard focus there. */
export function goToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  scrollToY(el.getBoundingClientRect().top + window.scrollY);
  el.focus({ preventScroll: true });
  history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
}
