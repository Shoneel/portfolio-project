import { services } from "../content";
import { SectionHeading } from "./SectionHeading";

export function ServicesSection() {
  return (
    <section id="services" className="section-shell section-space" data-reveal-group>
      <SectionHeading eyebrow="03 / Services" title="Architecture, delivery, and operational ownership." copy="Senior engineering support for organizations modernizing systems, automating delivery, and building dependable digital platforms." />
      <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
        {services.map((service) => (
          <article key={service.title} data-reveal className="service-row group grid gap-6 py-8 lg:grid-cols-[0.18fr_0.72fr_1.1fr_0.7fr] lg:items-center">
            <p className="font-mono text-sm text-[#f5d000]">{service.number}</p>
            <h3 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">{service.title}</h3>
            <p className="body-copy max-w-2xl">{service.description}</p>
            <ul className="space-y-2 lg:justify-self-end">
              {service.capabilities.map((item) => <li key={item} className="text-sm text-white/48">+ {item}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
