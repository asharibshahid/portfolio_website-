import { ArrowUpRight, Github, Mail, MessageCircle } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const capsuleVariants = cva(
  "group relative inline-flex w-fit select-none items-center justify-between overflow-hidden rounded-full border bg-[linear-gradient(180deg,rgba(18,18,18,0.96),rgba(2,2,2,0.99))] text-left font-medium text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.09),inset_0_-16px_30px_rgba(0,0,0,0.82),0_18px_34px_rgba(0,0,0,0.42)] outline-none transition-[transform,box-shadow,border-color,color,background-image] duration-300 ease-[var(--ease-premium)] focus-visible:ring-2 focus-visible:ring-accent/45 focus-visible:ring-offset-0 hover:-translate-y-0.5",
  {
    variants: {
      variant: {
        gold:
          "border-[#d8ac55]/48 hover:border-[#f1ca80]/72 hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_0_-18px_30px_rgba(0,0,0,0.86),0_24px_42px_rgba(0,0,0,0.54),0_0_28px_rgba(216,172,85,0.18)]",
        white:
          "border-white/16 hover:border-[#f4ead7]/34 hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_0_-18px_30px_rgba(0,0,0,0.86),0_24px_42px_rgba(0,0,0,0.54),0_0_26px_rgba(255,255,255,0.08)]",
      },
      size: {
        default: "min-h-[3.75rem] min-w-[15rem] gap-4 pl-5 pr-2 text-sm uppercase tracking-[0.16em]",
        sm: "min-h-[3rem] min-w-[10.75rem] gap-3 pl-4 pr-1.5 text-[0.68rem] uppercase tracking-[0.2em]",
      },
    },
    defaultVariants: {
      variant: "gold",
      size: "default",
    },
  },
);

const bubbleVariants = cva(
  "relative z-10 flex shrink-0 items-center justify-center rounded-full border transition-[transform,box-shadow,border-color,background-image,color] duration-300 ease-[var(--ease-premium)] group-hover:scale-[1.05]",
  {
    variants: {
      variant: {
        gold:
          "border-[#d8ac55]/40 bg-[radial-gradient(circle_at_30%_28%,rgba(255,255,255,0.16),rgba(216,172,85,0.2)_38%,rgba(5,5,5,0.98)_74%)] text-[#efc777] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_22px_rgba(216,172,85,0.12)] group-hover:border-[#f1ca80]/75 group-hover:bg-[radial-gradient(circle_at_30%_28%,rgba(255,255,255,0.95),rgba(245,215,149,0.96)_40%,rgba(216,172,85,0.98)_74%)] group-hover:text-black group-hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_0_28px_rgba(216,172,85,0.28)]",
        white:
          "border-white/14 bg-[radial-gradient(circle_at_30%_28%,rgba(255,255,255,0.14),rgba(255,255,255,0.06)_36%,rgba(5,5,5,0.98)_74%)] text-[#fbf6ee] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_0_20px_rgba(255,255,255,0.05)] group-hover:border-[#f3d9a5]/48 group-hover:bg-[radial-gradient(circle_at_30%_28%,rgba(255,255,255,0.98),rgba(248,239,221,0.96)_44%,rgba(230,193,126,0.72)_100%)] group-hover:text-black group-hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_0_26px_rgba(255,255,255,0.16)]",
      },
      size: {
        default: "size-11",
        sm: "size-9",
      },
    },
    defaultVariants: {
      variant: "gold",
      size: "default",
    },
  },
);

type PremiumCapsuleButtonProps = React.ComponentPropsWithoutRef<"a"> &
  VariantProps<typeof capsuleVariants> & {
    icon?: "arrow" | "github" | "mail" | "message";
  };

const iconMap = {
  arrow: ArrowUpRight,
  github: Github,
  mail: Mail,
  message: MessageCircle,
} as const;

export function PremiumCapsuleButton({
  children,
  className,
  icon = "arrow",
  size,
  variant,
  ...props
}: PremiumCapsuleButtonProps) {
  const Icon = iconMap[icon];

  return (
    <a className={cn(capsuleVariants({ variant, size, className }))} {...props}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-px h-[48%] rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.16),rgba(255,255,255,0.03),transparent)] opacity-90"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[1px] rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0))]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[32%] top-[-45%] h-[190%] w-[34%] rotate-[22deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.2),transparent)] opacity-0 blur-lg transition-all duration-500 ease-[var(--ease-premium)] group-hover:left-[108%] group-hover:opacity-60"
      />
      <span className="relative z-10 pl-1 text-left leading-none text-[#fff7eb] transition-colors duration-300 ease-[var(--ease-premium)] group-hover:text-white">
        {children}
      </span>
      <span className={bubbleVariants({ variant, size })}>
        <Icon
          className={cn(
            "transition-transform duration-300 ease-[var(--ease-premium)] group-hover:translate-x-0.5",
            size === "sm" ? "size-3.5" : "size-4",
          )}
        />
      </span>
    </a>
  );
}
