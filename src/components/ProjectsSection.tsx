import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { projects } from "../content";
import { ProjectArt } from "./ProjectArt";
import { SectionHeading } from "./SectionHeading";

const AUTOPLAY_MS = 4500;
/** How long the rail waits before resuming after a deliberate gesture. */
const RESUME_AFTER_GESTURE_MS = 6000;
/** Shorter grace period after the pointer simply leaves the rail. */
const RESUME_AFTER_HOVER_MS = 1500;

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const [autoplayOn, setAutoplayOn] = useState(true);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced] = useState(prefersReducedMotion);
  // Distinguishes "pointer is resting on the rail" from a timed resume, so the
  // timer never restarts autoplay under the user's cursor.
  const holdRef = useRef(false);
  const resumeTimer = useRef<number | null>(null);

  // Cards are uniform width, so one "step" is the distance between two card
  // origins — measured rather than hard-coded so the gap can change in CSS.
  const cardStep = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return 0;
    const cards = rail.querySelectorAll<HTMLElement>("[data-project-card]");
    if (cards.length > 1) return cards[1].offsetLeft - cards[0].offsetLeft;
    return cards[0]?.offsetWidth ?? rail.clientWidth;
  }, []);

  const scrollToOffset = useCallback(
    (left: number) => {
      const rail = railRef.current;
      if (!rail?.scrollTo) return;
      rail.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
    },
    [reduced],
  );

  const syncEdges = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    setAtStart(rail.scrollLeft <= 2);
    setAtEnd(rail.scrollLeft >= max - 2);
  }, []);

  const pauseFor = useCallback((ms: number) => {
    setPaused(true);
    if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => {
      if (!holdRef.current) setPaused(false);
    }, ms);
  }, []);

  const hold = useCallback(() => {
    holdRef.current = true;
    if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current);
    setPaused(true);
  }, []);

  const release = useCallback(() => {
    holdRef.current = false;
    pauseFor(RESUME_AFTER_HOVER_MS);
  }, [pauseFor]);

  const step = useCallback(
    (direction: 1 | -1) => {
      const rail = railRef.current;
      if (!rail) return;
      scrollToOffset(rail.scrollLeft + cardStep() * direction);
    },
    [cardStep, scrollToOffset],
  );

  /** One autoplay tick: advance a card, wrapping back to the first at the end. */
  const advance = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    const next = rail.scrollLeft + cardStep();
    scrollToOffset(next > max - 2 ? 0 : next);
  }, [cardStep, scrollToOffset]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    syncEdges();
    rail.addEventListener("scroll", syncEdges, { passive: true });
    window.addEventListener("resize", syncEdges);

    // Only deliberate gestures pause — listening to `scroll` would also catch
    // our own programmatic advance and stall autoplay immediately.
    const onGesture = () => pauseFor(RESUME_AFTER_GESTURE_MS);
    rail.addEventListener("wheel", onGesture, { passive: true });
    rail.addEventListener("touchstart", onGesture, { passive: true });
    rail.addEventListener("pointerdown", onGesture);

    const cards = Array.from(rail.querySelectorAll<HTMLElement>("[data-project-card]"));
    const observer = new IntersectionObserver(
      (entries) => {
        const leader = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!leader) return;
        const index = cards.indexOf(leader.target as HTMLElement);
        if (index >= 0) setActiveIndex(index);
      },
      { root: rail, threshold: [0.55, 0.85, 1] },
    );
    cards.forEach((card) => observer.observe(card));

    return () => {
      rail.removeEventListener("scroll", syncEdges);
      window.removeEventListener("resize", syncEdges);
      rail.removeEventListener("wheel", onGesture);
      rail.removeEventListener("touchstart", onGesture);
      rail.removeEventListener("pointerdown", onGesture);
      observer.disconnect();
      if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current);
    };
  }, [pauseFor, syncEdges]);

  // Don't rotate cards nobody is looking at.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !autoplayOn || paused || !inView) return;
    const rail = railRef.current;
    if (!rail || rail.scrollWidth - rail.clientWidth < 4) return;
    const id = window.setInterval(advance, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [advance, autoplayOn, inView, paused, reduced]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    pauseFor(RESUME_AFTER_GESTURE_MS);
    step(event.key === "ArrowRight" ? 1 : -1);
  };

  const autoplayRunning = autoplayOn && !reduced;

  return (
    <section id="projects" ref={sectionRef} className="section-shell section-space" data-reveal-group>
      <SectionHeading eyebrow="05 / Selected work" title="Systems delivering measurable operational change." copy="Documented enterprise initiatives across workforce automation, asset management, analytics, container platforms, and AWS infrastructure." />

      <div className="mt-12 flex items-center justify-between gap-6" data-reveal>
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-white/35">Scroll or drag to browse</p>
        <div className="flex gap-2">
          {!reduced && (
            <button
              type="button"
              onClick={() => setAutoplayOn((on) => !on)}
              aria-label={autoplayOn ? "Pause automatic scrolling" : "Resume automatic scrolling"}
              aria-pressed={!autoplayOn}
              className="rail-arrow"
            >
              <span aria-hidden="true">{autoplayOn ? "❙❙" : "▶"}</span>
            </button>
          )}
          <button type="button" onClick={() => { pauseFor(RESUME_AFTER_GESTURE_MS); step(-1); }} disabled={atStart} aria-label="Previous project" className="rail-arrow">
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" onClick={() => { pauseFor(RESUME_AFTER_GESTURE_MS); step(1); }} disabled={atEnd} aria-label="Next project" className="rail-arrow">
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className="project-rail mt-6"
        role="group"
        aria-label="Selected work carousel"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerEnter={hold}
        onPointerLeave={release}
        onFocus={hold}
        onBlur={release}
        data-reveal
      >
        {projects.map((project, index) => (
          <article key={project.title} data-project-card className="project-card">
            <div className="project-card-media">
              <ProjectArt art={project.art} />
              <div className="project-card-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="technical-chip">{tag}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-white/40">{project.category}</p>
              <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-white">{project.title}</h3>
              <p className="body-copy mt-3 line-clamp-2 text-[0.9rem] leading-relaxed">{project.summary}</p>
              <div className="mt-auto flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                {project.liveUrl ? (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#f5d000]">
                    {project.status} <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/35">{project.status}</span>
                )}
                <span className="font-mono text-xs text-[#f5d000]">{String(index + 1).padStart(2, "0")}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 flex justify-center gap-2.5">
        {projects.map((project, index) => (
          <button
            key={project.title}
            type="button"
            onClick={() => { pauseFor(RESUME_AFTER_GESTURE_MS); scrollToOffset(cardStep() * index); }}
            aria-label={`Go to project ${index + 1}: ${project.title}`}
            aria-current={index === activeIndex}
            className={`rail-dot ${index === activeIndex ? "rail-dot-active" : ""} ${autoplayRunning && !paused ? "rail-dot-live" : ""}`}
          />
        ))}
      </div>
    </section>
  );
}
