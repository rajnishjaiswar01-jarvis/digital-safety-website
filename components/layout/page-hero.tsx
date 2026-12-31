import type { ReactNode } from "react";
import { Badge, type BadgeTone } from "@/components/ui/badge";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  badge?: { label: string; tone?: BadgeTone };
  actions?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  badge,
  actions,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-surface">
      <div
        className="subtle-grid subtle-grid-mask pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div className="container-editorial relative py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent">
              {eyebrow}
            </p>
            {badge ? (
              <Badge tone={badge.tone ?? "neutral"}>{badge.label}</Badge>
            ) : null}
          </div>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-fg sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-fg-secondary sm:text-lg">
            {description}
          </p>
          {actions ? (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {actions}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
