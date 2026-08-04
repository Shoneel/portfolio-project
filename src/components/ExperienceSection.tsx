import { experience } from "../content";
import { SectionHeading } from "./SectionHeading";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-y border-white/10 bg-[#0c0c0c]">
      <div className="section-shell section-space" data-reveal-group>
        <SectionHeading eyebrow="04 / Experience" title="Enterprise delivery across public and private sectors." copy="Progressing from government programme operations to cloud consulting and ownership of organization-wide digital systems." />
        <div className="relative mt-14 lg:ml-[22%]">
          <div className="absolute bottom-0 left-[7px] top-0 w-px bg-white/10" aria-hidden="true"><div data-timeline-line className="h-full w-px origin-top bg-[#f5d000]" /></div>
          <div className="space-y-12">
            {experience.map((item, index) => (
              <article key={item.company} data-reveal className="relative grid gap-5 pl-10 sm:grid-cols-[0.42fr_1fr] sm:pl-14">
                <span className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-[4px] border-[#0c0c0c] bg-[#f5d000] ring-1 ring-[#f5d000]" />
                <div>
                  <p className="text-sm font-semibold text-[#f5d000]">{item.period}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/35">{item.location} / 0{index + 1}</p>
                </div>
                <div className="border-b border-white/10 pb-12">
                  <h3 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">{item.role}</h3>
                  <p className="mt-2 text-lg text-white/75">@ {item.company}</p>
                  <p className="body-copy mt-5 max-w-2xl">{item.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
