import { lazy, useRef } from "react";
import { brandName, heroStats, profileAsset } from "../content";
import { requestResume } from "../lib/resumeRequest";
import { useHeroGlitch } from "../hooks/useHeroGlitch";
import { LocalTime } from "./LocalTime";
import { SceneGate } from "./three/SceneGate";

const HeroNetwork = lazy(() => import("./three/HeroNetwork"));

export function HeroSection() {
  const portraitRef = useRef<HTMLDivElement>(null);
  useHeroGlitch(portraitRef);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden border-b border-white/10 pt-24">
      <div className="hero-grid" aria-hidden="true" />
      <div className="section-shell relative z-10 grid min-h-[calc(100vh-6rem)] items-center gap-12 py-14 lg:grid-cols-[1.08fr_0.92fr] lg:py-20">
        <div>
          <p data-hero="eyebrow" className="eyebrow">
            <span className="status-dot" /> Senior Software Engineer / Fiji
          </p>
          <h1 className="mt-7 text-[clamp(3.5rem,8vw,7.6rem)] font-semibold leading-[0.86] tracking-[-0.075em] text-white">
            <span className="block overflow-hidden pb-2"><span data-hero="line" className="block">I build.</span></span>
            <span className="block overflow-hidden pb-2"><span data-hero="line" className="block text-[#f5d000]">I ship.</span></span>
            <span className="block overflow-hidden pb-2"><span data-hero="line" className="block">It stays up.</span></span>
          </h1>
          <p data-hero="copy" className="mt-7 max-w-2xl text-lg leading-8 text-white/68 sm:text-xl">
            {brandName} designs, builds, and operates secure enterprise platforms, from full-stack applications and distributed services to cloud infrastructure and automated delivery.
          </p>
          <div className="mt-6 flex flex-wrap gap-2" aria-label="Engineering disciplines">
            {["Full-stack", "Platform engineering", "DevOps", "Cloud"].map((item) => (
              <span key={item} data-hero="tag" className="hero-discipline-tag">{item}</span>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <a data-hero="action" href="#projects" className="button button-accent magnetic">Explore my work <span aria-hidden="true">↗</span></a>
            <a data-hero="action" href="#contact" onClick={requestResume} className="button button-ghost magnetic">Request resume</a>
          </div>

          <dl className="mt-12 grid max-w-2xl grid-cols-3 border-y border-white/12 py-5">
            {heroStats.map((stat) => (
              <div key={stat.label} className="border-l border-white/12 px-4 first:border-l-0 first:pl-0 sm:px-7">
                <dd className="font-display text-2xl font-semibold text-white sm:text-4xl">
                  <span data-count={stat.value}>{stat.value}</span>{stat.suffix}
                </dd>
                <dt className="mt-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white/45 sm:text-xs">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div data-hero="visual" className="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
          <div className="hero-visual-stage relative aspect-[0.9] overflow-hidden">
            <SceneGate
              eager
              className="hero-wireframe absolute inset-0"
              fallback={<div className="hero-wireframe-fallback absolute inset-0" aria-hidden="true" />}
            >
              <HeroNetwork />
            </SceneGate>
            <div ref={portraitRef} className="hero-portrait absolute left-1/2 top-1/2 z-10 h-[76%] w-[76%] -translate-x-1/2 -translate-y-1/2 sm:h-[78%] sm:w-[74%]">
              <div className="hero-plate">
                <div className="hero-plate-inner">
                  <img src={profileAsset} alt="Shoneel Kumar" className="hero-portrait-image" data-glitch="base" />
                  <img src={profileAsset} alt="" aria-hidden="true" className="hero-portrait-image hero-portrait-image--r" data-glitch="r" />
                  <img src={profileAsset} alt="" aria-hidden="true" className="hero-portrait-image hero-portrait-image--c" data-glitch="c" />
                  <div className="hero-plate-sweep" aria-hidden="true" />
                </div>
              </div>
              <div className="hero-plate-frame" aria-hidden="true" />
              <p className="hero-plate-id" aria-hidden="true">SK-01 / 18.14°S 178.44°E / <LocalTime /></p>
              <svg className="hero-glitch-defs" aria-hidden="true" focusable="false" width="0" height="0">
                <defs>
                  <filter id="hero-glitch-r" x="0" y="0" width="100%" height="100%">
                    <feColorMatrix type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
                  </filter>
                  <filter id="hero-glitch-c" x="0" y="0" width="100%" height="100%">
                    <feColorMatrix type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" />
                  </filter>
                </defs>
              </svg>
            </div>
            <div className="absolute bottom-5 left-[8%] z-20 flex items-center gap-2 rounded-full border border-white/15 bg-black/85 px-4 py-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-white/72 backdrop-blur sm:bottom-7">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#f5d000]" aria-hidden="true" />
              {/* -me offsets the trailing letter-space that tracking adds after
                  the final character, which otherwise pads the right side. */}
              <span className="-me-[0.2em]">Available for selected work</span>
            </div>
          </div>
          <p className="absolute -bottom-7 left-0 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-white/35">Enterprise systems / Platform engineering / 2026</p>
        </div>
      </div>
    </section>
  );
}
