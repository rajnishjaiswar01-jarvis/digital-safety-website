import { ArrowRight, Database, EyeOff, Scale, SlidersHorizontal } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";

const PRINCIPLES = [
  {
    icon: Database,
    title: "Local-first storage with Room",
    description:
      "Application records are persisted on-device through Android's Room Database. Backup and manifest details awaiting audit are clearly labeled on the Privacy page.",
  },
  {
    icon: SlidersHorizontal,
    title: "Optional browser tracking",
    description:
      "AccessibilityService is never forced. Core screen time features work using UsageStatsManager alone, and browser-domain tracking stays opt-in.",
  },
  {
    icon: EyeOff,
    title: "Honest about limits",
    description:
      "Optional browser tracking does not capture every website or complete history, and custom wellbeing or exposure scores are not scientifically validated.",
  },
  {
    icon: Scale,
    title: "No invented guarantees",
    description:
      "Rather than vague marketing claims, every unconfirmed privacy or release detail is explicitly marked for verification prior to public launch.",
  },
];

export function PrivacySection() {
  return (
    <section className="dark-surface border-b border-line-inverse bg-ink py-20 text-fg-inverse sm:py-24">
      <div className="container-editorial">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Privacy & Honesty"
              title="Built to explain what it accesses — not hide it."
              description="A digital safety app should earn trust with plain language, revocable permissions, and clear boundaries about what it can and cannot observe."
              inverse
            />
            <div className="mt-8">
              <ButtonLink href="/privacy" variant="inverse" size="md">
                <span>Read Privacy &amp; Permissions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-line-inverse bg-ink-elevated p-6"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-accent-bright">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold tracking-[-0.015em] text-fg-inverse">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-inverse-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
