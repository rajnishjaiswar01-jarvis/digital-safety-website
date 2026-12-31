export interface PrivacySectionItem {
  id: string;
  title: string;
  summary: string;
  paragraphs: string[];
  bullets?: string[];
  needsConfirmation?: boolean;
  confirmationNote?: string;
}

export const PRIVACY_SECTIONS: PrivacySectionItem[] = [
  {
    id: "overview",
    title: "Transparency First",
    summary:
      "Digital Safety is built around local Android architecture. This page explains the permissions the app uses, what is currently known, and which details still require final verification before public release.",
    paragraphs: [
      "Because Digital Safety is still at the v0.1.0-mvp milestone, this document intentionally avoids making blanket legal or cryptographic privacy guarantees until the final release build and Android manifest are audited.",
      "Every section below distinguishes between confirmed architecture choices and items marked for confirmation prior to public distribution.",
    ],
  },
  {
    id: "usage-access",
    title: "Usage Access Permission",
    summary:
      "Required for core screen time tracking, daily insights, digital wellbeing views, footprint analysis, and app usage limits.",
    paragraphs: [
      "Android protects app usage statistics behind a special system permission (Usage Access, backed by Android's UsageStatsManager API). You must grant it explicitly inside Android Settings.",
      "When granted, Digital Safety reads foreground app usage records supplied by Android so it can display how long apps are used and support your daily limits.",
    ],
    bullets: [
      "What it enables: foreground app usage durations and session summaries.",
      "If declined: core screen time and usage-based features cannot collect usage statistics.",
      "How to revoke: Android Settings → Apps → Special app access → Usage access.",
    ],
    needsConfirmation: true,
    confirmationNote:
      "Confirm the exact list of UsageStatsManager queries and whether any additional usage events (such as unlocks or screen-on events) are read in v0.1.0-mvp.",
  },
  {
    id: "accessibility",
    title: "Accessibility Permission (Optional)",
    summary:
      "Strictly optional and used only for browser-domain tracking if you choose to turn it on.",
    paragraphs: [
      "Android's AccessibilityService is a sensitive capability, so Digital Safety treats it as opt-in. The application does not require Accessibility permission for core screen time tracking.",
      "When enabled by the user, the service is intended to assist with optional browser-domain awareness — not to read private messages, form inputs, passwords, or capture complete browsing history.",
    ],
    bullets: [
      "It does not capture every website or complete browsing history.",
      "Behavior varies across browser apps, incognito/private modes, and Android OS versions.",
      "How to revoke: Android Settings → Accessibility → Digital Safety → Off.",
    ],
    needsConfirmation: true,
    confirmationNote:
      "Confirm exact AccessibilityService configuration XML flags, target browser package names, domain parsing behavior, and confirmation that non-domain text is discarded immediately in memory.",
  },
  {
    id: "information-processed",
    title: "What Information Is Processed",
    summary:
      "Limited to the signals needed for the features you choose to use.",
    paragraphs: [
      "Based on the current v0.1.0-mvp architecture, processing focuses on app usage records reported by Android and, only if enabled, domain-level browser activity signals.",
      "Custom wellbeing or digital footprint scores presented in the app are informational product heuristics — they are not scientifically validated metrics or security certifications.",
    ],
    bullets: [
      "Foreground app package identifiers and usage durations (via UsageStatsManager).",
      "User-configured app usage limit settings.",
      "Optional browser-domain entries when AccessibilityService is enabled.",
    ],
    needsConfirmation: true,
    confirmationNote:
      "Confirm whether installed app labels/icons, full URL paths, or any crash/diagnostic logs are processed or retained.",
  },
  {
    id: "data-storage",
    title: "Where Data Is Stored",
    summary:
      "Local-first storage using Android's Room Database.",
    paragraphs: [
      "Digital Safety uses Room Database (Android's SQLite abstraction) to persist app records locally on your device.",
      "This public website does not receive your personal app usage history and does not run analytics against your phone's activity.",
    ],
    needsConfirmation: true,
    confirmationNote:
      "Before public release, confirm: (1) whether AndroidManifest.xml requests INTERNET permission, (2) whether Android Auto Backup (allowBackup) includes the Room database, (3) whether encryption at rest is enabled, and (4) the default data retention window.",
  },
  {
    id: "user-controls",
    title: "User Controls & Limitations",
    summary:
      "You stay in control of permissions and local app data through Android system controls.",
    paragraphs: [
      "You can disable Usage Access or AccessibilityService at any time directly in Android Settings. Clearing app storage or uninstalling Digital Safety removes locally stored app data according to standard Android behavior.",
    ],
    bullets: [
      "Revoke permissions anytime from Android Settings.",
      "Clear locally stored records anytime via App Info → Storage & cache → Clear storage.",
      "In-app export or one-tap delete controls: confirmation pending for v0.1.0-mvp.",
      "Known limitation: optional browser tracking is partial and cannot guarantee full history capture.",
      "Known limitation: custom wellbeing and privacy exposure scores are not scientifically validated.",
    ],
    needsConfirmation: true,
    confirmationNote:
      "Confirm in-app data export, reset/deletion controls, and exact policy effective date plus privacy contact details prior to launch.",
  },
];
