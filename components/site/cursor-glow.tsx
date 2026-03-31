"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export function CursorGlow() {
  const reducedMotion = useReducedMotion();
  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);
  const x = useSpring(rawX, { stiffness: 120, damping: 16, mass: 0.3 });
  const y = useSpring(rawY, { stiffness: 120, damping: 16, mass: 0.3 });

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const updatePointer = (event: PointerEvent) => {
      rawX.set(event.clientX - 120);
      rawY.set(event.clientY - 120);
    };

    window.addEventListener("pointermove", updatePointer);

    return () => window.removeEventListener("pointermove", updatePointer);
  }, [rawX, rawY, reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-20 hidden h-52 w-52 rounded-full bg-[radial-gradient(circle,_rgba(255,255,255,0.05),_rgba(212,175,55,0.045)_40%,_transparent_72%)] blur-3xl lg:block"
      style={{ x, y }}
    />
  );
}
