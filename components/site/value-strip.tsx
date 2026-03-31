"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/content/site-content";
import { Reveal } from "./reveal";

const flowSteps = [
  { label: "Signals in", detail: "Leads, orders, support pings" },
  { label: "Routing brain", detail: "Policy, guardrails, data lookups" },
  { label: "Agents / automations", detail: "Voice, chat, internal actions" },
  { label: "Outcome layer", detail: "Booked, handled, synced" },
];

function FlowDiagram() {
  return (
    <motion.div
      className="relative isolate w-full overflow-hidden rounded-[1.6rem] border border-white/12 bg-black/60 px-6 py-7 shadow-[0_26px_90px_rgba(0,0,0,0.5)] backdrop-blur"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      animate={{ y: [0, -4, 0] }}
      transition={{
        duration: 0.75,
        ease: "easeOut",
        y: { repeat: Infinity, repeatType: "mirror", duration: 10, ease: "easeInOut" },
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,216,128,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,216,128,0.06) 1px, transparent 1px)",
          backgroundSize: "120px 120px, 120px 120px",
          backgroundPosition: "center",
        }}
      />
      <svg
        viewBox="0 0 1100 320"
        className="pointer-events-none absolute inset-0 opacity-80"
        role="presentation"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="flowLineA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f5dca0" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#d4af37" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="flowLineB" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7ce7ff" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#a5ffef" stopOpacity="0.88" />
          </linearGradient>
          <filter id="flowGlow">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <motion.path
          d="M40 210 C 240 150, 450 190, 640 140 S 950 180, 1060 150"
          fill="none"
          stroke="url(#flowLineA)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#flowGlow)"
          initial={{ pathLength: 0, opacity: 0, strokeDashoffset: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          strokeDasharray="180 34"
          animate={{ strokeDashoffset: [0, -380] }}
          transition={{
            duration: 1.1,
            ease: "easeOut",
            strokeDashoffset: { repeat: Infinity, repeatType: "loop", duration: 5.6, ease: "linear" },
          }}
        />
        <motion.path
          d="M40 240 C 250 240, 450 255, 640 230 S 940 250, 1060 235"
          fill="none"
          stroke="url(#flowLineB)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
          initial={{ pathLength: 0, opacity: 0, strokeDashoffset: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.7 }}
          viewport={{ once: true, amount: 0.3 }}
          strokeDasharray="140 46"
          animate={{ strokeDashoffset: [0, 320] }}
          transition={{
            duration: 1.2,
            ease: "easeOut",
            strokeDashoffset: { repeat: Infinity, repeatType: "loop", duration: 7.2, ease: "linear" },
          }}
        />

        {[40, 280, 540, 800, 1060].map((x, idx) => {
          const y = [210, 170, 180, 160, 180][idx];
          return (
            <motion.g
              key={x}
              initial={{ scale: 0.7, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              animate={{ scale: [1, 1.12, 1], opacity: [1, 0.7, 1] }}
              transition={{
                delay: idx * 0.12,
                duration: 2.4,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
            >
              <circle cx={x} cy={y} r="8" fill="#f5dca0" stroke="#1b1b1b" strokeWidth="1.6" />
              <circle cx={x} cy={y} r="15" fill="none" stroke="#f5dca0" strokeOpacity="0.25" strokeWidth="2" />
            </motion.g>
          );
        })}
      </svg>

      <motion.div
        className="relative flex flex-wrap items-center justify-between gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur"
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        animate={{ boxShadow: ["0 10px 40px rgba(0,0,0,0.35)", "0 12px 48px rgba(0,0,0,0.45)"] }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
          boxShadow: { repeat: Infinity, repeatType: "mirror", duration: 3.8, ease: "easeInOut" },
        }}
      >
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
          Live flow
        </span>
        <span className="text-[10px] font-medium text-white/60">Signals &gt; Routing &gt; Agents &gt; Outcome</span>
        <motion.span
          className="rounded-full bg-emerald-300/10 px-3 py-1 text-[10px] font-bold text-emerald-100"
          animate={{ scale: [1, 1.05, 1], opacity: [0.82, 1, 0.82] }}
          transition={{ repeat: Infinity, repeatType: "mirror", duration: 2.6, ease: "easeInOut" }}
        >
          99.7% success
        </motion.span>
      </motion.div>

      <motion.div
        className="relative mt-6 grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.08 } },
        }}
      >
        {flowSteps.map((step, idx) => (
          <motion.div
            key={step.label}
            className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/12 bg-white/6 p-4 shadow-[0_14px_40px_rgba(0,0,0,0.35)] transition duration-300 ease-[var(--ease-premium)]"
            variants={{
              hidden: { opacity: 0, y: 18 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
            }}
            whileHover={{
              y: -6,
              boxShadow: "0 18px 50px rgba(0,0,0,0.45), 0 0 28px rgba(212,175,55,0.16)",
            }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
              <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_rgba(212,175,55,0.7)]" />
              {step.label}
            </div>
            <p className="mt-3 text-sm leading-6 text-foreground/90">{step.detail}</p>
            {idx < flowSteps.length - 1 && (
              <span className="pointer-events-none absolute right-[-6%] top-1/2 hidden h-px w-[18%] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#f5dca0] to-transparent md:block" />
            )}
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

export function ValueStrip() {
  return (
    <section className="px-6 py-6 sm:px-8 lg:px-12">
      <Reveal>
        <motion.div
          className="glass-panel luxury-border mx-auto max-w-7xl overflow-hidden rounded-[1.9rem] border border-accent/12 p-6 sm:p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:items-start" data-stagger-group>
            <motion.div
              className="space-y-5"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.35 }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
              }}
            >
              {siteContent.valueStrip.map((item, index) => (
                <motion.div
                  key={item.title}
                  data-stagger-child
                  className="group relative overflow-hidden rounded-[1.2rem] border border-white/10 bg-white/6 px-6 py-5 shadow-[0_16px_48px_rgba(0,0,0,0.4)] transition-all duration-300 ease-[var(--ease-premium)] hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_24px_70px_rgba(0,0,0,0.55),0_0_30px_rgba(212,175,55,0.14)]"
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
                  }}
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-60"
                    style={{ background: "radial-gradient(circle at 26% 18%, rgba(212,175,55,0.12), transparent 48%)" }}
                  />
                  <p className="text-[0.68rem] uppercase tracking-[0.3em] text-accent-strong">
                    0{index + 1}. {item.label}
                  </p>
                  <h2 className="text-balance mt-3 font-display text-3xl tracking-[-0.03em] text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-7 text-muted">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
            <div className="w-full" data-stagger-child>
              <FlowDiagram />
            </div>
          </div>
        </motion.div>
      </Reveal>
    </section>
  );
}
