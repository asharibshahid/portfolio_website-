 "use client";

import { motion } from "framer-motion";
import type { Project } from "@/content/site-content";
import { Parallax } from "./parallax";

type ProjectMediaPanelProps = {
  project: Project;
};

export function ProjectMediaPanel({ project }: ProjectMediaPanelProps) {
  return (
    <Parallax strength={18}>
      <motion.div
        role="img"
        aria-label={project.imageAlt}
        className="visual-veil gold-spot relative min-h-[21rem] overflow-hidden rounded-[1.8rem] border border-accent/20 bg-black/70 bg-cover bg-center shadow-[0_36px_96px_rgba(0,0,0,0.62)] transition duration-400 ease-[var(--ease-premium)] sm:min-h-[24rem]"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.08), rgba(0,0,0,0.56)), url(${project.imagePath})`,
        }}
        whileHover={{
          y: -8,
          scale: 1.02,
          rotateX: -2,
          rotateY: 2,
          boxShadow: "0 52px 140px rgba(0,0,0,0.75), 0 0 44px rgba(212,175,55,0.25)",
        }}
        transition={{ type: "spring", stiffness: 180, damping: 18, mass: 0.9 }}
      >
        <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(3,3,3,0.9))] p-5">
          <p className="text-xs uppercase tracking-[0.28em] text-accent-strong">
            Featured system
          </p>
          <p className="mt-3 max-w-sm font-display text-2xl tracking-tight text-foreground">
            {project.name}
          </p>
        </div>
      </motion.div>
    </Parallax>
  );
}
