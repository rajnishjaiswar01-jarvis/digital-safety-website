"use client";

import { useState } from "react";
import {
  Activity,
  Clock,
  Database,
  Fingerprint,
  Globe,
  Layers,
  Lock,
  Shield,
  Timer,
} from "lucide-react";
import { cn } from "@/lib/utils";

type PreviewTabId = "overview" | "permissions" | "storage";

const PREVIEW_TABS: {
  id: PreviewTabId;
  label: string;
}[] = [
  { id: "overview", label: "Modules" },
  { id: "permissions", label: "Permissions" },
  { id: "storage", label: "Stack" },
];

export function ProductPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTabId>("overview");

  return (
    <div className="mx-auto w-full max-w-[380px] lg:ml-auto lg:mr-0">
      {/* Honest schematic label */}
      <div className="mb-3 flex items-center justify-between gap-2 px-1">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-fg-muted">
          <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          App Blueprint
        </span>
        <span className="rounded-full border border-amber-border bg-amber-bg px-2.5 py-0.5 text-[11px] font-medium text-amber-fg">
          Placeholder · Not a screenshot
        </span>
      </div>

      {/* Minimalist Android chassis */}
      <div className="surface-elevated relative rounded-[2.25rem] border border-line-strong bg-surface p-3">
        <div className="overflow-hidden rounded-[1.75rem] border border-line bg-canvas">
          {/* Status bar schematic */}
          <div className="flex items-center justify-between border-b border-line bg-surface px-5 py-3">
            <span className="font-mono text-[11px] font-medium text-fg-muted">
              Digital Safety
            </span>
            <span
              className="h-2.5 w-12 rounded-full bg-subtle"
              aria-hidden="true"
            />
            <span className="font-mono text-[10px] text-fg-muted">
              v0.1.0-mvp
            </span>
          </div>

          {/* Interactive schematic tabs */}
          <div className="border-b border-line bg-surface px-4 pb-3 pt-3">
            <div
              role="tablist"
              aria-label="Application architecture preview"
              className="grid grid-cols-3 gap-1 rounded-xl bg-subtle p-1"
            >
              {PREVIEW_TABS.map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`preview-panel-${tab.id}`}
                    id={`preview-tab-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "rounded-lg px-2 py-1.5 text-[11px] font-medium transition-colors sm:text-xs",
                      selected
                        ? "bg-surface text-fg shadow-xs"
                        : "text-fg-muted hover:text-fg"
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Panel content — architectural layout only, zero fake data */}
          <div className="min-h-[340px] p-4">
            {activeTab === "overview" ? (
              <div
                role="tabpanel"
                id="preview-panel-overview"
                aria-labelledby="preview-tab-overview"
                className="space-y-3"
              >
                <div className="rounded-2xl border border-line bg-surface p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-fg-muted">
                      Core Module Slot
                    </span>
                    <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-accent">
                      Active Scope
                    </span>
                  </div>
                  <p className="mt-2 font-display text-base font-semibold tracking-[-0.02em] text-fg">
                    Screen Time &amp; Wellbeing
                  </p>
                  <div className="mt-3 space-y-2" aria-hidden="true">
                    <div className="h-2.5 w-full rounded-full bg-subtle">
                      <div className="h-2.5 w-3/4 rounded-full bg-accent/25" />
                    </div>
                    <div className="h-2 w-1/2 rounded-full bg-subtle" />
                  </div>
                  <p className="mt-3 font-mono text-[10px] text-fg-muted">
                    Layout wireframe · awaiting real app capture
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-line bg-surface p-3">
                    <Clock
                      className="h-4 w-4 text-accent"
                      aria-hidden="true"
                    />
                    <p className="mt-2 text-xs font-semibold text-fg">
                      Daily Insights
                    </p>
                    <p className="mt-0.5 text-[11px] text-fg-muted">
                      UsageStatsManager
                    </p>
                  </div>
                  <div className="rounded-xl border border-line bg-surface p-3">
                    <Timer
                      className="h-4 w-4 text-accent"
                      aria-hidden="true"
                    />
                    <p className="mt-2 text-xs font-semibold text-fg">
                      App Limits
                    </p>
                    <p className="mt-0.5 text-[11px] text-fg-muted">
                      User-defined caps
                    </p>
                  </div>
                  <div className="rounded-xl border border-line bg-surface p-3">
                    <Fingerprint
                      className="h-4 w-4 text-accent"
                      aria-hidden="true"
                    />
                    <p className="mt-2 text-xs font-semibold text-fg">
                      Footprint
                    </p>
                    <p className="mt-0.5 text-[11px] text-fg-muted">
                      Heuristic overview
                    </p>
                  </div>
                  <div className="rounded-xl border border-dashed border-line-strong bg-surface p-3">
                    <Globe
                      className="h-4 w-4 text-fg-muted"
                      aria-hidden="true"
                    />
                    <p className="mt-2 text-xs font-semibold text-fg">
                      Browser Domains
                    </p>
                    <p className="mt-0.5 text-[11px] text-fg-muted">
                      Optional · Opt-in
                    </p>
                  </div>
                </div>
              </div>
            ) : null}

            {activeTab === "permissions" ? (
              <div
                role="tabpanel"
                id="preview-panel-permissions"
                aria-labelledby="preview-tab-permissions"
                className="space-y-3"
              >
                <div className="rounded-2xl border border-accent-border bg-accent-soft/50 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Shield
                        className="h-4 w-4 text-accent"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold text-fg">
                        Usage Access
                      </span>
                    </div>
                    <span className="rounded-full border border-accent-border bg-surface px-2 py-0.5 text-[10px] font-medium text-accent">
                      Required
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-fg-secondary">
                    Allows reading foreground app usage via Android{" "}
                    <span className="font-mono text-[11px]">
                      UsageStatsManager
                    </span>{" "}
                    for core tracking and limits.
                  </p>
                </div>

                <div className="rounded-2xl border border-dashed border-line-strong bg-surface p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Globe
                        className="h-4 w-4 text-fg-secondary"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold text-fg">
                        AccessibilityService
                      </span>
                    </div>
                    <span className="rounded-full border border-line bg-subtle px-2 py-0.5 text-[10px] font-medium text-fg-secondary">
                      Optional
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-fg-secondary">
                    Off unless you enable it. Supports partial browser-domain
                    tracking only — not complete browsing history.
                  </p>
                </div>

                <div className="rounded-xl border border-line bg-surface px-3.5 py-3">
                  <div className="flex items-center gap-2 text-xs text-fg-secondary">
                    <Lock className="h-3.5 w-3.5 text-fg-muted" aria-hidden="true" />
                    <span>Both permissions are revocable in Android Settings.</span>
                  </div>
                </div>
              </div>
            ) : null}

            {activeTab === "storage" ? (
              <div
                role="tabpanel"
                id="preview-panel-storage"
                aria-labelledby="preview-tab-storage"
                className="space-y-2.5"
              >
                {[
                  {
                    icon: Activity,
                    layer: "UI Layer",
                    tech: "Jetpack Compose · Material 3",
                  },
                  {
                    icon: Layers,
                    layer: "State & Logic",
                    tech: "Kotlin · MVVM Architecture",
                  },
                  {
                    icon: Database,
                    layer: "Local Storage",
                    tech: "Room Database (SQLite)",
                  },
                  {
                    icon: Shield,
                    layer: "System Inputs",
                    tech: "UsageStatsManager + Optional Accessibility",
                  },
                ].map((row) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.layer}
                      className="flex items-center gap-3 rounded-xl border border-line bg-surface px-3.5 py-3"
                    >
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-fg">
                          {row.layer}
                        </p>
                        <p className="truncate font-mono text-[11px] text-fg-muted">
                          {row.tech}
                        </p>
                      </div>
                    </div>
                  );
                })}
                <p className="pt-2 text-center text-[11px] text-fg-muted">
                  Real device screenshots will replace this blueprint on the{" "}
                  <span className="font-medium text-fg-secondary">
                    Screenshots
                  </span>{" "}
                  page.
                </p>
              </div>
            ) : null}
          </div>

          {/* Bottom nav bar schematic */}
          <div className="flex items-center justify-center border-t border-line bg-surface py-2.5">
            <span className="h-1 w-20 rounded-full bg-line-strong" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
