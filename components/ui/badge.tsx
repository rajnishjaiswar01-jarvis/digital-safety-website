import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BadgeTone = "neutral" | "accent" | "amber" | "ok" | "inverse";

const toneClasses: Record<BadgeTone, string> = {
  neutral: "bg-subtle text-fg-secondary border-line",
  accent: "bg-accent-soft text-accent border-accent-border",
  amber: "bg-amber-bg text-amber-fg border-amber-border",
  ok: "bg-ok-bg text-ok-fg border-ok-border",
  inverse: "bg-white/10 text-fg-inverse border-white/15",
};

interface BadgeProps {
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}

export function Badge({ tone = "neutral", className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium leading-none tracking-[0.01em]",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
