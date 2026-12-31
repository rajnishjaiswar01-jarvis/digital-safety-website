export type ScreenshotCategory = "all" | "overview" | "habits" | "privacy";

export interface ScreenshotItem {
  id: string;
  title: string;
  category: Exclude<ScreenshotCategory, "all">;
  caption: string;
  /**
   * Leave as `null` until real screenshots captured from the Android app are
   * placed inside `public/screenshots/` and wired up here.
   */
  imageSrc: string | null;
  imageAlt: string;
  suggestedFileName: string;
  milestone: string;
}

export const SCREENSHOT_CATEGORIES: {
  id: ScreenshotCategory;
  label: string;
}[] = [
  { id: "all", label: "All Screens" },
  { id: "overview", label: "Overview" },
  { id: "habits", label: "Habits & Limits" },
  { id: "privacy", label: "Privacy & Controls" },
];

export const SCREENSHOT_SLOTS: ScreenshotItem[] = [
  {
    id: "home-overview",
    title: "Home Overview",
    category: "overview",
    caption:
      "Main dashboard showing daily screen time summary and quick navigation across Digital Safety.",
    imageSrc: null,
    imageAlt: "Placeholder slot for the Digital Safety Android home overview screen",
    suggestedFileName: "/screenshots/home-overview.png",
    milestone: "v0.1.0-mvp",
  },
  {
    id: "screen-time-breakdown",
    title: "App Usage Breakdown",
    category: "overview",
    caption:
      "Foreground app usage list derived from Android UsageStatsManager.",
    imageSrc: null,
    imageAlt: "Placeholder slot for the app usage breakdown screen",
    suggestedFileName: "/screenshots/screen-time-breakdown.png",
    milestone: "v0.1.0-mvp",
  },
  {
    id: "daily-insights",
    title: "Daily Insights",
    category: "habits",
    caption:
      "Day-by-day summary view highlighting patterns from local Room Database records.",
    imageSrc: null,
    imageAlt: "Placeholder slot for the daily insights screen",
    suggestedFileName: "/screenshots/daily-insights.png",
    milestone: "v0.1.0-mvp",
  },
  {
    id: "app-usage-limits",
    title: "App Usage Limits",
    category: "habits",
    caption:
      "Configuration view for setting personal daily usage limits on selected apps.",
    imageSrc: null,
    imageAlt: "Placeholder slot for the app usage limits screen",
    suggestedFileName: "/screenshots/app-usage-limits.png",
    milestone: "v0.1.0-mvp",
  },
  {
    id: "footprint-analysis",
    title: "Digital Footprint Analysis",
    category: "privacy",
    caption:
      "Overview of app activity and general privacy exposure context.",
    imageSrc: null,
    imageAlt: "Placeholder slot for the digital footprint analysis screen",
    suggestedFileName: "/screenshots/footprint-analysis.png",
    milestone: "v0.1.0-mvp",
  },
  {
    id: "permissions-setup",
    title: "Permissions & Optional Controls",
    category: "privacy",
    caption:
      "Clear permission guidance for Usage Access and optional AccessibilityService browser tracking.",
    imageSrc: null,
    imageAlt: "Placeholder slot for the permissions and controls screen",
    suggestedFileName: "/screenshots/permissions-setup.png",
    milestone: "v0.1.0-mvp",
  },
];
