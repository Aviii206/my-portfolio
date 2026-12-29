"use client";

import Image from "next/image";
import { m } from "motion/react";
import { useRef, useState } from "react";
import { about } from "@/data/portfolio";
import { gsap, useGSAP } from "@/lib/gsap";
import { gentle, MOTION_OK } from "@/lib/motion";
import { buttonDark } from "./button";
import { Reveal } from "./Reveal";
import { SectionLink } from "./SectionLink";

// Final positions from Figma, as a share of the 253x313 card.
const slots = [
  { xPercent: -26.5, yPercent: 4, rotation: -17.32 },
  { xPercent: 0, yPercent: 0, rotation: 4.1 },
  { xPercent: 28, yPercent: 4, rotation: 18.08 },
];

export function About() {
  const root = useRef<HTMLElement>(null);
  const [front, setFront] = useState(about.photos.length - 1);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
      cards.forEach((card, i) => gsap.set(card, slots[i]));
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(cards, {
          xPercent: 0,
          yPercent: 0,
          rotation: 0,
          ease: "power1.out",
          scrollTrigger: { trigger: "[data-fan]", start: "top 90%", end: "top 35%", scrub: 0.6 },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      id="about"
      ref={root}
      tabIndex={-1}
      aria-labelledby="about-title"
      data-nav-theme="dark"
      className="bg-ink px-5 sm:px-10"
    >
      <div className="mx-auto grid min-h-svh max-w-[1080px] items-center gap-14 pt-28 pb-24 lg:grid-cols-[minmax(0,564px)_1fr] lg:gap-10">
        <div>
          <Reveal>
            <h2 id="about-title" className="text-base uppercase lg:font-extralight">
              About me
            </h2>
            <p className="mt-5 text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.22] font-extralight">
              {about.headline.before}
              <span className="text-accent">{about.headline.accent}</span>
              {about.headline.after}
            </p>
          </Reveal>
          <ul className="mt-9 space-y-5 text-lg lg:text-xl lg:font-extralight">
            {about.points.map((point, i) => (
              <li key={point}>
                <Reveal delay={0.08 * (i + 1)} className="flex items-start gap-6.5">
                  <Image src="/images/astroid.svg" alt="" width={17} height={27} unoptimized className="shrink-0" />
                  <span>{point}</span>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal delay={0.2} className="mt-14">
            <SectionLink to="contact" className={buttonDark}>
              Get in Touch →
            </SectionLink>
          </Reveal>
        </div>

        <div data-fan className="grid h-[min(105vw,376px)] place-items-center">
          {about.photos.map((photo, i) => (
            <div
              key={photo.src}
              data-card
              style={{ zIndex: front === i ? 3 : i }}
              className="col-start-1 row-start-1 w-[min(52vw,253px)]"
            >
              <m.button
                type="button"
                aria-pressed={front === i}
                aria-label={`Bring photo to front: ${photo.alt}`}
                onClick={() => setFront(i)}
                whileHover={{ y: -12 }}
                whileTap={{ scale: 0.98 }}
                transition={gentle}
                className="relative block aspect-[253/313] w-full overflow-hidden rounded-[26px] border border-black bg-[#d9d9d9]"
              >
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  sizes="(min-width: 64rem) 480px, 90vw"
                  style={{ objectPosition: photo.position }}
                  className="object-cover"
                />
              </m.button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
