"use client";

import { siteContent } from "@/content/site-content";
import { Reveal } from "./reveal";
import { SectionShell } from "./section-shell";
import { motion } from "framer-motion";

export function ProblemsSection() {
  const nodes = siteContent.problems.items;

  return (
    <SectionShell
      id="problems"
      eyebrow={siteContent.problems.eyebrow}
      title={siteContent.problems.title}
      description="Founder pain hides under slow handling, inconsistent execution, and workflows that lean on people instead of systems."
    >
      <Reveal>
        <motion.div
          className="problems-flow relative overflow-hidden rounded-[1.6rem] border border-accent/15 bg-black/65 p-6 shadow-[0_26px_80px_rgba(0,0,0,0.5)]"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="pointer-events-none absolute inset-0 problems-flow-grid" aria-hidden />
          <motion.div
            className="relative flex flex-wrap gap-4 md:gap-5"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08 } },
            }}
          >
            {nodes.map((node, idx) => (
              <motion.div
                key={node.title}
                className={`problem-node ${idx < nodes.length - 1 ? "has-next" : ""}`}
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
                }}
                whileHover={{
                  y: -4,
                  boxShadow: "0 16px 48px rgba(0,0,0,0.45), 0 0 20px rgba(212,175,55,0.18)",
                }}
              >
                <div className="problem-node-glow" aria-hidden />
                <div className="problem-node-header">
                  <span className="problem-node-dot" />
                  <span className="problem-node-step">
                    {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                  </span>
                  <span className="problem-node-label">{node.title}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
          <div className="problem-path accent" aria-hidden />
        </motion.div>
      </Reveal>
    </SectionShell>
  );
}
