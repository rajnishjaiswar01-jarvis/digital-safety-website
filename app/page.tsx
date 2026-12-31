import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { getPublicReleaseInfo } from "@/lib/releases";
import { HeroSection } from "@/components/home/hero-section";
import { FeatureHighlights } from "@/components/home/feature-highlights";
import { HowItWorksPreview } from "@/components/home/how-it-works-preview";
import { PrivacySection } from "@/components/home/privacy-section";
import { FinalCta } from "@/components/home/final-cta";

export const metadata: Metadata = buildPageMetadata({
  description: SITE_CONFIG.shortDescription,
  path: "/",
});

export default async function HomePage() {
  const release = await getPublicReleaseInfo();

  return (
    <>
      <HeroSection
        isReleaseReady={release.isPublicReleaseVerified}
        latestStableVersion={release.latestStableVersion}
      />
      <FeatureHighlights />
      <HowItWorksPreview />
      <PrivacySection />
      <FinalCta isReleaseReady={release.isPublicReleaseVerified} />
    </>
  );
}
