"use client";

import Image from "next/image";
import { useRef } from "react";
import type { TimelineEntry } from "@/data/portfolio";
import { gsap, useGSAP } from "@/lib/gsap";
import { MOTION_OK } from "@/lib/motion";
import { Reveal } from "./Reveal";

const ROW = 429; // distance between rows in Figma
const LEFT = 106;
const RIGHT = 907;
const R = 100;

/** The S-shaped line from Figma, for any number of rows. */
function linePath(rows: number) {
  let d = `M ${LEFT} 17`;
  for (let i = 1; i < rows; i++) {
    const y = ROW * i - 71;
    const [from, to, dir] = i % 2 ? [LEFT, RIGHT, 1] : [RIGHT, LEFT, -1];
    d += ` V ${y - R} Q ${from} ${y} ${from + R * dir} ${y} H ${to - R * dir} Q ${to} ${y} ${to} ${y + R}`;
  }
  return `${d} V ${ROW * (rows - 1) + 252}`;
}

type Props = { id: string; title: string; entries: TimelineEntry[]; className?: string };

export function Timeline({ id, title, entries, className = "" }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const scrollTrigger = {
          trigger: "[data-rows]",
          start: "top 75%",
          end: "bottom 65%",
          scrub: 0.6,
        };
        // GSAP rounds this to whole pixels, hence a path length of 1000, not 1.
        if (root.current!.querySelector("[data-line=curve]")) {
          gsap.fromTo(
            "[data-line=curve]",
            { strokeDashoffset: 1000 },
            { strokeDashoffset: 0, ease: "none", scrollTrigger },
          );
        }
        gsap.fromTo("[data-line=straight]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger });
      });
    },
    { scope: root },
  );

  return (
    <section
      id={id}
      ref={root}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      data-nav-theme="light"
      className={`bg-paper px-5 text-black sm:px-10 ${className}`}
    >
      <div className="mx-auto max-w-[1000px]">
        <Reveal>
          <h2 id={`${id}-title`} className="text-[clamp(2.5rem,11vw,4rem)] leading-[1.22] font-extralight uppercase">
            {title}
          </h2>
        </Reveal>

        <div data-rows className="relative mt-12 wide:mt-[140px]">
          {entries.length > 1 && (
            <svg
              aria-hidden
              width={1000}
              height={ROW * (entries.length - 1) + 260}
              fill="none"
              className="absolute top-0 left-0 hidden wide:block"
            >
              <path data-line="curve" d={linePath(entries.length)} pathLength={1000} strokeDasharray="1000" stroke="#6d6d6d" />
            </svg>
          )}
          <span
            data-line="straight"
            aria-hidden
            className={`absolute top-0 bottom-0 left-0 w-px origin-top bg-[#6d6d6d] ${entries.length > 1 ? "wide:hidden" : "wide:left-[106px]"}`}
          />

          <ol className="space-y-16 pl-6 sm:pl-10 wide:space-y-0 wide:pl-0">
            {entries.map((entry, i) => (
              <Row key={entry.title.join(" ")} entry={entry} flipped={i % 2 === 1} fixed={entries.length > 1} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Row({ entry, flipped, fixed }: { entry: TimelineEntry; flipped: boolean; fixed: boolean }) {
  return (
    <li className={fixed ? "wide:h-[429px] wide:last:h-[260px]" : ""}>
      <Reveal
        className={`flex flex-col gap-7 md:flex-row md:items-center md:gap-10 wide:w-[777px] wide:items-start wide:gap-[89px] ${flipped ? "wide:ml-3 wide:flex-row-reverse" : "wide:ml-[212px]"}`}
      >
        <div className="relative size-36 shrink-0 overflow-hidden rounded-full bg-[#d9d9d9] shadow-[0_4px_22px_rgb(0_0_0/0.25)] sm:size-44 wide:size-[244px]">
          <Image
            src={entry.image.src}
            alt={entry.image.alt}
            fill
            sizes="(min-width: 70rem) 440px, 320px"
            style={{ objectPosition: entry.image.position }}
            className="object-cover"
          />
        </div>

        <div className={`flex flex-col gap-[7px] wide:w-[444px] wide:shrink-0 wide:pt-[5px] ${flipped ? "wide:items-end wide:text-right" : ""}`}>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-base uppercase">
            <span className="rounded-full border border-black px-[31px] py-[9px]">{entry.label}</span>
            <span>{entry.period}</span>
          </p>
          <h3 className="text-[clamp(1.75rem,8vw,3rem)] leading-[1.22] font-medium wide:whitespace-nowrap">
            {entry.title.map((line) => (
              <span key={line} className="block">
                {line}{" "}
              </span>
            ))}
          </h3>
          <p className="text-base font-medium text-muted-light uppercase">{entry.place}</p>
          {entry.summary && <p className="text-base text-muted-light">{entry.summary}</p>}
          {entry.points && (
            <ul className="mt-3 list-disc space-y-3 pl-5 text-base text-muted-light">
              {entry.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
        </div>
      </Reveal>
    </li>
  );
}
