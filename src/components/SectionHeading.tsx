type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy: string;
};

export function SectionHeading({ eyebrow, title, copy }: SectionHeadingProps) {
  return (
    <div className="section-heading" data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
        <h2 className="display-title max-w-4xl">{title}</h2>
        <p className="body-copy max-w-xl lg:justify-self-end">{copy}</p>
      </div>
    </div>
  );
}
