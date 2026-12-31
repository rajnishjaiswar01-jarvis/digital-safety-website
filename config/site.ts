export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  configured: boolean;
}

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://digital-safety-website-iota.vercel.app";

const rawSupportEmail =
  process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() ||
  "support@digitalsafety.example";

const githubOwner =
  process.env.GITHUB_RELEASE_OWNER?.trim() || "rajnishjaiswar01-jarvis";
const githubRepo =
  process.env.GITHUB_RELEASE_REPO?.trim() || "digital-safety-android";

export const SITE_CONFIG = {
  name: "Digital Safety",
  tagline: "Your digital life. Your control.",
  shortDescription:
    "An independent Android application built to help you understand your screen time, daily habits, and privacy exposure — with local-first storage and optional controls.",
  fullDescription:
    "Digital Safety is an independent Android app written in Kotlin with Jetpack Compose, Material 3, MVVM architecture, and Room Database. It helps people review foreground app usage via UsageStatsManager and optionally track browser domains via AccessibilityService.",
  siteUrl: rawSiteUrl.replace(/\/+$/, ""),
  isSiteUrlPlaceholder: rawSiteUrl.includes(".example"),
  milestone: "v0.1.0-mvp",
  statusLabel: "Early milestone · In development",
  platform: "Android",
  github: {
    owner: githubOwner,
    repo: githubRepo,
    url: `https://github.com/${githubOwner}/${githubRepo}`,
    releasesApiUrl: `https://api.github.com/repos/${githubOwner}/${githubRepo}/releases/latest`,
  },
  support: {
    email: rawSupportEmail,
    isPlaceholder: rawSupportEmail.endsWith(".example"),
    note: "Replace NEXT_PUBLIC_SUPPORT_EMAIL in your deployment environment with a monitored support inbox before launch.",
  },
  socialLinks: [
    // Add verified public social profiles here when available.
    // Unconfigured entries are intentionally omitted from the UI.
  ] as SocialLink[],
  primaryNav: [
    { label: "Features", href: "/features" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Screenshots", href: "/screenshots" },
    { label: "Privacy", href: "/privacy" },
    { label: "What's New", href: "/whats-new" },
    { label: "About", href: "/about" },
  ] as NavItem[],
  footerColumns: [
    {
      title: "Product",
      links: [
        { label: "Features", href: "/features" },
        { label: "How It Works", href: "/how-it-works" },
        { label: "Screenshots", href: "/screenshots" },
        { label: "Download", href: "/download" },
      ],
    },
    {
      title: "Transparency",
      links: [
        { label: "Privacy & Permissions", href: "/privacy" },
        { label: "What's New", href: "/whats-new" },
        { label: "About & Support", href: "/about" },
      ],
    },
  ],
  techStack: [
    {
      name: "Kotlin",
      role: "Primary Android language",
      detail: "Modern, type-safe application codebase.",
    },
    {
      name: "Jetpack Compose",
      role: "Declarative UI",
      detail: "Native Android interface components.",
    },
    {
      name: "Material 3",
      role: "Design system",
      detail: "Accessible Android visual patterns and controls.",
    },
    {
      name: "MVVM Architecture",
      role: "State & separation",
      detail: "Clear boundaries between UI, logic, and storage.",
    },
    {
      name: "Room Database",
      role: "Local persistence",
      detail: "On-device SQLite storage for app records.",
    },
    {
      name: "UsageStatsManager",
      role: "App usage API",
      detail: "System API behind foreground screen time summaries.",
    },
    {
      name: "AccessibilityService",
      role: "Optional browser tracking",
      detail: "User-enabled service for optional browser-domain tracking.",
    },
  ],
} as const;
