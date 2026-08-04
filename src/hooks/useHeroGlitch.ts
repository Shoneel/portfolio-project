import type { RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

/**
 * Digital-signal glitch for the hero portrait. Two stacked channel-split copies
 * of the photo (red + cyan, isolated via SVG feColorMatrix filters) are offset
 * and sliced on top of the clean base image:
 *   - on load: a brief RGB-split + horizontal-slice burst that resolves (~0.5s),
 *   - idle: a very occasional, very short micro-pulse (desktop only).
 * Under reduced motion nothing runs and the clean static blob is shown.
 */
export function useHeroGlitch(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const base = root.querySelector<HTMLElement>('[data-glitch="base"]');
      const r = root.querySelector<HTMLElement>('[data-glitch="r"]');
      const c = root.querySelector<HTMLElement>('[data-glitch="c"]');
      if (!base || !r || !c) return;

      const isMobile = window.matchMedia("(max-width: 767px)").matches;

      // Persistent faint chromatic-aberration fringe the effect always settles to,
      // so the portrait reads as a live signal even between bursts.
      const REST_R = { x: -4, y: 0, opacity: 0.32 };
      const REST_C = { x: 4, y: 0, opacity: 0.32 };

      // --- Load-in: strong RGB split + horizontal slice displacement ---
      const intro = gsap.timeline();
      intro.set([r, c], { opacity: 1 });
      intro.to(
        r,
        {
          keyframes: {
            x: [-18, 14, -11, 7, REST_R.x],
            y: [6, -4, 3, -1, 0],
            clipPath: ["inset(0 0 62% 0)", "inset(34% 0 30% 0)", "inset(58% 0 6% 0)", "inset(18% 0 40% 0)", "inset(0 0 0 0)"],
            easeEach: "steps(1)",
          },
          duration: 0.58,
        },
        0,
      );
      intro.to(
        c,
        {
          keyframes: {
            x: [18, -14, 11, -7, REST_C.x],
            y: [-6, 4, -3, 1, 0],
            clipPath: ["inset(50% 0 10% 0)", "inset(12% 0 52% 0)", "inset(40% 0 20% 0)", "inset(64% 0 4% 0)", "inset(0 0 0 0)"],
            easeEach: "steps(1)",
          },
          duration: 0.58,
        },
        0,
      );
      intro.to(base, { keyframes: { x: [0, -9, 11, -6, 3, 0], easeEach: "steps(1)" }, duration: 0.5 }, 0);
      intro.to(r, { opacity: REST_R.opacity, duration: 0.16 }, 0.56);
      intro.to(c, { opacity: REST_C.opacity, duration: 0.16 }, 0.56);

      // --- Idle pulse (desktop only): stronger, every 4-7s, settling back to rest ---
      let pulse: gsap.core.Timeline | null = null;
      let nextCall: gsap.core.Tween | null = null;

      const runPulse = () => {
        pulse = gsap.timeline({ onComplete: schedule });
        pulse.to(
          r,
          {
            keyframes: {
              x: [-14, 11, -7, REST_R.x],
              opacity: [0.95, 0.9, 0.7, REST_R.opacity],
              clipPath: ["inset(22% 0 44% 0)", "inset(52% 0 14% 0)", "inset(8% 0 66% 0)", "inset(0 0 0 0)"],
              easeEach: "steps(1)",
            },
            duration: 0.34,
          },
          0,
        );
        pulse.to(
          c,
          {
            keyframes: {
              x: [14, -11, 7, REST_C.x],
              opacity: [0.95, 0.9, 0.7, REST_C.opacity],
              clipPath: ["inset(46% 0 20% 0)", "inset(10% 0 58% 0)", "inset(60% 0 8% 0)", "inset(0 0 0 0)"],
              easeEach: "steps(1)",
            },
            duration: 0.34,
          },
          0,
        );
      };
      const schedule = () => {
        nextCall = gsap.delayedCall(gsap.utils.random(4, 7), runPulse);
      };

      if (!isMobile) schedule();

      return () => {
        intro.kill();
        pulse?.kill();
        nextCall?.kill();
        gsap.set([r, c], { clearProps: "all" });
      };
    },
    { scope },
  );
}
