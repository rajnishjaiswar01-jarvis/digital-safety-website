import { SITE_CONFIG } from "@/config/site";

export type ReleaseStatus = "pre-release" | "verified";

export interface AndroidCompatibility {
  minAndroidVersion: string | null;
  targetAndroidVersion: string | null;
  supportedAbis: string | null;
  notes: string;
}

/**
 * Full release metadata (server-side).
 * `apkAssetUrl` stays server-only so the Download button never redirects users
 * straight to GitHub; `/api/download` handles streaming once verified.
 */
export interface ReleaseRecord {
  status: ReleaseStatus;
  /**
   * Safety gate: the Download button and `/api/download` route stay disabled
   * until a signed APK, version tag, file size, valid SHA-256 checksum, and
   * verified asset URL are all explicitly configured.
   */
  isPublicReleaseVerified: boolean;
  developmentMilestone: string;
  latestStableVersion: string | null;
  releaseDate: string | null;
  apkFileName: string | null;
  apkFileSizeBytes: number | null;
  sha256Checksum: string | null;
  apkAssetUrl: string | null;
  releaseNotesSummary: string;
  compatibility: AndroidCompatibility;
  source: "local-config" | "github-releases";
  lastCheckedAt: string | null;
}

/**
 * Sanitized release metadata safe to pass to Client Components and `/api/release`.
 */
export interface PublicReleaseInfo {
  status: ReleaseStatus;
  isPublicReleaseVerified: boolean;
  developmentMilestone: string;
  latestStableVersion: string | null;
  releaseDate: string | null;
  apkFileName: string | null;
  apkFileSizeBytes: number | null;
  apkFileSizeLabel: string | null;
  sha256Checksum: string | null;
  downloadEndpoint: string | null;
  releaseNotesSummary: string;
  compatibility: AndroidCompatibility;
  source: "local-config" | "github-releases";
  lastCheckedAt: string | null;
}

/**
 * Central release configuration.
 *
 * Update these values ONLY after publishing a signed, verified public APK,
 * or enable `ENABLE_GITHUB_RELEASE_FETCH=true` in deployment env vars to
 * resolve the latest non-draft, non-prerelease GitHub Release automatically.
 */
export const RELEASE_CONFIG: ReleaseRecord = {
  status: "pre-release",
  isPublicReleaseVerified: false,
  developmentMilestone: SITE_CONFIG.milestone,
  latestStableVersion: null,
  releaseDate: null,
  apkFileName: null,
  apkFileSizeBytes: null,
  sha256Checksum: null,
  apkAssetUrl: null,
  releaseNotesSummary:
    "No public APK has been released yet. Development is currently at the v0.1.0-mvp milestone.",
  compatibility: {
    minAndroidVersion: null,
    targetAndroidVersion: null,
    supportedAbis: null,
    notes:
      "Exact minimum Android API level, target SDK, and ABI support will be confirmed from the Android Gradle configuration before public release.",
  },
  source: "local-config",
  lastCheckedAt: null,
};

export const ENABLE_GITHUB_RELEASE_FETCH =
  process.env.ENABLE_GITHUB_RELEASE_FETCH === "true";

export const ALLOWED_RELEASE_ASSET_HOSTS = [
  "github.com",
  "objects.githubusercontent.com",
  "release-assets.githubusercontent.com",
] as const;

export const GITHUB_RELEASE_REVALIDATE_SECONDS = 300;
