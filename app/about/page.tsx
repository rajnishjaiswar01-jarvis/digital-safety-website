import type { Metadata } from "next";
import { ArrowUpRight, Mail, ShieldCheck, Smartphone } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { ABOUT_FAQ } from "@/config/faq";
import { PageHero } from "@/components/layout/page-hero";
import { Badge } from "@/components/ui/badge";
import { CopyButton } from "@/components/ui/copy-button";
import { SectionHeader } from "@/components/ui/section-header";
import { FaqAccordion } from "@/components/about/faq-accordion";

export const metadata: Metadata = buildPageMetadata({
  title: "About & Support",
  description:
    "About Digital Safety, an independent Android project focused on digital habits and privacy transparency, plus configurable support contact details.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About & Support"
        title="An independent Android app built for calm awareness."
        description="Digital Safety is developed independently with a focus on native Android craftsmanship, honest permission boundaries, and direct, transparent releases."
        badge={{
          label: `Independent project · ${SITE_CONFIG.milestone}`,
          tone: "neutral",
        }}
      />

      <section className="py-16 sm:py-20">
        <div className="container-editorial">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="surface-card rounded-3xl p-7 sm:p-8">
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-fg">
                  Why Digital Safety exists
                </h2>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-fg-secondary sm:text-base">
                  <p>
                    Most tools that promise to improve digital habits either
                    bury basic usage data behind accounts and subscriptions or
                    rely on exaggerated privacy claims. Digital Safety takes a
                    quieter, more direct approach.
                  </p>
                  <p>
                    Built natively with Kotlin, Jetpack Compose, Material 3,
                    MVVM architecture, and Room Database, the project aims to
                    give Android users straightforward visibility into screen
                    time, daily habits, and optional browser-domain context —
                    while remaining upfront about limitations and early-stage
                    status.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="surface-card rounded-2xl p-6">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                    <Smartphone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-fg">
                    Native Android focus
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
                    Purpose-built with Jetpack Compose and Material 3 for a
                    cohesive Android experience.
                  </p>
                </div>
                <div className="surface-card rounded-2xl p-6">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-fg">
                    Honest communication
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
                    No fake reviews, no inflated user counts, and clear labels
                    whenever details are pending verification.
                  </p>
                </div>
              </div>
            </div>

            <aside id="support" className="scroll-mt-24 space-y-6 lg:col-span-5">
              <div className="surface-card rounded-3xl p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h2 className="font-display text-lg font-semibold text-fg">
                      Support Contact
                    </h2>
                  </div>
                  {SITE_CONFIG.support.isPlaceholder ? (
                    <Badge tone="amber">Placeholder</Badge>
                  ) : null}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-fg-secondary">
                  Questions about releases, permissions, or bug reports can be
                  directed to the support address below.
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-canvas px-4 py-3">
                  <a
                    href={`mailto:${SITE_CONFIG.support.email}`}
                    className="break-all font-mono text-xs font-medium text-fg hover:text-accent sm:text-sm"
                  >
                    {SITE_CONFIG.support.email}
                  </a>
                  <CopyButton
                    value={SITE_CONFIG.support.email}
                    label="Copy"
                  />
                </div>

                {SITE_CONFIG.support.isPlaceholder ? (
                  <p className="mt-3 text-xs leading-relaxed text-amber-fg">
                    {SITE_CONFIG.support.note}
                  </p>
                ) : null}
              </div>

              <div className="surface-card rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-lg font-semibold text-fg">
                  Project Reference
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                  The Android application source lives in a separate repository.
                  Public APK downloads will be served directly from this website
                  once ready.
                </p>
                <a
                  href={SITE_CONFIG.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                >
                  <span>
                    {SITE_CONFIG.github.owner}/{SITE_CONFIG.github.repo}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <div className="container-editorial max-w-4xl">
          <SectionHeader
            eyebrow="FAQ"
            title="Common questions."
            description="Straight answers about release status, permissions, and how Digital Safety works."
          />
          <div className="mt-10">
            <FaqAccordion items={ABOUT_FAQ} />
          </div>
        </div>
      </section>
    </>
  );
}
