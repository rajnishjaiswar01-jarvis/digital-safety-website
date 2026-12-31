import type { Metadata } from "next";
import { AlertCircle, ArrowRight, Check } from "lucide-react";
import { RELEASE_HISTORY } from "@/config/releases-history";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = buildPageMetadata({
  title: "What's New",
  description:
    "Release notes and milestone history for Digital Safety on Android.",
  path: "/whats-new",
});

export default function WhatsNewPage() {
  return (
    <>
      <PageHero
        eyebrow="What's New"
        title="Release notes and milestone history."
        description="An honest log of Digital Safety's development milestones and future signed releases. Earlier versions are never fabricated."
        actions={
          <ButtonLink href="/download" variant="secondary">
            <span>Check Download Status</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        }
      />

      <section className="py-16 sm:py-20">
        <div className="container-editorial max-w-4xl">
          <div className="relative space-y-8 border-l border-line pl-6 sm:pl-10">
            {RELEASE_HISTORY.map((entry) => (
              <article
                key={entry.version}
                className="surface-card relative rounded-3xl p-6 sm:p-8"
              >
                <span
                  className="absolute -left-[31px] top-8 h-3 w-3 rounded-full border-2 border-surface bg-accent sm:-left-[47px]"
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-mono text-lg font-semibold text-fg">
                      {entry.version}
                    </h2>
                    <Badge
                      tone={entry.status === "stable" ? "ok" : "amber"}
                    >
                      {entry.label}
                    </Badge>
                  </div>
                  <span className="font-mono text-xs text-fg-muted">
                    {entry.dateLabel}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-fg-secondary sm:text-base">
                  {entry.summary}
                </p>

                <div className="mt-6">
                  <h3 className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-fg-muted">
                    Recorded scope
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {entry.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-fg-secondary"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {entry.notesPendingConfirmation?.length ? (
                  <div className="mt-6 rounded-2xl border border-amber-border bg-amber-bg/70 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-amber-fg">
                      <AlertCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Pending confirmation before public release</span>
                    </div>
                    <ul className="mt-2.5 list-disc space-y-1 pl-5 text-sm text-amber-fg">
                      {entry.notesPendingConfirmation.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
