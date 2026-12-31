import { NextResponse } from "next/server";
import {
  getServerReleaseRecord,
  isAllowedReleaseAssetUrl,
  isValidSha256,
} from "@/lib/releases";

export const dynamic = "force-dynamic";

/**
 * Same-site APK download handler.
 *
 * Serves verified signed APKs directly from this domain by streaming the asset
 * hosted on GitHub Releases behind the scenes — avoiding redirecting users to
 * GitHub. Remains strictly disabled (503) until release verification is true.
 */
export async function GET() {
  const release = await getServerReleaseRecord();

  if (
    !release.isPublicReleaseVerified ||
    !release.apkAssetUrl ||
    !release.apkFileName ||
    !isValidSha256(release.sha256Checksum) ||
    !isAllowedReleaseAssetUrl(release.apkAssetUrl)
  ) {
    return NextResponse.json(
      {
        error: "Public APK download is not yet available.",
        message:
          "No signed, checksum-verified release is currently configured.",
        milestone: release.developmentMilestone,
      },
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }

  try {
    const upstream = await fetch(release.apkAssetUrl, {
      redirect: "follow",
      headers: {
        Accept: "application/vnd.android.package-archive, application/octet-stream",
      },
    });

    if (!upstream.ok || !upstream.body) {
      return NextResponse.json(
        { error: "Release asset could not be retrieved right now." },
        { status: 502 }
      );
    }

    const safeFileName = release.apkFileName.replace(/[^a-zA-Z0-9._-]/g, "_");
    const headers = new Headers();
    headers.set("Content-Type", "application/vnd.android.package-archive");
    headers.set(
      "Content-Disposition",
      `attachment; filename="${safeFileName}"`
    );
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Cache-Control", "public, max-age=3600");
    if (release.apkFileSizeBytes) {
      headers.set("Content-Length", String(release.apkFileSizeBytes));
    }

    return new NextResponse(upstream.body, {
      status: 200,
      headers,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to stream the APK asset at this time." },
      { status: 502 }
    );
  }
}
