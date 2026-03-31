import { siteContent } from "@/content/site-content";
import { Reveal } from "./reveal";
import { SectionShell } from "./section-shell";

export function WhyWorkSection() {
  return (
    <SectionShell
      id="why-work"
      eyebrow={siteContent.whyWork.eyebrow}
      title={siteContent.whyWork.title}
      description={siteContent.whyWork.description}
    >
      <div className="glass-panel luxury-border grid overflow-hidden rounded-[1.9rem] border border-accent/12 lg:grid-cols-4" data-stagger-group>
        {siteContent.whyWork.points.map((point, index) => (
          <Reveal key={point.title} delay={index * 0.06}>
            <div
              className={`group relative overflow-hidden px-6 py-7 transition-all duration-360 ease-[var(--ease-premium)] hover:-translate-y-1 hover:shadow-[0_22px_70px_rgba(0,0,0,0.55),0_0_34px_rgba(212,175,55,0.14)] ${index < siteContent.whyWork.points.length - 1 ? "lg:border-r lg:border-r-accent/10" : ""}`}
            >
              <p data-stagger-child className="text-[0.68rem] uppercase tracking-[0.3em] text-accent-strong">
                Advantage 0{index + 1}
              </p>
              <h3 data-stagger-child className="text-balance mt-3 font-display text-3xl tracking-[-0.03em] text-foreground">
                {point.title}
              </h3>
              <p data-stagger-child className="mt-2 text-sm leading-7 text-muted">
                {point.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
