import type { Metadata } from "next";
import { Info } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { ScreenshotGallery } from "@/components/screenshots/screenshot-gallery";

export const metadata: Metadata = buildPageMetadata({
  title: "Screenshots",
  description:
    "Preview gallery for real Digital Safety Android screenshots. Placeholder frames are displayed until genuine device captures are provided.",
  path: "/screenshots",
});

export default function ScreenshotsPage() {
  return (
    <>
      <PageHero
        eyebrow="Screenshots"
        title="Real captures — no fabricated mockups."
        description="These gallery slots are reserved for actual screenshots from the Digital Safety Android app. Placeholders stay clearly labeled until genuine device captures are added."
        badge={{
          label: `Awaiting captures · ${SITE_CONFIG.milestone}`,
          tone: "amber",
        }}
      />

      <section className="py-16 sm:py-20">
        <div className="container-editorial">
          <div className="mb-10 flex items-start gap-3 rounded-2xl border border-line bg-surface p-5">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-accent"
              aria-hidden="true"
            />
            <div className="text-sm leading-relaxed text-fg-secondary">
              <p className="font-semibold text-fg">
                Why these frames show placeholders
              </p>
              <p className="mt-1">
                To keep this website accurate, no synthetic or illustrative UI
                screenshots are presented as the real app. When screenshots from
                an Android device are added to{" "}
                <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg">
                  public/screenshots/
                </code>{" "}
                and wired in{" "}
                <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg">
                  config/screenshots.ts
                </code>
                , they will appear automatically here with lightbox viewing.
              </p>
            </div>
          </div>

          <ScreenshotGallery />
        </div>
      </section>
    </>
  );
}
