import { useEffect, useRef, useState } from "react";

/**
 * Track whether an element is within (or near) the viewport. Used to mount
 * 3D canvases only while their section is on screen, so off-screen scenes
 * stop rendering entirely instead of burning frames in the background.
 *
 * `rootMargin` pre-loads the scene slightly before it scrolls into view.
 */
export function useInView<T extends Element>(rootMargin = "0px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, inView };
}
