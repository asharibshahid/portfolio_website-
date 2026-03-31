"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-[0.02em] transition-[color,background-color,border-color,box-shadow,transform,opacity] outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-0",
  {
    variants: {
      variant: {
        default:
          "border border-[#f2d19a]/40 bg-[linear-gradient(135deg,#f2d19a,#c99745_58%,#8f6328)] text-black shadow-[0_18px_45px_rgba(201,151,69,0.3)] hover:-translate-y-0.5 hover:shadow-[0_28px_65px_rgba(201,151,69,0.4)]",
        secondary:
          "border border-accent/14 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.015))] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:bg-white/6",
        outline:
          "border border-accent/18 bg-black/26 text-foreground backdrop-blur-xl hover:bg-white/5 hover:border-accent/28",
        ghost: "text-foreground hover:bg-white/6",
      },
      size: {
        default: "h-11 px-5",
        lg: "h-12 px-6 text-sm",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
