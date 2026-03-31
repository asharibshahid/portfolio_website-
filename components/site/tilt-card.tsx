"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
};

export function TiltCard({
  children,
  className,
  intensity = 10,
}: TiltCardProps) {
  const reducedMotion = useReducedMotion();
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 18, mass: 0.5 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 18, mass: 0.5 });
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(280px circle at ${glowX}% ${glowY}%, rgba(255, 255, 255, 0.06), rgba(212, 175, 55, 0.04), transparent 60%)`;

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - bounds.left) / bounds.width;
    const py = (event.clientY - bounds.top) / bounds.height;

    rawRotateY.set((px - 0.5) * intensity);
    rawRotateX.set((0.5 - py) * intensity);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    glowX.set(50);
    glowY.set(50);
  };

  return (
    <motion.div
      className={cn("relative transform-gpu [transform-style:preserve-3d]", className)}
      style={
        reducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1200,
            }
      }
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-80"
        style={reducedMotion ? undefined : { background: glow }}
      />
      {children}
    </motion.div>
  );
}
