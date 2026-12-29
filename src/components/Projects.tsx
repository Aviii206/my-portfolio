"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { m } from "motion/react";
import { useRef, type FocusEvent } from "react";
import { plannedProjects, projects, type Project } from "@/data/portfolio";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { gentle, STAGE_QUERY } from "@/lib/motion";
import { scrollToY } from "@/lib/scroll";

/** Desktop: vertical scroll moves the cards sideways. Everywhere else they stack. */
export function Projects() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(STAGE_QUERY, () => {
        const section = root.current!;
        const row = track.current!;
        const distance = () => Math.max(0, row.scrollWidth - document.documentElement.clientWidth);
        const size = () => {
          section.style.height = `${innerHeight + distance()}px`;
        };
        size();
        ScrollTrigger.addEventListener("refreshInit", size);
        const tween = gsap.to(row, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        });
        trigger.current = tween.scrollTrigger ?? null;
        return () => {
          ScrollTrigger.removeEventListener("refreshInit", size);
          section.style.height = "";
          trigger.current = null;
        };
      });
    },
    { scope: root },
  );

  // Keep the card with keyboard focus on screen.
  const onFocus = (event: FocusEvent) => {
    const st = trigger.current;
    const card = (event.target as HTMLElement).closest<HTMLElement>("[data-project]");
    if (!st || !card || !(event.target as HTMLElement).matches(":focus-visible")) return;
    scrollToY(Math.min(st.end, st.start + Math.max(0, card.offsetLeft - 96)));
  };

  return (
    <section
      id="projects"
      ref={root}
      tabIndex={-1}
      aria-labelledby="projects-title"
      data-nav-theme="dark"
      className="bg-ink"
    >
      <div className="px-5 py-28 sm:px-10 stage:sticky stage:top-0 stage:flex stage:h-svh stage:flex-col stage:justify-center stage:overflow-clip stage:px-0 stage:pt-17 stage:pb-0">
        <h2
          id="projects-title"
          className="mx-auto max-w-[1080px] text-base uppercase lg:font-extralight stage:mx-0 stage:max-w-none stage:pl-25"
        >
          Projects that I’ve worked upon →
        </h2>
        <div
          ref={track}
          onFocus={onFocus}
          className="mx-auto mt-7 grid max-w-[1080px] gap-6 md:grid-cols-2 stage:relative stage:mx-0 stage:flex stage:h-[min(560px,calc(100svh-150px))] stage:w-max stage:max-w-none stage:gap-[62px] stage:px-24"
        >
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
          <div
            data-project
            className="flex flex-col justify-center rounded-xl border border-dashed border-line p-6.5 stage:w-[401px]"
          >
            <h3 className="text-2xl font-medium">Planned</h3>
            <p className="mt-2 text-base">Projects I will be working on next.</p>
            <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {plannedProjects.map((name) => (
                <li key={name} className="py-3.5 text-lg">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <m.article
      data-project
      whileHover={{ y: -8 }}
      transition={gentle}
      className="flex flex-col rounded-xl bg-panel p-5 sm:px-6.5 sm:pt-5 sm:pb-6 stage:w-[401px]"
    >
      <div className="relative aspect-[348/241] overflow-hidden rounded-[11px] bg-[#3c3c3c] stage:aspect-auto stage:max-h-[241px] stage:min-h-0 stage:flex-1">
        {project.image && (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 64rem) 348px, (min-width: 48rem) 45vw, 90vw"
            className="object-cover object-top"
          />
        )}
        {project.pipeline && (
          <ol className="flex h-full flex-col justify-center gap-2 px-6 text-sm">
            {project.pipeline.map((stepName, i) => (
              <li key={stepName} className="flex items-center gap-3 rounded-md bg-ink px-3 py-1.5">
                <span aria-hidden className="text-muted-dark">
                  {i + 1}
                </span>
                {stepName}
              </li>
            ))}
          </ol>
        )}
      </div>
      <p className="mt-4 flex justify-between gap-4 text-sm text-[#b3b3b3]">
        <span>{project.date}</span>
        {project.status && <span className="text-white">{project.status}</span>}
      </p>
      <h3 className="mt-1 text-2xl font-medium">{project.title}</h3>
      <p className="mt-2 text-base leading-snug">{project.description}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Built with">
        {project.stack.map((tech) => (
          <li key={tech} className="rounded-[10px] border border-[#525252] px-2.5 py-1 text-sm">
            {tech}
          </li>
        ))}
      </ul>
      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className="mt-auto inline-flex items-center gap-1 self-start pt-4 text-base font-normal underline-offset-4 hover:underline"
        >
          Live demo<span className="sr-only"> of {project.title} (opens in a new tab)</span>
          <ArrowUpRight aria-hidden size={18} />
        </a>
      )}
    </m.article>
  );
}
