import { siteContent } from "@/content/site-content";
import { Badge } from "@/components/ui/badge";
import { AnimatedCounter } from "./animated-counter";
import { MagneticButton } from "./magnetic-button";
import { PremiumCapsuleButton } from "./premium-capsule-button";
import { Reveal } from "./reveal";
import { SystemVisual } from "./system-visual";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative px-6 pb-20 pt-18 sm:px-8 sm:pb-24 sm:pt-24 lg:px-12 lg:pt-28"
    >
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="space-y-10">
          <Reveal className="space-y-7">
            <Badge variant="glow">{siteContent.hero.eyebrow}</Badge>
            <div className="space-y-7">
              <p className="text-sm font-medium uppercase tracking-[0.34em] text-muted">
                {siteContent.role}
              </p>
              <h1 className="text-balance font-display text-5xl leading-[0.9] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-[5.9rem]">
                {siteContent.hero.heading.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>
              <p className="max-w-xl text-lg leading-8 text-muted sm:text-xl">
                {siteContent.hero.supportingText}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-4 sm:flex-row">
            <MagneticButton>
              <PremiumCapsuleButton
                href={siteContent.hero.primaryCtaHref}
                icon="arrow"
                rel="noreferrer"
                target="_blank"
                variant="gold"
              >
                {siteContent.hero.primaryCtaLabel}
              </PremiumCapsuleButton>
            </MagneticButton>
            <MagneticButton>
              <PremiumCapsuleButton
                href={siteContent.hero.secondaryCtaHref}
                icon="mail"
                variant="white"
              >
                {siteContent.hero.secondaryCtaLabel}
              </PremiumCapsuleButton>
            </MagneticButton>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="max-w-lg text-sm leading-7 text-foreground/72">
              {siteContent.hero.microcopy}
            </p>
          </Reveal>

          <Reveal delay={0.16} className="flex flex-wrap gap-3">
            {siteContent.hero.trustSignals.map((signal) => (
              <Badge key={signal} size="sm" variant="gradient">
                {signal}
              </Badge>
            ))}
          </Reveal>

          <Reveal delay={0.2} className="grid gap-4 sm:grid-cols-3">
            {siteContent.hero.metrics.map((metric) => (
              <AnimatedCounter
                key={metric.label}
                value={metric.value}
                prefix={metric.prefix}
                suffix={metric.suffix}
                label={metric.label}
              />
            ))}
          </Reveal>
        </div>

        <SystemVisual />
      </div>
    </section>
  );
}
