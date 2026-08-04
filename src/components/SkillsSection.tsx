import { skillGroups } from "../content";
import { SectionHeading } from "./SectionHeading";

export function SkillsSection() {
  return (
    <section id="skills" className="border-y border-white/10 bg-[#0c0c0c]">
      <div className="section-shell section-space" data-reveal-group>
        <SectionHeading eyebrow="02 / Capabilities" title="A production stack for applications, platforms, and cloud." copy="The technologies used to build secure software, automate delivery, operate infrastructure, and improve developer productivity." />
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/10 md:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group) => (
            <article key={group.title} data-reveal className="capability-card">
              <p className="capability-code">{group.code}</p>
              <h3 className="capability-title">{group.title}</h3>
              <div className="capability-rule">
                <div data-skill-bar className="h-full w-full origin-left bg-[#f5d000]" />
              </div>
              <ul className="capability-list">
                {group.items.map((skill, index) => (
                  <li key={skill} className="capability-item">
                    <span className="capability-index">{String(index + 1).padStart(2, "0")}</span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
