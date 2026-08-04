import { Suspense, type ReactNode } from "react";
import { useInView } from "../../hooks/useInView";
import { useIsMobile, useReducedMotion } from "../../hooks/useMediaQuery";

type SceneGateProps = {
  children: ReactNode;
  /** Positioning/layout classes for the wrapper (e.g. "absolute inset-0"). */
  className?: string;
  /** Static markup shown on mobile, reduced-motion, or before the scene mounts. */
  fallback?: ReactNode;
  /** Mount immediately instead of waiting to scroll into view (use above the fold). */
  eager?: boolean;
  /** How early to mount before the element enters the viewport. */
  rootMargin?: string;
};

/**
 * Shared gate for every 3D layer. It renders a wrapper element (always present,
 * so layout never shifts) and only mounts the R3F canvas when it is safe and
 * worthwhile to do so:
 *   - never on phones (<768px) — battery/perf,
 *   - never under prefers-reduced-motion — static states only,
 *   - only while on/near screen (unless `eager`) — off-screen scenes unmount.
 * In every disabled case the lightweight `fallback` is shown instead.
 */
export function SceneGate({
  children,
  className,
  fallback = null,
  eager = false,
  rootMargin = "280px",
}: SceneGateProps) {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const { ref, inView } = useInView<HTMLDivElement>(rootMargin);

  const enabled = !reducedMotion && !isMobile && (eager || inView);

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {enabled ? <Suspense fallback={fallback}>{children}</Suspense> : fallback}
    </div>
  );
}
