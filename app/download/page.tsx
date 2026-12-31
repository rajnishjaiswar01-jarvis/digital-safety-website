import type { Metadata } from "next";
import { formatReleaseDate, getPublicReleaseInfo } from "@/lib/releases";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { DownloadPanel } from "@/components/download/download-panel";

export const metadata: Metadata = buildPageMetadata({
  title: "Download",
  description:
    "Check the latest verified release status, SHA-256 checksum, Android compatibility details, and direct APK download availability for Digital Safety.",
  path: "/download",
});

export default async function DownloadPage() {
  const release = await getPublicReleaseInfo();
  const formattedDate = formatReleaseDate(release.releaseDate);

  return (
    <>
      <PageHero
        eyebrow="Download"
        title={
          release.isPublicReleaseVerified
            ? "Direct APK download."
            : "Release readiness & direct download."
        }
        description="Signed Android APKs will be delivered directly from this website with SHA-256 checksum verification. GitHub Releases acts only as behind-the-scenes hosting."
        badge={{
          label: release.isPublicReleaseVerified
            ? `Stable ${release.latestStableVersion}`
            : `Pre-release · ${release.developmentMilestone}`,
          tone: release.isPublicReleaseVerified ? "ok" : "amber",
        }}
      />

      <section className="py-16 sm:py-20">
        <div className="container-editorial">
          <DownloadPanel release={release} formattedDate={formattedDate} />
        </div>
      </section>
    </>
  );
}
