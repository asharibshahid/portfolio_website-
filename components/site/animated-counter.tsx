"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

type AnimatedCounterProps = {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
};

export function AnimatedCounter({
  value,
  label,
  prefix = "",
  suffix = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) {
      return;
    }

    const controls = animate(0, value, {
      duration: reducedMotion ? 0 : 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [inView, reducedMotion, value]);

  return (
    <div
      ref={ref}
      className="rounded-[1.5rem] border border-accent/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0.004)),rgba(0,0,0,0.52)] px-5 py-5"
    >
      <p className="font-display text-4xl tracking-tight text-foreground sm:text-5xl">
        {prefix}
        {displayValue}
        {suffix}
      </p>
      <p className="mt-2 text-xs uppercase tracking-[0.24em] text-muted">
        {label}
      </p>
    </div>
  );
}
