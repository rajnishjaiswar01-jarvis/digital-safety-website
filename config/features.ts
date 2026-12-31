export type FeatureIconKey =
  | "clock"
  | "activity"
  | "bar-chart"
  | "fingerprint"
  | "globe"
  | "timer";

export type PermissionKind = "usage-access" | "accessibility" | "local-only";

export interface AppFeature {
  id: string;
  title: string;
  summary: string;
  description: string;
  icon: FeatureIconKey;
  permission: PermissionKind;
  permissionLabel: string;
  permissionRequirement: "Required" | "Optional" | "None beyond local data";
  optionalPermissionLabel?: string;
  storageNote: string;
  capabilities: string[];
  limitationsNote?: string;
}

export const APP_FEATURES: AppFeature[] = [
  {
    id: "screen-time-tracking",
    title: "Screen Time Tracking",
    summary:
      "See how much time you spend in foreground Android apps using the system UsageStatsManager API.",
    description:
      "Digital Safety reads foreground app usage records through Android's standard UsageStatsManager interface and organizes them into clear, readable totals so you can understand where your attention goes each day.",
    icon: "clock",
    permission: "usage-access",
    permissionLabel: "Usage Access",
    permissionRequirement: "Required",
    storageNote: "Stored locally via Room Database",
    capabilities: [
      "Aggregates foreground app usage duration reported by Android.",
      "Breaks down activity by individual installed application.",
      "Refreshes locally without relying on a third-party analytics SDK.",
    ],
    limitationsNote:
      "Accuracy depends on what Android's UsageStatsManager reports on each device manufacturer's OS build.",
  },
  {
    id: "digital-wellbeing",
    title: "Digital Wellbeing",
    summary:
      "Contextual summaries that help you reflect on usage balance and recurring phone habits.",
    description:
      "Go beyond raw minutes with structured wellbeing views designed to highlight usage balance and daily patterns at a glance, helping you decide which habits feel intentional.",
    icon: "activity",
    permission: "usage-access",
    permissionLabel: "Usage Access",
    permissionRequirement: "Required",
    storageNote: "Computed on-device from local usage records",
    capabilities: [
      "Presents approachable overviews of daily digital activity.",
      "Supports mindful reflection on high-usage apps and sessions.",
      "Built natively with Jetpack Compose and Material 3 clarity.",
    ],
    limitationsNote:
      "Any wellbeing indicators or custom scores in the app are informational heuristics only — they are not scientifically validated, clinical, or medical assessments.",
  },
  {
    id: "daily-insights",
    title: "Daily Insights",
    summary:
      "Digestible day-by-day observations built from your locally recorded usage history.",
    description:
      "Daily Insights turns collected usage records into straightforward summaries so you can notice changes in your routine without wading through noisy dashboards or manipulative streaks.",
    icon: "bar-chart",
    permission: "usage-access",
    permissionLabel: "Usage Access",
    permissionRequirement: "Required",
    storageNote: "Persisted locally via Room Database",
    capabilities: [
      "Organizes activity into calm daily snapshots.",
      "Highlights notable usage patterns from stored local records.",
      "Works on-device using MVVM separation between data and UI.",
    ],
  },
  {
    id: "digital-footprint-analysis",
    title: "Digital Footprint Analysis",
    summary:
      "Review app activity and general privacy exposure signals in one transparent view.",
    description:
      "Digital Footprint Analysis helps you build awareness of the apps you spend time in and understand potential privacy exposure cues derived from available on-device signals.",
    icon: "fingerprint",
    permission: "usage-access",
    permissionLabel: "Usage Access",
    permissionRequirement: "Required",
    optionalPermissionLabel: "Browser-domain tracking through AccessibilityService",
    storageNote: "Evaluated locally on your device",
    capabilities: [
      "Surfaces which apps contribute most to your active digital footprint.",
      "Combines app usage signals with optional browser-domain context if enabled.",
      "Keeps visibility focused on clarity rather than fear-based alerts.",
    ],
    limitationsNote:
      "Custom footprint or privacy scores are product-defined heuristics, not scientifically validated metrics or third-party security certifications.",
  },
  {
    id: "browser-activity-tracking",
    title: "Optional Browser Activity Tracking",
    summary:
      "Opt-in domain awareness powered by Android AccessibilityService — strictly off unless you enable it.",
    description:
      "For users who want broader context beyond app names, Digital Safety supports optional browser-domain tracking via Android's AccessibilityService. You decide whether to turn it on, and you can disable it anytime in Android Settings.",
    icon: "globe",
    permission: "accessibility",
    permissionLabel: "AccessibilityService",
    permissionRequirement: "Optional",
    storageNote: "Local-only processing · confirmation pending for retention details",
    capabilities: [
      "Completely optional — core app features work without enabling it.",
      "Designed to observe browser domain context rather than replacing a browser.",
      "Revocable immediately from Android Accessibility Settings.",
    ],
    limitationsNote:
      "Does not capture every website or complete browsing history. Coverage depends on supported browsers, UI layouts, and Android system behavior.",
  },
  {
    id: "app-usage-limits",
    title: "App Usage Limits",
    summary:
      "Set personal daily time limits on specific apps to stay mindful of your boundaries.",
    description:
      "Define practical usage thresholds for apps that tend to pull your attention. Limits are intended as gentle guardrails you control, configured directly on your device.",
    icon: "timer",
    permission: "usage-access",
    permissionLabel: "Usage Access",
    permissionRequirement: "Required",
    storageNote: "Preferences stored locally in Room Database",
    capabilities: [
      "Choose individual apps you want to manage with daily limits.",
      "Adjust or remove limits whenever your routine changes.",
      "Exact enforcement and notification behavior will be documented with the public release.",
    ],
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Install on Android",
    description:
      "Once a signed public APK is verified and published, you will be able to download it directly from this site and verify its SHA-256 checksum before installing.",
    detail: "Direct download · No app-store account needed",
  },
  {
    step: "02",
    title: "Grant Usage Access",
    description:
      "Android keeps foreground app usage protected by default. Granting Usage Access allows Digital Safety to query UsageStatsManager for screen time and daily insights.",
    detail: "System-controlled permission · Revocable anytime",
  },
  {
    step: "03",
    title: "Choose optional browser tracking",
    description:
      "AccessibilityService is optional and strictly for users who want partial browser-domain tracking. Skip it anytime if you prefer app-level tracking only.",
    detail: "Disabled by default · Partial coverage by design",
  },
  {
    step: "04",
    title: "Review locally & set limits",
    description:
      "Explore your daily summaries, wellbeing overview, footprint analysis, and personal app usage limits powered by Room Database on your device.",
    detail: "Local-first architecture · MVVM + Room",
  },
] as const;
