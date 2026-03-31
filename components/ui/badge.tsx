import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "group relative inline-flex w-fit items-center justify-center overflow-hidden rounded-full text-[0.69rem] font-semibold uppercase tracking-[0.24em] text-[#fff7eb] shadow-[0_10px_24px_rgba(0,0,0,0.34)] transition-[transform,box-shadow,border-color,color,filter] duration-320 ease-[var(--ease-premium)] hover:-translate-y-0.5 hover:shadow-[0_18px_34px_rgba(0,0,0,0.45),0_0_26px_rgba(212,175,55,0.16)]",
  {
    variants: {
      variant: {
        default:
          "border border-white/10 bg-[linear-gradient(180deg,rgba(16,16,16,0.92),rgba(2,2,2,0.98))] before:absolute before:inset-x-3 before:top-px before:h-[48%] before:rounded-full before:bg-[linear-gradient(180deg,rgba(255,255,255,0.14),rgba(255,255,255,0.02),transparent)] before:content-['']",
        glow:
          "border border-[#d8ac55]/28 bg-[linear-gradient(180deg,rgba(14,14,14,0.96),rgba(2,2,2,0.99))] text-[#f5d795] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),inset_0_-14px_24px_rgba(0,0,0,0.7),0_0_0_1px_rgba(216,172,85,0.08),0_14px_30px_rgba(0,0,0,0.4),0_0_28px_rgba(216,172,85,0.12)] before:absolute before:inset-x-3 before:top-px before:h-[50%] before:rounded-full before:bg-[linear-gradient(180deg,rgba(255,255,255,0.16),rgba(255,255,255,0.03),transparent)] before:content-[''] after:absolute after:inset-[1px] after:rounded-full after:border after:border-white/[0.03] after:content-[''] hover:border-[#f1ca80]/44 hover:text-[#fff8ef] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_0_-14px_24px_rgba(0,0,0,0.76),0_16px_32px_rgba(0,0,0,0.42),0_0_34px_rgba(216,172,85,0.18)]",
        gradient:
          "border border-transparent bg-[linear-gradient(180deg,rgba(8,8,8,0.78),rgba(2,2,2,0.92))] bg-origin-border text-[#f6eee0] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_26px_rgba(0,0,0,0.34)] before:absolute before:inset-0 before:rounded-full before:p-px before:bg-[linear-gradient(135deg,rgba(255,255,255,0.14),rgba(216,172,85,0.72),rgba(245,215,149,0.22))] before:[mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[mask-composite:exclude] before:content-[''] after:absolute after:inset-x-3 after:top-px after:h-[46%] after:rounded-full after:bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.02),transparent)] after:content-[''] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_16px_30px_rgba(0,0,0,0.38),0_0_24px_rgba(216,172,85,0.1)] hover:before:bg-[linear-gradient(135deg,rgba(255,255,255,0.18),rgba(245,215,149,0.8),rgba(255,255,255,0.18))]",
      },
      size: {
        default: "px-4 py-2",
        sm: "px-3.5 py-1.5 text-[0.62rem] tracking-[0.22em]",
      },
    },
    defaultVariants: {
      size: "default",
      variant: "default",
    },
  },
);

function Badge({
  className,
  size,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof badgeVariants>) {
  return (
    <div
      data-slot="badge"
      className={cn(badgeVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
