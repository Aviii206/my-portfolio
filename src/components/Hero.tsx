"use client";

import Image from "next/image";
import { useRef } from "react";
import { profile } from "@/data/portfolio";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { STAGE_QUERY } from "@/lib/motion";
import { scrollToY } from "@/lib/scroll";
import { buttonDark, buttonLight } from "./button";
import { SectionLink } from "./SectionLink";

const PORTRAIT_FADE = "linear-gradient(to bottom, black 70%, transparent 100%)";
const BLUR_FADE = "linear-gradient(to top, black 0%, transparent 100%)";

/**
 * Figma frames 1 to 3. On desktop they play as one scroll sequence: portrait
 * over the name, name and portrait slide apart, then the dark intro appears.
 * Everywhere else the light and dark parts simply stack.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(STAGE_QUERY, () => {
        const panel = root.current!.querySelector<HTMLElement>("[data-hero=panel]")!;
        const intro = root.current!.querySelector<HTMLElement>("[data-hero=intro]")!;
        const u = (n: number) => () => Math.min(innerWidth / 1280, innerHeight / 832) * n;

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            const t = tl.time();
            panel.dataset.navTheme = t > 1.3 ? "dark" : "light";
            intro.style.pointerEvents = t > 1.5 ? "auto" : "none";
          },
        });
        tl.to("[data-hero=name]", { x: u(-230), duration: 1 }, 0)
          .to(
            "[data-hero=portrait]",
            { x: u(250), scale: 1.08, transformOrigin: "50% 100%", duration: 1 },
            0,
          )
          .to("[data-hero=dark]", { opacity: 1, duration: 0.6, ease: "none" }, 1.05)
          .to("[data-hero=glow]", { opacity: 1, duration: 0.6, ease: "none" }, 1.05)
          // On short screens the label would sit under the buttons, so it fades out.
          .to(
            "[data-hero=role]",
            { color: "#ffffff", opacity: () => (innerHeight < 720 ? 0 : 1), duration: 0.4, ease: "none" },
            1.05,
          )
          .fromTo(intro, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "none" }, 1.35)
          .fromTo(
            "[data-hero=line]",
            { y: 40 },
            { y: 0, duration: 0.5, stagger: 0.06, ease: "power2.out" },
            1.35,
          )
          .to({}, { duration: 0.3 });
        trigger.current = tl.scrollTrigger ?? null;

        return () => {
          trigger.current = null;
          panel.dataset.navTheme = "light";
          intro.style.pointerEvents = "";
        };
      });
    },
    { scope: root },
  );

  // Tabbing to a button that has not appeared yet scrolls to where it has.
  const revealIntro = () => {
    const st = trigger.current;
    if (st && st.progress < 0.9) scrollToY(st.end);
  };

  return (
    <section id="top" ref={root} tabIndex={-1} aria-label="Introduction" className="stage:h-[260svh]">
      <div className="stage:sticky stage:top-0 stage:h-svh stage:overflow-clip">
        <div
          data-hero="panel"
          data-nav-theme="light"
          className="relative flex min-h-svh flex-col overflow-clip bg-paper pt-24 text-heading stage:absolute stage:inset-0 stage:block stage:pt-0"
        >
          <h1
            data-hero="name"
            className="px-5 text-center text-[min(18vw,12svh)] leading-[1.22] font-semibold uppercase stage:absolute stage:bottom-[calc(var(--u)*153)] stage:left-1/2 stage:-ml-[calc(var(--u)*312)] stage:w-[calc(var(--u)*624)] stage:px-0 stage:text-[calc(var(--u)*128)] stage:whitespace-nowrap"
          >
            <span className="block font-extralight">Hello I’m</span>{" "}
            {profile.name.split(" ").map((word) => (
              <span key={word} className="block">
                {word}{" "}
              </span>
            ))}
          </h1>

          <div data-hero="dark" className="absolute inset-0 hidden bg-ink opacity-0 stage:block" />

          <p
            data-hero="role"
            className="mt-3 text-center text-base text-[#19191b] uppercase sm:text-xl stage:absolute stage:bottom-[calc(var(--u)*51)] stage:left-10 stage:z-10 stage:mt-0 stage:text-left"
          >
            <span className="block">{profile.role}</span> <span className="block">{profile.location}</span>
          </p>

          <div
            data-hero="portrait"
            className="relative mx-auto mt-auto w-full max-w-[min(40rem,58svh)] pt-6 stage:absolute stage:bottom-0 stage:left-1/2 stage:-ml-[calc(var(--u)*350)] stage:w-[calc(var(--u)*700)] stage:max-w-none stage:pt-0"
          >
            <div
              data-hero="glow"
              className="absolute top-[-22%] left-[13%] hidden aspect-square w-[80%] bg-[radial-gradient(closest-side,rgb(255_255_255/0.2),transparent)] opacity-0 stage:block"
            />
            <Image
              src={profile.portrait.src}
              alt={profile.portrait.alt}
              width={1295}
              height={1214}
              preload
              fetchPriority="high"
              sizes="(min-width: 64rem) 55vw, min(100vw, 58vh)"
              className="relative h-auto w-full"
              style={{ maskImage: PORTRAIT_FADE, WebkitMaskImage: PORTRAIT_FADE }}
            />
            {/* Blurs the lower body; the blur fades out toward the top so there is no hard edge. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] backdrop-blur-md"
              style={{ maskImage: BLUR_FADE, WebkitMaskImage: BLUR_FADE }}
            />
          </div>
        </div>

        <div
          data-hero="intro"
          data-nav-theme="dark"
          onFocus={revealIntro}
          className="bg-ink px-5 py-20 text-white sm:px-10 lg:pl-[max(2.5rem,calc(50%-540px))] stage:pl-0 stage:pointer-events-none stage:absolute stage:top-[calc(50%-var(--u)*224)] stage:left-[calc(50%-var(--u)*540)] stage:bg-transparent stage:p-0 stage:opacity-0"
        >
          <p
            data-hero="line"
            className="text-[clamp(2rem,9.5vw,3rem)] leading-[1.22] font-bold stage:text-[max(2.25rem,calc(var(--u)*48))]"
          >
            <span className="block">Building digital</span> <span className="block">experiences</span>{" "}
            <span className="block">
              that are <span className="text-[#737373]">fast,</span>
            </span>{" "}
            <span className="block text-[#737373]">intuitive,</span>{" "}
            <span className="block">
              and <span className="text-[#737373]">impactful.</span>
            </span>
          </p>
          <p
            data-hero="line"
            className="mt-3 max-w-[34rem] text-lg stage:w-[calc(var(--u)*574)] stage:max-w-[36rem] stage:text-xl stage:font-extralight"
          >
            {profile.intro}
          </p>
          <div data-hero="line" className="mt-9 flex flex-wrap gap-4 sm:gap-6.5">
            <SectionLink to="projects" className={buttonLight}>
              View Projects →
            </SectionLink>
            <a href={profile.resume} download className={buttonDark}>
              Download Resume →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
