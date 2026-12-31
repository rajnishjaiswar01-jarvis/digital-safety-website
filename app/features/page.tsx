import type { Metadata } from "next";
import { ArrowRight, Code2, Download } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { FeatureShowcase } from "@/components/features/feature-showcase";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata: Metadata = buildPageMetadata({
  title: "Features",
  description:
    "Explore Digital Safety's six core Android features: Screen Time Tracking, Digital Wellbeing, Daily Insights, Digital Footprint Analysis, Optional Browser Activity Tracking, and App Usage Limits.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="Practical clarity across your daily Android usage."
        description="Every capability below corresponds to the current Digital Safety architecture. Optional permissions and heuristic limits are stated plainly."
        badge={{
          label: `Current milestone: ${SITE_CONFIG.milestone}`,
          tone: "amber",
        }}
        actions={
          <>
            <ButtonLink href="/how-it-works" variant="primary">
              <span>How It Works</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/download" variant="secondary">
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Status</span>
            </ButtonLink>
          </>
        }
      />

      <section className="py-16 sm:py-20">
        <div className="container-editorial">
          <FeatureShowcase />
        </div>
      </section>

      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Technical Foundation"
            title="Built natively for Android."
            description="Digital Safety uses established Android platform APIs and Jetpack architecture components rather than cross-platform wrappers."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SITE_CONFIG.techStack.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-line bg-canvas p-5"
              >
                <div className="flex items-center gap-2 text-accent">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-[0.06em]">
                    {item.role}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-semibold tracking-[-0.015em] text-fg">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
