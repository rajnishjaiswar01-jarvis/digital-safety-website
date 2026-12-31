import { ArrowRight, Download } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";

interface FinalCtaProps {
  isReleaseReady: boolean;
}

export function FinalCta({ isReleaseReady }: FinalCtaProps) {
  return (
    <section className="bg-canvas py-20 sm:py-24">
      <div className="container-editorial">
        <div className="surface-card overflow-hidden rounded-3xl p-8 sm:p-12 lg:p-14">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent">
                {isReleaseReady ? "Ready to install" : `Milestone ${SITE_CONFIG.milestone}`}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-fg sm:text-4xl">
                {isReleaseReady
                  ? "Verify the checksum, then download directly."
                  : "Follow progress toward the first verified release."}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-fg-secondary">
                {isReleaseReady
                  ? "Download the latest signed Android APK directly from this website alongside its SHA-256 checksum and compatibility details."
                  : "Public downloads stay disabled until a signed APK and SHA-256 checksum are verified. Review the release readiness page or read the latest milestone notes."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink href="/download" variant="primary" size="lg">
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{isReleaseReady ? "Go to Download" : "View Download Status"}</span>
              </ButtonLink>
              <ButtonLink href="/whats-new" variant="secondary" size="lg">
                <span>What&apos;s New</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
