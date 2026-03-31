 "use client";

import { siteContent } from "@/content/site-content";
import { Badge } from "@/components/ui/badge";
import { Parallax } from "./parallax";
import { Reveal } from "./reveal";
import { TiltCard } from "./tilt-card";

export function SystemVisual() {
  return (
    <Reveal delay={0.12} className="relative mx-auto w-full max-w-[34rem]">
      <div
        aria-hidden="true"
        className="hero-gold-glow absolute left-1/2 top-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2"
      />
      <Parallax strength={20}>
        <TiltCard intensity={6}>
          <div
            role="img"
            aria-label={siteContent.hero.visualAlt}
            className="visual-veil hero-frame hero-panel gold-spot animate-slow-float relative min-h-[34rem] overflow-hidden rounded-[2rem] border border-accent/20 bg-black/70 bg-cover bg-center shadow-[0_42px_120px_rgba(0,0,0,0.68)] transition duration-400 ease-[var(--ease-premium)] hover:shadow-[0_52px_140px_rgba(0,0,0,0.75),0_0_40px_rgba(212,175,55,0.2)]"
            style={{
              backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.06), rgba(0,0,0,0.54)), url(${siteContent.hero.visualPath})`,
              backgroundPosition: "65% center",
            }}
          >
            <div className="hero-face-glow absolute inset-0 z-0" aria-hidden />
            <div className="hero-streak absolute inset-0 pointer-events-none" aria-hidden>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                <rect
                  x="2"
                  y="2"
                  width="96"
                  height="96"
                  rx="12"
                  ry="12"
                  fill="none"
                  className="hero-streak-path"
                />
              </svg>
            </div>
            <span className="hero-drip" aria-hidden />
            <span className="hero-drip" aria-hidden />
            <span className="hero-drip" aria-hidden />
            <div className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(0,0,0,0.58),transparent)]" />
            <div className="absolute inset-x-0 bottom-0 flex justify-center pb-4">
              <div className="w-[90%] max-w-[30rem] bg-[linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,0.82))] px-6 py-6 text-center backdrop-blur-sm sm:w-[80%] md:w-[70%] lg:w-[60%]">
                <Badge variant="glow">{siteContent.hero.visualLabel}</Badge>
                <h2 className="text-balance mt-4 font-display text-3xl leading-[1.02] tracking-[-0.03em] text-foreground sm:text-4xl">
                  {siteContent.hero.visualTitle}
                </h2>
                <p className="mt-3 text-sm leading-7 text-foreground/78">
                  {siteContent.hero.visualCaption}
                </p>
              </div>
            </div>
          </div>
        </TiltCard>
      </Parallax>
    </Reveal>
  );
}
