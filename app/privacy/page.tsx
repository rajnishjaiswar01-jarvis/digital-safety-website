import type { Metadata } from "next";
import { AlertCircle } from "lucide-react";
import { PRIVACY_SECTIONS } from "@/config/privacy";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { PrivacyToc } from "@/components/privacy/privacy-toc";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy & Permissions",
  description:
    "How Digital Safety handles Usage Access, optional AccessibilityService browser-domain tracking, local Room storage, and open items awaiting confirmation.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy & Permissions"
        title="Clear explanations, zero invented guarantees."
        description="Read what permissions Digital Safety requests, where app records are stored, what limitations apply, and which specifics still require confirmation before public release."
        badge={{
          label: `Draft for ${SITE_CONFIG.milestone} · Audit pending`,
          tone: "amber",
        }}
      />

      <section className="py-16 sm:py-20">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <PrivacyToc sections={PRIVACY_SECTIONS} />
                <div className="mt-4 rounded-2xl border border-amber-border bg-amber-bg/70 p-4 text-xs leading-relaxed text-amber-fg">
                  <p className="font-semibold">Status note</p>
                  <p className="mt-1">
                    Sections tagged <span className="font-semibold">Needs confirmation</span>{" "}
                    highlight technical details that will be verified against
                    the Android repository and release build before launch.
                  </p>
                </div>
              </div>
            </aside>

            <div className="space-y-6 lg:col-span-8">
              {PRIVACY_SECTIONS.map((section) => (
                <article
                  key={section.id}
                  id={section.id}
                  className="surface-card scroll-mt-24 rounded-3xl p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-fg">
                      {section.title}
                    </h2>
                    {section.needsConfirmation ? (
                      <Badge tone="amber">Needs confirmation</Badge>
                    ) : null}
                  </div>

                  <p className="mt-3 text-base font-medium leading-relaxed text-fg">
                    {section.summary}
                  </p>

                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-fg-secondary sm:text-[0.95rem]">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  {section.bullets?.length ? (
                    <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-fg-secondary">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}

                  {section.confirmationNote ? (
                    <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-border bg-amber-bg/70 p-4">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-fg"
                        aria-hidden="true"
                      />
                      <p className="text-xs leading-relaxed text-amber-fg sm:text-sm">
                        <span className="font-semibold">
                          Confirmation required:{" "}
                        </span>
                        {section.confirmationNote}
                      </p>
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
