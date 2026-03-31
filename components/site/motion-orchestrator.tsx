"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

type MotionOrchestratorProps = {
  children: React.ReactNode;
};

export function MotionOrchestrator({ children }: MotionOrchestratorProps) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.12,
      duration: 1.1,
      wheelMultiplier: 0.9,
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    lenis.on("scroll", ScrollTrigger.update);
    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value) {
        if (value !== undefined) {
          lenis.scrollTo(value);
        }
        return lenis.scroll;
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
    });

    ScrollTrigger.defaults({ scrub: false });

    const makeStagger = (selector: string) => {
      const groups = gsap.utils.toArray<HTMLElement>(selector);
      groups.forEach((group) => {
        const items = group.querySelectorAll("[data-stagger-child]");
        if (!items.length) return;
        gsap.from(items, {
          opacity: 0,
          y: 32,
          filter: "blur(10px)",
          stagger: 0.08,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: group,
            start: "top 78%",
          },
        });
      });
    };

    makeStagger("[data-stagger-group]");

    const headings = gsap.utils.toArray<HTMLElement>("[data-motion='section-head']");
    headings.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 26, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 82%" },
        },
      );
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.killAll();
    };
  }, [reduced]);

  return <>{children}</>;
}
