"use client";

import Lenis from "lenis";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { MOTION_OK } from "@/lib/motion";
import { setLenis } from "@/lib/scroll";

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const lenis = new Lenis();
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(lenis);
      return () => {
        gsap.ticker.remove(tick);
        setLenis(null);
        lenis.destroy();
      };
    });

    // The projects track gets its height from script, so a deep link such as
    // #contact is re-applied once the page has loaded and the layout is final.
    const applyHash = () => {
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        document.getElementById(location.hash.slice(1))?.scrollIntoView();
      });
    };
    if (location.hash) {
      if (document.readyState === "complete") applyHash();
      else window.addEventListener("load", applyHash, { once: true });
    }
    return () => {
      window.removeEventListener("load", applyHash);
      mm.revert();
    };
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
