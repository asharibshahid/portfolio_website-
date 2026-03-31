import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

type SectionShellProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
  className?: string;
};

export function SectionShell({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn("section-wash relative px-6 py-28 sm:px-8 lg:px-12", className)}
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14 max-w-3xl space-y-4">
          <Badge variant="gradient">{eyebrow}</Badge>
          <div className="space-y-4">
            <h2 className="text-balance font-display text-5xl leading-[0.98] tracking-[-0.04em] text-foreground sm:text-6xl">
              {title}
            </h2>
            <p className="max-w-2xl text-sm leading-7 text-muted sm:text-base">
              {description}
            </p>
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
