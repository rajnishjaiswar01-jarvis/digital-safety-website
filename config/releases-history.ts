export interface ReleaseHistoryEntry {
  version: string;
  label: string;
  status: "development" | "stable" | "archived";
  dateLabel: string;
  summary: string;
  highlights: string[];
  notesPendingConfirmation?: string[];
}

/**
 * Add verified release entries here when public releases are published.
 * Never invent historical versions or fake changelogs.
 */
export const RELEASE_HISTORY: ReleaseHistoryEntry[] = [
  {
    version: "v0.1.0-mvp",
    label: "Current Milestone",
    status: "development",
    dateLabel: "Release date pending",
    summary:
      "Initial Android MVP milestone focusing on core architecture, local data storage, screen time tracking, wellbeing views, and optional browser-domain tracking.",
    highlights: [
      "Native Android application built with Kotlin, Jetpack Compose, and Material 3.",
      "MVVM architecture with Room Database for local persistence.",
      "Screen time and foreground app tracking powered by Android UsageStatsManager.",
      "Core modules scoped for Digital Wellbeing, Daily Insights, Digital Footprint Analysis, and App Usage Limits.",
      "Optional browser-domain tracking via Android AccessibilityService.",
    ],
    notesPendingConfirmation: [
      "Final signed APK availability, file size, and SHA-256 checksum.",
      "Exact minimum and target Android API versions.",
      "Detailed list of known issues and supported browsers for optional domain tracking.",
    ],
  },
];
