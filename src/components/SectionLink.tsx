"use client";

import type { ComponentProps } from "react";
import { goToSection } from "@/lib/scroll";

type Props = Omit<ComponentProps<"a">, "href"> & { to: string };

export function SectionLink({ to, onClick, ...props }: Props) {
  return (
    <a
      {...props}
      href={`#${to}`}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        onClick?.(event);
        goToSection(to);
      }}
    />
  );
}
