import { ArrowRight, Download } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { ProductPreview } from "@/components/home/product-preview";

interface HeroSectionProps {
  isReleaseReady: boolean;
  latestStableVersion: string | null;
}

export function HeroSection({
  isReleaseReady,
  latestStableVersion,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-canvas">
      <div
        className="subtle-grid subtle-grid-mask pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div className="container-editorial relative py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="animate-fade-up flex flex-wrap items-center gap-2.5">
              <Badge tone="accent">Android Application</Badge>
              <Badge tone={isReleaseReady ? "ok" : "amber"}>
                {isReleaseReady && latestStableVersion
                  ? `Latest stable: ${latestStableVersion}`
                  : `${SITE_CONFIG.milestone} · Public release pending`}
              </Badge>
            </div>

            <h1 className="animate-fade-up mt-6 font-display text-4xl font-semibold leading-[1.06] tracking-[-0.04em] text-fg sm:text-5xl lg:text-[3.75rem]">
              Your digital life.
              <br />
              <span className="text-accent">Your control.</span>
            </h1>

            <p className="animate-fade-up-delay-1 mt-6 max-w-xl text-base leading-relaxed text-fg-secondary sm:text-[1.125rem]">
              Digital Safety is an independent Android app that helps you
              understand your screen time, daily habits, and privacy exposure —
              built with Kotlin, Jetpack Compose, and local Room Database storage.
            </p>

            <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/features" variant="primary" size="lg">
                <span>Explore Features</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/download" variant="secondary" size="lg">
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download App</span>
              </ButtonLink>
            </div>

            <dl className="animate-fade-up-delay-2 mt-10 grid max-w-xl grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-muted">
                  Architecture
                </dt>
                <dd className="mt-1 text-sm font-medium text-fg">
                  Kotlin · MVVM · Room
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-muted">
                  Browser Tracking
                </dt>
                <dd className="mt-1 text-sm font-medium text-fg">
                  Optional &amp; Opt-In
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-muted">
                  Distribution
                </dt>
                <dd className="mt-1 text-sm font-medium text-fg">
                  {isReleaseReady ? "Signed APK ready" : "APK pending verification"}
                </dd>
              </div>
            </dl>
          </div>

          <div className="animate-fade-up-delay-1 lg:col-span-5">
            <ProductPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
