import { useEffect, useState } from "react";

/**
 * Subscribe to a CSS media query. Initialises synchronously from
 * window.matchMedia so the first render already reflects the correct state
 * (no flash), then updates on change.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window !== "undefined" && "matchMedia" in window
      ? window.matchMedia(query).matches
      : false,
  );

  useEffect(() => {
    if (typeof window === "undefined" || !("matchMedia" in window)) return;
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

/** True when the user has requested reduced motion. */
export const useReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)");

/** True on small/phone viewports, where heavy 3D layers are disabled. */
export const useIsMobile = () => useMediaQuery("(max-width: 767px)");
