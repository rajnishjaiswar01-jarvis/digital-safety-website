import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_FEATURES } from "@/config/features";
import { Badge } from "@/components/ui/badge";
import { FeatureIcon } from "@/components/ui/feature-icon";
import { SectionHeader } from "@/components/ui/section-header";

export function FeatureHighlights() {
  return (
    <section className="border-b border-line bg-surface py-20 sm:py-24">
      <div className="container-editorial">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Capabilities"
            title="Focused tools for clearer digital habits."
            description="Six core areas designed around Android's built-in usage APIs and local persistence — with transparent limits and zero inflated claims."
          />
          <Link
            href="/features"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
          >
            <span>View all feature details</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {APP_FEATURES.map((feature) => (
            <Link
              key={feature.id}
              href={`/features#${feature.id}`}
              className="group flex flex-col rounded-2xl border border-line bg-canvas/60 p-6 transition-all duration-200 hover:border-line-strong hover:bg-surface hover:shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <FeatureIcon name={feature.icon} className="h-5 w-5" />
                </span>
                <Badge
                  tone={
                    feature.permissionRequirement === "Optional"
                      ? "neutral"
                      : "accent"
                  }
                >
                  {feature.permissionRequirement}
                </Badge>
              </div>

              <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.02em] text-fg">
                {feature.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-secondary">
                {feature.summary}
              </p>

              <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted transition-colors group-hover:text-accent">
                <span>{feature.permissionLabel}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
