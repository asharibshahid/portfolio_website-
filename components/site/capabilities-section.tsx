import { siteContent } from "@/content/site-content";
import { Reveal } from "./reveal";
import { SectionShell } from "./section-shell";

export function CapabilitiesSection() {
  return (
    <SectionShell
      id="capabilities"
      eyebrow="What I build"
      title="AI products and automation that clear bottlenecks."
      description="Systems first. Less drag. Faster response. Cleaner leverage."
    >
      <div className="grid gap-x-10 gap-y-8 lg:grid-cols-2" data-stagger-group>
        {siteContent.capabilities.map((capability, index) => (
          <Reveal key={capability.title} delay={index * 0.07}>
            <div className="group relative overflow-hidden rounded-[1.5rem] border border-white/8 bg-black/70 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.45)] transition-all duration-400 ease-[var(--ease-premium)] hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_26px_80px_rgba(0,0,0,0.6),0_0_36px_rgba(212,175,55,0.18)]">
              <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-400 group-hover:opacity-60" style={{ background: "radial-gradient(circle at 30% 20%, rgba(212,175,55,0.12), transparent 42%)" }} />
              <p data-stagger-child className="text-[0.68rem] uppercase tracking-[0.3em] text-accent-strong">
                0{index + 1}
              </p>
              <h3 data-stagger-child className="text-balance mt-3 font-display text-3xl tracking-[-0.03em] text-foreground">
                {capability.title}
              </h3>
              <p data-stagger-child className="mt-3 max-w-xl text-base leading-7 text-foreground/82">
                {capability.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
