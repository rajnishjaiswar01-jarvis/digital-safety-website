import {
  ALLOWED_RELEASE_ASSET_HOSTS,
  ENABLE_GITHUB_RELEASE_FETCH,
  GITHUB_RELEASE_REVALIDATE_SECONDS,
  RELEASE_CONFIG,
  type PublicReleaseInfo,
  type ReleaseRecord,
} from "@/config/release";
import { SITE_CONFIG } from "@/config/site";

const SHA256_HEX_REGEX = /^[a-f0-9]{64}$/i;

interface GitHubReleaseAsset {
  name?: string;
  size?: number;
  browser_download_url?: string;
  digest?: string | null;
}

interface GitHubReleaseResponse {
  tag_name?: string;
  name?: string;
  draft?: boolean;
  prerelease?: boolean;
  published_at?: string;
  body?: string | null;
  assets?: GitHubReleaseAsset[];
}

export function isValidSha256(value: string | null | undefined): value is string {
  return typeof value === "string" && SHA256_HEX_REGEX.test(value.trim());
}

export function isAllowedReleaseAssetUrl(
  value: string | null | undefined
): value is string {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== "https:") return false;
    return ALLOWED_RELEASE_ASSET_HOSTS.some(
      (host) => parsed.hostname === host || parsed.hostname.endsWith(`.${host}`)
    );
  } catch {
    return false;
  }
}

export function formatBytes(bytes: number | null | undefined): string | null {
  if (typeof bytes !== "number" || !Number.isFinite(bytes) || bytes <= 0) {
    return null;
  }
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let index = 0;
  while (value >= 1024 && index < units.length - 1) {
    value /= 1024;
    index += 1;
  }
  return `${value >= 10 || index === 0 ? value.toFixed(0) : value.toFixed(1)} ${units[index]}`;
}

export function formatReleaseDate(isoDate: string | null | undefined): string | null {
  if (!isoDate) return null;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

function extractSha256FromGitHub(
  asset: GitHubReleaseAsset,
  releaseBody: string | null | undefined
): string | null {
  // GitHub Releases API may include `digest: "sha256:<hex>"` on assets.
  if (typeof asset.digest === "string" && asset.digest.startsWith("sha256:")) {
    const candidate = asset.digest.slice("sha256:".length).trim().toLowerCase();
    if (isValidSha256(candidate)) return candidate;
  }

  // Fallback: look for an explicit 64-char SHA-256 line in the release notes.
  if (typeof releaseBody === "string") {
    const match = releaseBody.match(
      /sha-?256[\s:`*=]+([a-f0-9]{64})/i
    );
    if (match?.[1] && isValidSha256(match[1])) {
      return match[1].toLowerCase();
    }
  }

  return null;
}

function isReleaseRecordComplete(record: ReleaseRecord): boolean {
  return Boolean(
    record.isPublicReleaseVerified &&
      record.latestStableVersion &&
      record.releaseDate &&
      record.apkFileName &&
      typeof record.apkFileSizeBytes === "number" &&
      record.apkFileSizeBytes > 0 &&
      isValidSha256(record.sha256Checksum) &&
      isAllowedReleaseAssetUrl(record.apkAssetUrl)
  );
}

async function fetchLatestGitHubRelease(): Promise<ReleaseRecord | null> {
  try {
    const response = await fetch(SITE_CONFIG.github.releasesApiUrl, {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      next: { revalidate: GITHUB_RELEASE_REVALIDATE_SECONDS },
    });

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as GitHubReleaseResponse;
    if (data.draft || data.prerelease || !data.tag_name || !data.published_at) {
      return null;
    }

    const apkAsset = data.assets?.find(
      (asset) =>
        typeof asset.name === "string" &&
        asset.name.toLowerCase().endsWith(".apk") &&
        isAllowedReleaseAssetUrl(asset.browser_download_url)
    );

    if (!apkAsset || !apkAsset.name || !apkAsset.browser_download_url) {
      return null;
    }

    const sha256Checksum = extractSha256FromGitHub(apkAsset, data.body);
    const hasVerifiedMetadata = Boolean(
      typeof apkAsset.size === "number" &&
        apkAsset.size > 0 &&
        isValidSha256(sha256Checksum)
    );

    return {
      status: hasVerifiedMetadata ? "verified" : "pre-release",
      isPublicReleaseVerified: hasVerifiedMetadata,
      developmentMilestone: SITE_CONFIG.milestone,
      latestStableVersion: data.tag_name,
      releaseDate: data.published_at,
      apkFileName: apkAsset.name,
      apkFileSizeBytes: apkAsset.size ?? null,
      sha256Checksum,
      apkAssetUrl: apkAsset.browser_download_url,
      releaseNotesSummary:
        data.name?.trim() ||
        RELEASE_CONFIG.releaseNotesSummary,
      compatibility: RELEASE_CONFIG.compatibility,
      source: "github-releases",
      lastCheckedAt: new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export async function getServerReleaseRecord(): Promise<ReleaseRecord> {
  if (ENABLE_GITHUB_RELEASE_FETCH) {
    const githubRelease = await fetchLatestGitHubRelease();
    if (githubRelease && isReleaseRecordComplete(githubRelease)) {
      return githubRelease;
    }
  }

  return RELEASE_CONFIG;
}

export async function getPublicReleaseInfo(): Promise<PublicReleaseInfo> {
  const record = await getServerReleaseRecord();
  const verified = isReleaseRecordComplete(record);

  return {
    status: verified ? "verified" : "pre-release",
    isPublicReleaseVerified: verified,
    developmentMilestone: record.developmentMilestone,
    latestStableVersion: verified ? record.latestStableVersion : null,
    releaseDate: verified ? record.releaseDate : null,
    apkFileName: verified ? record.apkFileName : null,
    apkFileSizeBytes: verified ? record.apkFileSizeBytes : null,
    apkFileSizeLabel: verified ? formatBytes(record.apkFileSizeBytes) : null,
    sha256Checksum: verified ? record.sha256Checksum : null,
    downloadEndpoint: verified ? "/api/download" : null,
    releaseNotesSummary: record.releaseNotesSummary,
    compatibility: record.compatibility,
    source: record.source,
    lastCheckedAt: record.lastCheckedAt,
  };
}
