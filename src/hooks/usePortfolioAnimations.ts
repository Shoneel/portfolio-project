import type { RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function usePortfolioAnimations(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .from("[data-hero='eyebrow']", { y: 16, opacity: 0, duration: 0.45 })
        .from("[data-hero='line']", { yPercent: 110, duration: 0.85, stagger: 0.1 }, "-=0.2")
        .from("[data-hero='copy']", { y: 18, opacity: 0, duration: 0.55 }, "-=0.45")
        .from("[data-hero='tag']", { x: -10, opacity: 0, duration: 0.4, stagger: 0.08 }, "-=0.3")
        .from("[data-hero='action']", { y: 12, opacity: 0, duration: 0.45, stagger: 0.08 }, "-=0.25")
        .from("[data-hero='visual']", { scale: 0.94, opacity: 0, duration: 0.9 }, "-=0.65");

      const media = gsap.matchMedia();
      media.add("(min-width: 768px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
          const items = group.querySelectorAll("[data-reveal]");
          if (!items.length) return;
          gsap.from(items, {
            y: 34,
            opacity: 0,
            duration: 0.72,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: { trigger: group, start: "top 78%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-skill-bar]").forEach((bar) => {
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.1,
              ease: "power3.out",
              scrollTrigger: { trigger: bar, start: "top 88%", once: true },
            },
          );
        });

        const timelineLine = document.querySelector<HTMLElement>("[data-timeline-line]");
        if (timelineLine) {
          gsap.fromTo(
            timelineLine,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: "#experience",
                start: "top 65%",
                end: "bottom 72%",
                scrub: 0.4,
              },
            },
          );
        }
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((element) => {
        const target = Number(element.dataset.count ?? 0);
        const state = { value: 0 };
        gsap.to(state, {
          value: target,
          duration: 1.35,
          ease: "power2.out",
          snap: { value: 1 },
          scrollTrigger: { trigger: element, start: "top 90%", once: true },
          onUpdate: () => {
            element.textContent = String(state.value);
          },
        });
      });

      return () => {
        media.revert();
      };
    },
    { scope },
  );
}
