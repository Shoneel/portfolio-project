import { aboutAsset, credentials } from "../content";
import { SectionHeading } from "./SectionHeading";

export function AboutSection() {
  return (
    <section id="about" className="section-shell section-space" data-reveal-group>
      <SectionHeading eyebrow="01 / About" title="Engineering systems from architecture to operations." copy="More than five years building secure, scalable software across enterprise, cloud, and public-sector environments." />
      <div className="mt-14 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal className="relative min-h-[31rem] overflow-hidden rounded-[1.5rem] border border-white/10">
          <img src={aboutAsset} alt="Shoneel Kumar at work" className="h-full w-full object-cover object-center grayscale-[15%]" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
          <p className="absolute bottom-5 left-5 text-xs font-semibold uppercase tracking-[0.25em] text-white/70">Architecture / Automation / Operations</p>
        </div>
        <div data-reveal className="grid content-between gap-10 rounded-[1.5rem] border border-white/10 bg-[#111] p-7 sm:p-10">
          <p className="max-w-3xl text-2xl font-medium leading-[1.35] tracking-[-0.025em] text-white sm:text-4xl">
            I lead software from system design through production, connecting applications, infrastructure, security, and operations into one maintainable delivery path.
          </p>
          <div className="grid gap-6 border-t border-white/10 pt-7 sm:grid-cols-2">
            <p className="body-copy">At Water Authority of Fiji, I lead digital initiatives across customer service, finance, ICT, and water operations, developing enterprise systems and automating cross-functional processes.</p>
            <p className="body-copy">My work spans distributed systems, AWS infrastructure, container orchestration, CI/CD, observability, security-by-design, and AI-assisted engineering.</p>
          </div>
        </div>
      </div>
      <div className="mt-6 grid gap-px overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/10 md:grid-cols-3">
        {credentials.map((credential) => (
          <article key={credential.label} data-reveal className="bg-[#0b0b0b] p-6 sm:p-7">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[#f5d000]">{credential.label}</p>
            <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-white">{credential.value}</h3>
            <p className="mt-2 text-sm leading-6 text-white/45">{credential.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
