import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

interface PageMetadataOptions {
  title?: string;
  description: string;
  path: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
}: PageMetadataOptions): Metadata {
  const normalizedPath =
    path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const fullUrl = `${SITE_CONFIG.siteUrl}${normalizedPath}`;
  const resolvedTitle = title
    ? `${title} | ${SITE_CONFIG.name}`
    : `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: fullUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: fullUrl,
      siteName: SITE_CONFIG.name,
      title: resolvedTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
    },
  };
}
