import { siteContent } from "@/content/site-content";
import { Badge } from "@/components/ui/badge";
import { AnimatedCounter } from "./animated-counter";
import { Reveal } from "./reveal";
import { SectionShell } from "./section-shell";

export function TrustSection() {
  return (
    <SectionShell
      id="trust"
      eyebrow={siteContent.trust.eyebrow}
      title={siteContent.trust.title}
      description={siteContent.trust.description}
    >
      <Reveal className="mb-10">
        <Badge variant="gradient">{siteContent.trust.microcopy}</Badge>
      </Reveal>

      <Reveal>
        <div className="glass-panel luxury-border grid overflow-hidden rounded-[1.9rem] border border-accent/12 lg:grid-cols-3">
          {siteContent.trust.metrics.map((metric, index) => (
            <div
              key={metric.label}
              className={`px-6 py-7 ${index < siteContent.trust.metrics.length - 1 ? "lg:border-r lg:border-r-accent/10" : ""}`}
            >
              <AnimatedCounter
                value={metric.value}
                prefix={metric.prefix}
                suffix={metric.suffix}
                label={metric.label}
              />
              <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {siteContent.trust.testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.name} delay={index * 0.06}>
            <div className="luxury-divider pt-6">
              <div className="flex items-start gap-4">
                <div
                  aria-hidden="true"
                  className="size-14 shrink-0 rounded-full border border-accent/24 bg-black/50 bg-cover bg-center shadow-[0_0_30px_rgba(216,172,85,0.16)]"
                  style={{ backgroundImage: `url(${testimonial.avatarPath})` }}
                />
                <div>
                  <p className="text-base leading-8 text-foreground/84">
                    {testimonial.quote}
                  </p>
                  <div className="mt-4">
                    <p className="font-medium tracking-tight text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
