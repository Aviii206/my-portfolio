"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";
import { gentle } from "@/lib/motion";

type Props = { children: ReactNode; className?: string; delay?: number };

/** Entrance used across sections. Without JavaScript the content is just visible. */
export function Reveal({ children, className, delay = 0 }: Props) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ ...gentle, delay }}
    >
      {children}
    </m.div>
  );
}
