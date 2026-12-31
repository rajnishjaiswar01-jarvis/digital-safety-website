import { NextResponse } from "next/server";
import { getPublicReleaseInfo } from "@/lib/releases";

export const dynamic = "force-dynamic";

export async function GET() {
  const release = await getPublicReleaseInfo();

  return NextResponse.json(release, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
