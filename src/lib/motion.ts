// Scroll-driven layouts only run when there is room for them, the visitor has
// not asked for reduced motion, and scripts are on. Keep this in sync with the
// `stage` variant in globals.css.
export const STAGE_QUERY =
  "(min-width: 64rem) and (min-height: 36rem) and (prefers-reduced-motion: no-preference) and (scripting: enabled)";

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

// Figma's "Gentle" easing, used by every transition in the prototype (~1.02s).
export const gentle = { type: "spring", stiffness: 100, damping: 15, mass: 1 } as const;
