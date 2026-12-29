"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { STAGE_QUERY } from "@/lib/motion";

type Card = { label: string; path: string; color: string };

/** Desktop: a wheel that turns with scroll. Everywhere else: a simple grid. */
export function SkillWheel({ cards, children }: { cards: Card[]; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const step = 360 / cards.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(STAGE_QUERY, () => {
        gsap.to("[data-wheel]", {
          rotation: 360 - step,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      id="skills"
      ref={root}
      tabIndex={-1}
      aria-labelledby="skills-title"
      data-nav-theme="dark"
      className="bg-ink stage:h-[240svh]"
    >
      <div className="px-5 py-28 sm:px-10 stage:sticky stage:top-0 stage:h-svh stage:overflow-clip stage:py-0">
        <div className="mx-auto max-w-[1080px] stage:flex stage:h-full stage:max-w-none stage:flex-col stage:justify-center stage:pt-17 stage:pl-[max(0px,calc(50vw-var(--u)*580))]">
          <div className="relative z-10 stage:w-[min(520px,calc(100vw-var(--u)*760))]">{children}</div>

          <div
            aria-hidden
            className="mt-12 stage:absolute stage:top-[calc(50%+var(--u)*5)] stage:right-0 stage:mt-0 stage:size-0"
          >
            <Disc size={964} className="bg-disc" />
            <Disc size={767} className="border border-line" />
            <ul
              data-wheel
              className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6 stage:absolute stage:block stage:size-0"
            >
              {cards.map((card, i) => (
                <li
                  key={card.label}
                  style={{ "--a": `${-i * step}deg` } as React.CSSProperties}
                  className="flex aspect-[263/179] flex-col items-center justify-center gap-2 rounded-xl border border-line bg-disc text-sm stage:absolute stage:-top-[calc(var(--u)*89.5)] stage:-left-[calc(var(--u)*131.5)] stage:w-[calc(var(--u)*263)] stage:[transform:rotate(var(--a))_translateX(calc(var(--u)*-508))] stage:gap-3 stage:rounded-[20px] stage:text-base"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill={card.color}
                    className="size-7 stage:size-[calc(var(--u)*72)]"
                  >
                    <path d={card.path} />
                  </svg>
                  {card.label}
                </li>
              ))}
            </ul>
            <Disc size={252} className="bg-black" />
            <Disc size={190} className="bg-[#4d4d4d]" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Disc({ size, className }: { size: number; className: string }) {
  return (
    <div
      style={{ "--d": `calc(var(--u) * ${size})` } as React.CSSProperties}
      className={`absolute -top-[calc(var(--d)/2)] -left-[calc(var(--d)/2)] hidden size-(--d) rounded-full stage:block ${className}`}
    />
  );
}
