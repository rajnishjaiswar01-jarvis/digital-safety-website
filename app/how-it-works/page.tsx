import type { Metadata } from "next";
import {
  ArrowRight,
  Database,
  Globe,
  Layers,
  Shield,
  Smartphone,
} from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/config/features";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata: Metadata = buildPageMetadata({
  title: "How It Works",
  description:
    "Understand how Digital Safety uses Android UsageStatsManager, Room Database, and optional AccessibilityService in plain language.",
  path: "/how-it-works",
});

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How It Works"
        title="Plain-language architecture and Android permissions."
        description="Digital Safety relies on standard Android system interfaces so you stay in control of what the app can read and can revoke access at any moment."
        actions={
          <>
            <ButtonLink href="/privacy" variant="primary">
              <span>Read Privacy Details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/features" variant="secondary">
              <span>Explore Features</span>
            </ButtonLink>
          </>
        }
      />

      {/* Setup steps */}
      <section className="py-16 sm:py-20">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Step by step"
            title="From installation to daily clarity."
          />

          <ol className="mt-10 grid gap-5 md:grid-cols-2">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <li
                key={item.step}
                className="surface-card flex flex-col rounded-3xl p-7"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-accent">
                    STEP {item.step}
                  </span>
                  <span className="font-mono text-[11px] text-fg-muted">
                    {item.detail}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-fg">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-[0.95rem]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Architectural data flow schematic */}
      <section className="border-y border-line bg-surface py-16 sm:py-20">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="On-device flow"
            title="How signals move inside the app."
            description="A simplified overview of the Kotlin / MVVM architecture separating Android system inputs, local persistence, and UI."
          />

          <div className="mt-10 grid gap-4 lg:grid-cols-4">
            <div className="flex flex-col rounded-2xl border border-line bg-canvas p-6">
              <div className="flex items-center gap-2 text-accent">
                <Shield className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.08em]">
                  1. Android APIs
                </span>
              </div>
              <p className="mt-3 font-display text-base font-semibold text-fg">
                UsageStatsManager
              </p>
              <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
                Core foreground app usage data (requires Usage Access).
              </p>
              <div className="mt-4 rounded-xl border border-dashed border-line-strong bg-surface p-3">
                <div className="flex items-center gap-1.5 text-fg-secondary">
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-medium">
                    AccessibilityService
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-fg-muted">
                  Optional branch for partial browser-domain tracking. Off by
                  default.
                </p>
              </div>
            </div>

            <div className="flex flex-col rounded-2xl border border-line bg-canvas p-6">
              <div className="flex items-center gap-2 text-accent">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.08em]">
                  2. MVVM Layer
                </span>
              </div>
              <p className="mt-3 font-display text-base font-semibold text-fg">
                Kotlin ViewModels &amp; Repositories
              </p>
              <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                Organizes usage records, calculates daily insights and custom
                heuristic summaries, and enforces separation from the UI layer.
              </p>
            </div>

            <div className="flex flex-col rounded-2xl border border-line bg-canvas p-6">
              <div className="flex items-center gap-2 text-accent">
                <Database className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.08em]">
                  3. Persistence
                </span>
              </div>
              <p className="mt-3 font-display text-base font-semibold text-fg">
                Room Database
              </p>
              <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                Stores usage records and app limit configurations locally on the
                Android device via SQLite.
              </p>
            </div>

            <div className="flex flex-col rounded-2xl border border-line bg-canvas p-6">
              <div className="flex items-center gap-2 text-accent">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.08em]">
                  4. Interface
                </span>
              </div>
              <p className="mt-3 font-display text-base font-semibold text-fg">
                Jetpack Compose &amp; Material 3
              </p>
              <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                Renders screen time views, daily insights, digital footprint
                context, and user-managed limits natively on Android.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Permission comparison */}
      <section className="py-16 sm:py-20">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Permissions Explained"
            title="Two system permissions. Distinct purposes."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="surface-card rounded-3xl p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-fg">
                  Usage Access
                </h3>
                <Badge tone="accent">Required for core features</Badge>
              </div>
              <p className="mt-1 font-mono text-xs text-fg-muted">
                Android UsageStatsManager
              </p>
              <p className="mt-4 text-sm leading-relaxed text-fg-secondary">
                Android restricts access to foreground app usage history. When
                you grant Usage Access in Settings, Digital Safety can summarize
                daily screen time, generate daily insights, display digital
                wellbeing overviews, and track your configured app limits.
              </p>
              <p className="mt-4 rounded-xl border border-line bg-canvas p-3.5 text-xs text-fg-secondary">
                <span className="font-semibold text-fg">Revoke anytime: </span>
                Settings → Apps → Special app access → Usage access.
              </p>
            </div>

            <div className="surface-card rounded-3xl border-dashed p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-fg">
                  Accessibility Permission
                </h3>
                <Badge tone="neutral">Strictly Optional</Badge>
              </div>
              <p className="mt-1 font-mono text-xs text-fg-muted">
                Android AccessibilityService
              </p>
              <p className="mt-4 text-sm leading-relaxed text-fg-secondary">
                Only needed if you decide to opt into browser-domain tracking.
                Core screen time tracking works without it. Even when enabled,
                this service does not capture every website or complete browsing
                history — behavior depends on browser support and Android OS
                rules.
              </p>
              <p className="mt-4 rounded-xl border border-line bg-canvas p-3.5 text-xs text-fg-secondary">
                <span className="font-semibold text-fg">Revoke anytime: </span>
                Settings → Accessibility → Digital Safety.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
