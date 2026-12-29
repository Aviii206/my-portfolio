"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { nav, profile, type SectionId } from "@/data/portfolio";
import { gentle } from "@/lib/motion";
import { SectionLink } from "./SectionLink";

type Theme = "light" | "dark";

/** Reports the element currently crossing a thin horizontal band of the screen. */
function watchBand(selector: string, rootMargin: string, onHit: (el: HTMLElement) => void) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onHit(entry.target as HTMLElement);
      }
    },
    { rootMargin },
  );
  document.querySelectorAll(selector).forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}

export function Nav() {
  const [active, setActive] = useState<SectionId | null>(null);
  const [atTop, setAtTop] = useState(true);
  const [theme, setTheme] = useState<Theme>("light");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let current: HTMLElement | null = null;
    const apply = () => {
      if (current) setTheme(current.dataset.navTheme as Theme);
    };
    const stopTheme = watchBand("[data-nav-theme]", "-4% 0px -95% 0px", (el) => {
      current = el;
      apply();
    });
    // The hero switches from light to dark while it stays on screen.
    const heroPanel = document.querySelector<HTMLElement>("#top [data-nav-theme]");
    const mutations = new MutationObserver(() => {
      // Inside the hero, read the panel itself: `current` may be the dark intro left over from scrolling down.
      if (heroPanel && (!current || current.closest("#top"))) setTheme(heroPanel.dataset.navTheme as Theme);
      else apply();
    });
    if (heroPanel) mutations.observe(heroPanel, { attributeFilter: ["data-nav-theme"] });

    const stopActive = watchBand("main > section", "-45% 0px -54% 0px", (el) => {
      setAtTop(el.id === "top");
      setActive(el.id === "top" ? null : (el.id as SectionId));
    });
    return () => {
      stopTheme();
      stopActive();
      mutations.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 64rem)");
    const onWide = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const light = theme === "light" && !open;
  const surface = open
    ? "bg-ink border-white/10"
    : atTop
      ? "bg-transparent border-transparent"
      : light
        ? "bg-paper border-black/6"
        : "bg-ink border-white/6";
  const activeColor = light ? "text-accent-on-light" : "text-accent";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,color] duration-200 ease-out ${surface} ${light ? "text-black" : "text-white"}`}
    >
      <nav
        aria-label="Main"
        className={`flex items-center justify-between px-5 transition-[height] duration-200 ease-out sm:px-10 ${atTop ? "h-17 lg:h-22" : "h-17"}`}
      >
        <SectionLink
          to="top"
          aria-label={`${profile.name}, back to top`}
          className="font-logo text-[2rem] leading-none font-bold lg:text-[2.5rem]"
          onClick={() => setOpen(false)}
        >
          {profile.initials}
        </SectionLink>

        <ul className="hidden gap-[35px] text-base uppercase lg:flex">
          {nav.map(({ id, label }) => (
            <li key={id}>
              <SectionLink
                to={id}
                aria-current={active === id ? "true" : undefined}
                className={`inline-block py-2 transition-[color,opacity] duration-200 hover:opacity-60 ${active === id ? activeColor : ""}`}
              >
                {label}
              </SectionLink>
            </li>
          ))}
        </ul>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
          className="-mr-2.5 grid size-11 place-items-center focus-visible:-outline-offset-2 lg:hidden"
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.15 } }}
            transition={gentle}
            className="absolute inset-x-0 top-full max-h-[calc(100svh-4.25rem)] overflow-y-auto bg-ink px-5 pt-2 pb-8 text-white sm:px-10 lg:hidden"
          >
            <ul>
              {nav.map(({ id, label }) => (
                <li key={id} className="border-b border-white/10">
                  <SectionLink
                    to={id}
                    aria-current={active === id ? "true" : undefined}
                    onClick={() => setOpen(false)}
                    className={`block py-4 text-xl uppercase ${active === id ? "text-accent" : ""}`}
                  >
                    {label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
