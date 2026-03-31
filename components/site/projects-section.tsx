 "use client";

import { motion } from "framer-motion";
import { siteContent } from "@/content/site-content";
import { Badge } from "@/components/ui/badge";
import { ProjectMediaPanel } from "./project-media-panel";
import { PremiumCapsuleButton } from "./premium-capsule-button";
import { Reveal } from "./reveal";
import { SectionShell } from "./section-shell";

export function ProjectsSection() {
  const items = [...siteContent.projects.items];
  if (siteContent.projects.ordering === "manual") {
    items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }

  return (
    <SectionShell
      id="projects"
      eyebrow={siteContent.projects.eyebrow}
      title={siteContent.projects.title}
      description={siteContent.projects.description}
    >
      <div className="grid gap-10" data-stagger-group>
        {items.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.08}>
            <motion.div
              className="group grid gap-8 rounded-[1.8rem] bg-black/40 p-3 xl:grid-cols-[1.02fr_0.98fr] xl:items-center"
              whileHover={{
                y: -6,
                boxShadow: "0 30px 90px rgba(0,0,0,0.6), 0 0 38px rgba(212,175,55,0.22)",
              }}
              transition={{ type: "spring", stiffness: 180, damping: 20, mass: 0.9 }}
            >
              <ProjectMediaPanel project={project} />

              <motion.div
                className="space-y-6 rounded-[1.4rem] border border-white/6 bg-black/65 p-6 shadow-[0_16px_54px_rgba(0,0,0,0.5)] transition duration-300 ease-[var(--ease-premium)] group-hover:border-accent/28 group-hover:shadow-[0_24px_74px_rgba(0,0,0,0.62),0_0_34px_rgba(212,175,55,0.18)]"
                whileHover={{ rotateX: -1.5, rotateY: 1.5, y: -2 }}
                transition={{ type: "spring", stiffness: 200, damping: 18, mass: 0.8 }}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="glow">Project 0{index + 1}</Badge>
                  <Badge variant="gradient">{project.audience}</Badge>
                </div>

                <div className="space-y-3">
                  <h3 className="text-balance font-display text-4xl leading-[1.02] tracking-[-0.03em] text-foreground sm:text-5xl">
                    {project.name}
                  </h3>
                  <p className="max-w-xl text-base leading-7 text-foreground/84 sm:text-lg">
                    {project.headline}
                  </p>
                </div>

                <p className="text-sm uppercase tracking-[0.24em] text-accent-strong">
                  {project.highlight}
                </p>

                <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.22em] text-muted">
                  {project.tags.map((tag) => (
                    <span key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="space-y-5">
                  <div className="group relative overflow-hidden rounded-[1.4rem] border border-white/8 bg-black/70 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.45)] transition-all duration-360 ease-[var(--ease-premium)] hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_26px_78px_rgba(0,0,0,0.62),0_0_34px_rgba(212,175,55,0.16)]">
                    <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-360 group-hover:opacity-50" style={{ background: "radial-gradient(circle at 24% 20%, rgba(212,175,55,0.12), transparent 50%)" }} />
                    <p className="text-xs uppercase tracking-[0.26em] text-muted">
                      Problem
                    </p>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-foreground/84">
                      {project.problem}
                    </p>
                  </div>
                  <div className="group relative overflow-hidden rounded-[1.4rem] border border-white/8 bg-black/70 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.45)] transition-all duration-360 ease-[var(--ease-premium)] hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_26px_78px_rgba(0,0,0,0.62),0_0_34px_rgba(212,175,55,0.16)]">
                    <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-360 group-hover:opacity-50" style={{ background: "radial-gradient(circle at 24% 20%, rgba(212,175,55,0.12), transparent 50%)" }} />
                    <p className="text-xs uppercase tracking-[0.26em] text-muted">
                      What I built
                    </p>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-foreground/84">
                      {project.build}
                    </p>
                  </div>
                  <div className="group relative overflow-hidden rounded-[1.4rem] border border-white/8 bg-black/70 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.45)] transition-all duration-360 ease-[var(--ease-premium)] hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_26px_78px_rgba(0,0,0,0.62),0_0_34px_rgba(212,175,55,0.16)]">
                    <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-360 group-hover:opacity-50" style={{ background: "radial-gradient(circle at 24% 20%, rgba(212,175,55,0.12), transparent 50%)" }} />
                    <p className="text-xs uppercase tracking-[0.26em] text-muted">
                      Result
                    </p>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-foreground/84">
                      {project.result}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <PremiumCapsuleButton
                        href={project.liveHref ?? "#contact"}
                        icon="arrow"
                        size="sm"
                        variant="gold"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shadow-[0_0_0_rgba(212,175,55,0)] hover:shadow-[0_0_24px_rgba(212,175,55,0.26)]"
                      >
                        {project.liveLabel}
                      </PremiumCapsuleButton>
                      <PremiumCapsuleButton
                        href={project.githubHref ?? "#contact"}
                        icon="github"
                        size="sm"
                        variant="white"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shadow-[0_0_0_rgba(212,175,55,0)] hover:shadow-[0_0_18px_rgba(255,255,255,0.16)]"
                      >
                        GitHub
                      </PremiumCapsuleButton>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
