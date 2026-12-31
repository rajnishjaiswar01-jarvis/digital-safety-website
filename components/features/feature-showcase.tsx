"use client";

import { useState } from "react";
import { AlertCircle, Check, HardDrive, ShieldCheck } from "lucide-react";
import {
  APP_FEATURES,
  type PermissionKind,
} from "@/config/features";
import { Badge } from "@/components/ui/badge";
import { FeatureIcon } from "@/components/ui/feature-icon";
import { cn } from "@/lib/utils";

type FilterValue = "all" | PermissionKind;

const FILTERS: { id: FilterValue; label: string }[] = [
  { id: "all", label: "All Features (6)" },
  { id: "usage-access", label: "Usage Access" },
  { id: "accessibility", label: "Optional Accessibility" },
];

export function FeatureShowcase() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const visibleFeatures =
    filter === "all"
      ? APP_FEATURES
      : APP_FEATURES.filter((item) => item.permission === filter);

  return (
    <div>
      <div
        className="mb-10 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter features by permission"
      >
        {FILTERS.map((item) => {
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              aria-pressed={active}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                active
                  ? "border-accent bg-accent text-white"
                  : "border-line-strong bg-surface text-fg-secondary hover:bg-subtle hover:text-fg"
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="space-y-6">
        {visibleFeatures.map((feature, index) => (
          <article
            key={feature.id}
            id={feature.id}
            className="surface-card scroll-mt-24 rounded-3xl p-6 sm:p-8 lg:p-10"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent">
                    <FeatureIcon name={feature.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-fg-muted">
                    0{index + 1}
                  </span>
                  <Badge
                    tone={
                      feature.permissionRequirement === "Optional"
                        ? "neutral"
                        : "accent"
                    }
                  >
                    {feature.permissionRequirement}: {feature.permissionLabel}
                  </Badge>
                  {feature.optionalPermissionLabel ? (
                    <Badge tone="neutral" className="text-left leading-snug">
                      Optional: {feature.optionalPermissionLabel}
                    </Badge>
                  ) : null}
                </div>

                <h2 className="mt-5 font-display text-2xl font-semibold tracking-[-0.025em] text-fg sm:text-3xl">
                  {feature.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-fg-secondary">
                  {feature.description}
                </p>

                {feature.limitationsNote ? (
                  <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-border bg-amber-bg/70 p-4">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-fg"
                      aria-hidden="true"
                    />
                    <p className="text-sm leading-relaxed text-amber-fg">
                      <span className="font-semibold">Important note: </span>
                      {feature.limitationsNote}
                    </p>
                  </div>
                ) : null}
              </div>

              <div className="rounded-2xl border border-line bg-canvas p-6 lg:col-span-5">
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-fg-muted">
                  What it covers
                </h3>
                <ul className="mt-4 space-y-3">
                  {feature.capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-fg-secondary"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>

                <dl className="mt-6 space-y-2.5 border-t border-line pt-4 text-xs">
                  <div className="flex items-start gap-2">
                    <ShieldCheck
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fg-muted"
                      aria-hidden="true"
                    />
                    {feature.optionalPermissionLabel ? (
                      <div className="space-y-1">
                        <div>
                          <dt className="inline font-medium text-fg">
                            Required:{" "}
                          </dt>
                          <dd className="inline text-fg-secondary">
                            {feature.permissionLabel}
                          </dd>
                        </div>
                        <div>
                          <dt className="inline font-medium text-fg">
                            Optional:{" "}
                          </dt>
                          <dd className="inline text-fg-secondary">
                            {feature.optionalPermissionLabel}
                          </dd>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <dt className="inline font-medium text-fg">
                          Permission:{" "}
                        </dt>
                        <dd className="inline text-fg-secondary">
                          {feature.permissionLabel} (
                          {feature.permissionRequirement})
                        </dd>
                      </div>
                    )}
                  </div>
                  <div className="flex items-start gap-2">
                    <HardDrive
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fg-muted"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="inline font-medium text-fg">Storage: </dt>
                      <dd className="inline text-fg-secondary">
                        {feature.storageNote}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
